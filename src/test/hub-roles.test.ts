import { describe, expect, it, vi } from "vitest";

import {
  assertCanRemoveAdmin,
  createHubUserSchema,
  roleChangeSchema,
} from "@/lib/hub.schemas";
import { getHubDestination } from "@/lib/hub-roles";

vi.mock("@/lib/hub.functions", () => ({
  getHubRoles: vi.fn(),
}));

import { getHubRoles } from "@/lib/hub.functions";
import { requireHubRole } from "@/lib/hub-route-guard";

const mockedGetHubRoles = vi.mocked(getHubRoles);

describe("Learning Hub role landing", () => {
  it("routes each assigned role to its own dashboard", () => {
    expect(getHubDestination(["admin"])).toBe("/hub/admin");
    expect(getHubDestination(["tutor"])).toBe("/hub/tutor");
    expect(getHubDestination(["reviewer"])).toBe("/hub/reviewer");
    expect(getHubDestination(["learner"])).toBe("/hub/learner");
  });

  it("prefers administrator access when an account has more than one role", () => {
    expect(getHubDestination(["learner", "admin", "tutor"])).toBe("/hub/admin");
  });

  it("does not assign a dashboard to an account without a Hub role", () => {
    expect(getHubDestination([])).toBeNull();
  });
});

describe("requireHubRole route guard", () => {
  it("lets an admin reach /hub/admin", async () => {
    mockedGetHubRoles.mockResolvedValueOnce({ roles: ["admin"] });
    const roles = await requireHubRole("admin");
    expect(roles).toEqual(["admin"]);
  });

  it("sends a non-admin away from /hub/admin", async () => {
    mockedGetHubRoles.mockResolvedValueOnce({ roles: ["tutor"] });
    await expect(requireHubRole("admin")).rejects.toThrow();
  });

  it("sends a learner away from /hub/tutor", async () => {
    mockedGetHubRoles.mockResolvedValueOnce({ roles: ["learner"] });
    await expect(requireHubRole("tutor")).rejects.toThrow();
  });

  it("sends a learner away from /hub/reviewer", async () => {
    mockedGetHubRoles.mockResolvedValueOnce({ roles: ["learner"] });
    await expect(requireHubRole("reviewer")).rejects.toThrow();
  });
});

describe("createHubUser validation", () => {
  const base = {
    email: "test@example.com",
    password: "1234567890",
    full_name: "Test User",
    role: "learner",
  } as const;

  it("rejects a learner without a guardian", () => {
    expect(() => createHubUserSchema.parse({ ...base, guardian: undefined })).toThrow(
      /Guardian details are required for learners/,
    );
  });

  it("accepts a learner with a guardian", () => {
    expect(() =>
      createHubUserSchema.parse({
        ...base,
        guardian: {
          full_name: "Guardian Name",
          relationship: "Parent",
        },
      }),
    ).not.toThrow();
  });

  it("rejects guardian details for a non-learner", () => {
    expect(() =>
      createHubUserSchema.parse({
        ...base,
        role: "tutor",
        guardian: {
          full_name: "Guardian Name",
          relationship: "Parent",
        },
      }),
    ).toThrow(/Guardian details are only for learners/);
  });

  it("accepts a tutor without a guardian", () => {
    expect(() =>
      createHubUserSchema.parse({
        ...base,
        role: "tutor",
      }),
    ).not.toThrow();
  });
});

describe("changeHubRole last-admin protection", () => {
  it("blocks removing the last admin", () => {
    expect(() => assertCanRemoveAdmin(1)).toThrow(/last administrator cannot be removed/);
    expect(() => assertCanRemoveAdmin(0)).toThrow(/last administrator cannot be removed/);
  });

  it("allows removing an admin when more than one exists", () => {
    expect(() => assertCanRemoveAdmin(2)).not.toThrow();
    expect(() => assertCanRemoveAdmin(5)).not.toThrow();
  });

  it("treats a null count as no admins", () => {
    expect(() => assertCanRemoveAdmin(null)).toThrow(/last administrator cannot be removed/);
  });
});

describe("roleChangeSchema validation", () => {
  it("accepts valid role change payloads", () => {
    expect(() =>
      roleChangeSchema.parse({
        userId: "550e8400-e29b-41d4-a716-446655440000",
        role: "admin",
        action: "remove",
      }),
    ).not.toThrow();
  });

  it("rejects invalid roles", () => {
    expect(() =>
      roleChangeSchema.parse({
        userId: "550e8400-e29b-41d4-a716-446655440000",
        role: "owner",
        action: "assign",
      }),
    ).toThrow();
  });
});
