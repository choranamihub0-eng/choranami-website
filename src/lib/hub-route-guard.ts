import { redirect } from "@tanstack/react-router";

import { getHubRoles } from "@/lib/hub.functions";
import type { HubRole } from "@/lib/hub-roles";

export async function getHubRolesOrLogin() {
  try {
    const result = await getHubRoles({ data: {} });
    return result.roles;
  } catch {
    throw redirect({ to: "/hub/login" });
  }
}

export async function requireHubRole(role: HubRole) {
  const roles = await getHubRolesOrLogin();
  if (!roles.includes(role)) throw redirect({ to: "/hub/login" });
  return roles;
}