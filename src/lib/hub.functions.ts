import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import { HUB_ROLES, type HubRole } from "@/lib/hub-roles";

type HubSupabase = SupabaseClient<Database>;

async function assertHubAdmin(supabase: HubSupabase, userId: string) {
  const { data, error } = await supabase.rpc("has_role", {
    _user_id: userId,
    _role: "admin",
  });

  if (error || !data) throw new Error("Administrator access is required.");
}

const emptySchema = z.object({});

export const getHubRoles = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((payload) => emptySchema.parse(payload))
  .handler(async ({ context }) => {
    const checks = await Promise.all(
      HUB_ROLES.map(async (role) => {
        const { data, error } = await context.supabase.rpc("has_role", {
          _user_id: context.userId,
          _role: role,
        });
        if (error) throw new Error("Unable to verify Learning Hub access.");
        return data ? role : null;
      }),
    );

    return { roles: checks.filter((role): role is HubRole => role !== null) };
  });

const userListSchema = z.object({
  page: z.number().int().min(1).max(10_000),
  pageSize: z.number().int().min(1).max(50),
});

export const listHubUsers = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((payload) => userListSchema.parse(payload))
  .handler(async ({ data, context }) => {
    await assertHubAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: page, error: usersError } = await supabaseAdmin.auth.admin.listUsers({
      page: data.page,
      perPage: data.pageSize,
    });

    if (usersError) throw new Error("Unable to load Hub users.");

    const ids = page.users.map((user) => user.id);
    const [profilesResult, rolesResult, schoolsResult] = await Promise.all([
      ids.length
        ? context.supabase
            .from("profiles")
            .select("id, full_name, phone, school_id")
            .in("id", ids)
        : Promise.resolve({ data: [], error: null }),
      ids.length
        ? context.supabase.from("user_roles").select("user_id, role").in("user_id", ids)
        : Promise.resolve({ data: [], error: null }),
      context.supabase.from("schools").select("id, name, county").order("name"),
    ]);

    if (profilesResult.error || rolesResult.error || schoolsResult.error) {
      throw new Error("Unable to load Hub records.");
    }

    const profiles = new Map((profilesResult.data ?? []).map((profile) => [profile.id, profile]));
    const rolesByUser = new Map<string, HubRole[]>();
    for (const item of rolesResult.data ?? []) {
      const current = rolesByUser.get(item.user_id) ?? [];
      current.push(item.role);
      rolesByUser.set(item.user_id, current);
    }

    return {
      users: page.users.map((user) => {
        const profile = profiles.get(user.id);
        return {
          id: user.id,
          email: user.email ?? "",
          createdAt: user.created_at,
          fullName: profile?.full_name ?? "",
          phone: profile?.phone ?? null,
          schoolId: profile?.school_id ?? null,
          roles: rolesByUser.get(user.id) ?? [],
        };
      }),
      schools: (schoolsResult.data ?? []).map((school) => ({
        id: school.id,
        name: school.name,
        county: school.county,
      })),
      hasMore: page.users.length === data.pageSize,
    };
  });

const optionalContact = z.string().trim().max(200).optional();
const guardianSchema = z.object({
  full_name: z.string().trim().min(1).max(200),
  phone: z.string().trim().max(40).optional(),
  email: z.union([z.email(), z.literal("")]).optional(),
  relationship: z.string().trim().min(1).max(80),
});

const createHubUserSchema = z
  .object({
    email: z.email().max(254),
    password: z.string().min(10).max(72),
    full_name: z.string().trim().min(1).max(200),
    phone: z.string().trim().max(40).optional(),
    role: z.enum(["learner", "tutor", "reviewer"]),
    school_id: z.uuid().optional(),
    guardian: guardianSchema.optional(),
  })
  .superRefine((value, ctx) => {
    if (value.role === "learner" && !value.guardian) {
      ctx.addIssue({ code: "custom", path: ["guardian"], message: "Guardian details are required for learners." });
    }
    if (value.role !== "learner" && value.guardian) {
      ctx.addIssue({ code: "custom", path: ["guardian"], message: "Guardian details are only for learners." });
    }
  });

