import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AuthenticatedLayout } from "#blocks";
import { requireSession } from "#data";

export const Route = createFileRoute("/_authenticated")({
  head: () => ({ meta: [{ name: "robots", content: "noindex" }] }),
  beforeLoad: () => requireSession(),
  component: AuthenticatedRoute,
});

function AuthenticatedRoute() {
  return (
    <AuthenticatedLayout>
      <Outlet />
    </AuthenticatedLayout>
  );
}
