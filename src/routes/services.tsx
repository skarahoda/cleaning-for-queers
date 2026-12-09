import { createFileRoute } from "@tanstack/react-router";
import { addOns, services } from "../data/services.constants";
import ServicesPage from "../features/services/ServicesPage";

export const Route = createFileRoute("/services")({
  loader: () => ({ services, addOns }),
  head: () => ({
    meta: [
      { title: "Services | Cleaning for Queers" },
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
