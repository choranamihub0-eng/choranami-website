import { createFileRoute, redirect } from "@tanstack/react-router";

import { getHubDestination } from "@/lib/hub-roles";
import { getHubRolesOrLogin } from "@/lib/hub-route-guard";

export const Route = createFileRoute("/hub/")({
  beforeLoad: async () => {
    const roles = await getHubRolesOrLogin();
    const destination = getHubDestination(roles);
    if (!destination) throw redirect({ to: "/hub/login" });
    throw redirect({ to: destination });
  },
  head: () => ({
    meta: [
      { title: "Learning Hub | ChoraNami" },
      { name: "description", content: "Your ChoraNami Learning Hub access." },
      { property: "og:title", content: "Learning Hub | ChoraNami" },
      { property: "og:description", content: "Your ChoraNami Learning Hub access." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => null,
});