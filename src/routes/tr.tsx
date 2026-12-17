import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/tr")({
  component: TurkishLayout
});

function TurkishLayout() {
  return <Outlet />;
}
