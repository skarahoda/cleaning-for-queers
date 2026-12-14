import { createFileRoute } from "@tanstack/react-router";
import { dateKey } from "#core";
import { canonicalLink, getQuoteAvailability, services, type Service } from "#data";
import { QuotePage, defaults } from "#features";
import { tomorrowInToronto } from "#utils";

export const Route = createFileRoute("/_public/quote")({
  validateSearch: (search: Record<string, unknown>): { service?: Service["id"] } => ({
    service: services.find(({ id }) => id === search.service)?.id,
  }),
  loaderDeps: ({ search }) => ({ service: search.service ?? defaults.service }),
  loader: ({ deps }) => ({
    service: deps.service,
    earliestDate: dateKey(tomorrowInToronto()),
    availability: getQuoteAvailability().catch(() => false),
  }),
  head: () => ({
    links: [canonicalLink("/quote")],
    meta: [
      { title: "Get a quote | Cleaning for Queers" },
      {
        name: "description",
        content: "Get an estimate for your Toronto home clean and choose your preferred dates.",
      },
    ],
  }),
  component: QuoteRoute,
});

function QuoteRoute() {
  const data = Route.useLoaderData();
  return <QuotePage {...data} />;
}
