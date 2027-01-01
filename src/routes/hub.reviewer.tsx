import { createFileRoute } from "@tanstack/react-router";

import { HubDashboard } from "@/components/hub/hub-dashboard";
import { requireHubRole } from "@/lib/hub-route-guard";

export const Route = createFileRoute("/hub/reviewer")({
  ssr: false,
  beforeLoad: () => requireHubRole("reviewer"),
  head: () => ({
    meta: [
      { title: "Reviewer dashboard | ChoraNami Learning Hub" },
      { name: "description", content: "Your ChoraNami Learning Hub dashboard." },
      { property: "og:title", content: "Reviewer dashboard | ChoraNami Learning Hub" },
      { property: "og:description", content: "Your ChoraNami Learning Hub dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <HubDashboard role="reviewer" />,
});