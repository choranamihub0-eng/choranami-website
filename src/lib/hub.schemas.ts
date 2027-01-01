import { z } from "zod";

import { HUB_ROLES } from "@/lib/hub-roles";

export const optionalContact = z.string().trim().max(200).optional();

export const guardianSchema = z.object({
  full_name: z.string().trim().min(1).max(200),
  phone: z.string().trim().max(40).optional(),
  email: z.union([z.email(), z.literal("")]).optional(),
  relationship: z.string().trim().min(1).max(80),
});

export const createHubUserSchema = z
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
      ctx.addIssue({
        code: "custom",
        path: ["guardian"],
        message: "Guardian details are required for learners.",
      });
    }
    if (value.role !== "learner" && value.guardian) {
      ctx.addIssue({
        code: "custom",
        path: ["guardian"],
        message: "Guardian details are only for learners.",
      });
    }
  });

export const userListSchema = z.object({
  page: z.number().int().min(1).max(10_000),
  pageSize: z.number().int().min(1).max(50),
});

export const roleChangeSchema = z.object({
  userId: z.uuid(),
  role: z.enum(HUB_ROLES),
  action: z.enum(["assign", "remove"]),
});

export const schoolFields = z.object({
  name: z.string().trim().min(1).max(200),
  county: optionalContact,
});

export const updateSchoolSchema = schoolFields.extend({ id: z.uuid() });

export const deleteSchoolSchema = z.object({ id: z.uuid() });

export function assertCanRemoveAdmin(adminCount: number | null) {
  if ((adminCount ?? 0) <= 1) {
    throw new Error("The last administrator cannot be removed.");
  }
}
