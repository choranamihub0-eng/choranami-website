export const HUB_ROLES = ["admin", "tutor", "reviewer", "learner"] as const;

export type HubRole = (typeof HUB_ROLES)[number];

const roleDestinations: Record<HubRole, "/hub/admin" | "/hub/tutor" | "/hub/reviewer" | "/hub/learner"> = {
  admin: "/hub/admin",
  tutor: "/hub/tutor",
  reviewer: "/hub/reviewer",
  learner: "/hub/learner",
};

export function getHubDestination(roles: readonly HubRole[]) {
  for (const role of HUB_ROLES) {
    if (roles.includes(role)) return roleDestinations[role];
  }

  return null;
}