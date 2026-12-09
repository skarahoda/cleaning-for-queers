import { createFileRoute } from "@tanstack/react-router";
import { dateKey } from "../core/DatePicker";
import { getQuoteAvailability } from "../data/quote.functions";
import { services, type Service } from "../data/services.constants";
import QuotePage from "../features/quote/QuotePage";
import { defaults, tomorrowInToronto } from "../features/quote/quote";

export const Route = createFileRoute("/quote")({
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
