import { createFileRoute } from "@tanstack/react-router";

import { AdminDashboard } from "@/components/hub/admin-dashboard";
import { requireHubRole } from "@/lib/hub-route-guard";

export const Route = createFileRoute("/hub/admin")({
  ssr: false,
  beforeLoad: () => requireHubRole("admin"),
  head: () => ({
    meta: [
      { title: "Admin dashboard | ChoraNami Learning Hub" },
      { name: "description", content: "Manage Learning Hub users, roles and schools." },
      { property: "og:title", content: "Admin dashboard | ChoraNami Learning Hub" },
      { property: "og:description", content: "Manage Learning Hub users, roles and schools." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminDashboard,
});
