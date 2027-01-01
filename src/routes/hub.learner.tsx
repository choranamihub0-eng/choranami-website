import { createFileRoute } from "@tanstack/react-router";

import { HubDashboard } from "@/components/hub/hub-dashboard";
import { requireHubRole } from "@/lib/hub-route-guard";

export const Route = createFileRoute("/hub/learner")({
  ssr: false,
  beforeLoad: () => requireHubRole("learner"),
  head: () => ({
    meta: [
      { title: "Learner dashboard | ChoraNami Learning Hub" },
      { name: "description", content: "Your ChoraNami Learning Hub dashboard." },
      { property: "og:title", content: "Learner dashboard | ChoraNami Learning Hub" },
      { property: "og:description", content: "Your ChoraNami Learning Hub dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <HubDashboard role="learner" />,
});