import { Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hub")({
  ssr: false,
  component: () => <Outlet />,
});