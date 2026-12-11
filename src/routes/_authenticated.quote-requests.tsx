import { createFileRoute, redirect, stripSearchParams } from "@tanstack/react-router";
import { getQuoteRequests, quoteRequestsDefaults, quoteRequestsSearch } from "#data";
import { QuoteRequestsPage } from "#features";

export const Route = createFileRoute("/_authenticated/quote-requests")({
  head: () => ({
    meta: [{ title: "Quote requests | Cleaning for Queers" }],
  }),
  validateSearch: quoteRequestsSearch,
  search: { middlewares: [stripSearchParams(quoteRequestsDefaults)] },
  loaderDeps: ({ search }) => ({ page: search.page, size: search.size }),
  loader: async ({ deps }) => {
    const result = await getQuoteRequests({ data: deps });
    if (result) {
      const lastPage = Math.max(1, Math.ceil(result.total / deps.size));
      if (deps.page > lastPage) {
        throw redirect({
          to: "/quote-requests",
          search: { page: lastPage, size: deps.size },
          replace: true,
        });
      }
    }
    return result;
  },
  component: QuoteRequestsRoute,
  errorComponent: () => <QuoteRequestsPage result={null} />,
});

function QuoteRequestsRoute() {
  return <QuoteRequestsPage result={Route.useLoaderData()} />;
}
