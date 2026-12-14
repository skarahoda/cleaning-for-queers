import { createFileRoute } from "@tanstack/react-router";
import { addOns, canonicalLink, services } from "#data";
import { ServicesPage } from "#features";

export const Route = createFileRoute("/_public/services")({
  loader: () => ({ services, addOns }),
  head: () => ({
    links: [canonicalLink("/services")],
    meta: [
      { title: "Toronto Home Cleaning & Prices | Cleaning for Queers" },
      {
        name: "description",
        content:
          "Compare Toronto home cleaning services, starting prices, and what’s included in each clean.",
      },
    ],
  }),
  component: ServicesRoute,
});

function ServicesRoute() {
  const data = Route.useLoaderData();
  return <ServicesPage {...data} />;
}
