import { createFileRoute } from "@tanstack/react-router";

import { HubDashboard } from "@/components/hub/hub-dashboard";
import { requireHubRole } from "@/lib/hub-route-guard";

export const Route = createFileRoute("/hub/tutor")({
  ssr: false,
  beforeLoad: () => requireHubRole("tutor"),
  head: () => ({
    meta: [
      { title: "Tutor dashboard | ChoraNami Learning Hub" },
      { name: "description", content: "Your ChoraNami Learning Hub dashboard." },
      { property: "og:title", content: "Tutor dashboard | ChoraNami Learning Hub" },
      { property: "og:description", content: "Your ChoraNami Learning Hub dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <HubDashboard role="tutor" />,
});