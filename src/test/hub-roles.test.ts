import { describe, expect, it } from "vitest";

import { getHubDestination } from "@/lib/hub-roles";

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