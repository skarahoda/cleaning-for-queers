import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Layout } from "#blocks";

export const Route = createFileRoute("/_public")({
  component: PublicRoute,
});

function PublicRoute() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}