export const createHubUser = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((payload) => createHubUserSchema.parse(payload))
  .handler(async ({ data, context }) => {
    await assertHubAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: created, error: createError } = await supabaseAdmin.auth.admin.createUser({
      email: data.email,
      password: data.password,
      email_confirm: true,
      user_metadata: {
        full_name: data.full_name,
        ...(data.phone ? { phone: data.phone } : {}),
      },
    });

    if (createError || !created.user) {
      throw new Error("Unable to create this account. Check that the email is not already in use.");
    }

    const userId = created.user.id;
    try {
      const { error: profileError } = await context.supabase.from("profiles").upsert(
        {
          id: userId,
          full_name: data.full_name,
          phone: data.phone ?? null,
          school_id: data.school_id ?? null,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "id" },
      );
      if (profileError) throw profileError;

      const { error: roleError } = await context.supabase
        .from("user_roles")
        .insert({ user_id: userId, role: data.role });
      if (roleError) throw roleError;

      if (data.guardian) {
        const { error: guardianError } = await context.supabase.from("guardians").insert({
          learner_id: userId,
          full_name: data.guardian.full_name,
          phone: data.guardian.phone || null,
          email: data.guardian.email || null,
          relationship: data.guardian.relationship,
        });
        if (guardianError) throw guardianError;
      }
    } catch {
      await supabaseAdmin.auth.admin.deleteUser(userId);
      throw new Error("The account could not be completed, so it was not kept.");
    }

    return { success: true };
  });

const roleChangeSchema = z.object({
  userId: z.uuid(),
  role: z.enum(HUB_ROLES),
  action: z.enum(["assign", "remove"]),
});

export const changeHubRole = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((payload) => roleChangeSchema.parse(payload))
  .handler(async ({ data, context }) => {
    await assertHubAdmin(context.supabase, context.userId);

    if (data.action === "assign") {
      const { error } = await context.supabase.from("user_roles").upsert(
        { user_id: data.userId, role: data.role },
        { onConflict: "user_id,role", ignoreDuplicates: true },
      );
      if (error) throw new Error("Unable to assign this role.");
      return { success: true };
    }

    if (data.role === "admin") {
      const { count, error } = await context.supabase
        .from("user_roles")
        .select("id", { count: "exact", head: true })
        .eq("role", "admin");
      if (error) throw new Error("Unable to verify administrator access.");
      if ((count ?? 0) <= 1) throw new Error("The last administrator cannot be removed.");
    }

    const { error } = await context.supabase
      .from("user_roles")
      .delete()
      .eq("user_id", data.userId)
      .eq("role", data.role);
    if (error) throw new Error("Unable to remove this role.");
    return { success: true };
  });

const schoolFields = z.object({
  name: z.string().trim().min(1).max(200),
  county: optionalContact,
});

export const createHubSchool = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((payload) => schoolFields.parse(payload))
  .handler(async ({ data, context }) => {
    await assertHubAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("schools").insert({
      name: data.name,
      county: data.county || null,
    });
    if (error) throw new Error("Unable to add this school.");
    return { success: true };
  });

const updateSchoolSchema = schoolFields.extend({ id: z.uuid() });

export const updateHubSchool = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((payload) => updateSchoolSchema.parse(payload))
  .handler(async ({ data, context }) => {
    await assertHubAdmin(context.supabase, context.userId);
    const { error } = await context.supabase
      .from("schools")
      .update({ name: data.name, county: data.county || null })
      .eq("id", data.id);
    if (error) throw new Error("Unable to save this school.");
    return { success: true };
  });

export const deleteHubSchool = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((payload) => z.object({ id: z.uuid() }).parse(payload))
  .handler(async ({ data, context }) => {
    await assertHubAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("schools").delete().eq("id", data.id);
    if (error) throw new Error("Unable to remove this school.");
    return { success: true };
  });