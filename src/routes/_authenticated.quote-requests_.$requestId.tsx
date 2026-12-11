import { createFileRoute, notFound } from "@tanstack/react-router";
import { getQuoteRequest, quoteRequestId } from "#data";
import { QuoteRequestDetailMessage, QuoteRequestDetailPage } from "#features";

export const Route = createFileRoute("/_authenticated/quote-requests_/$requestId")({
  head: () => ({ meta: [{ title: "Quote request details | Cleaning for Queers" }] }),
  loader: async ({ params }) => {
    const requestId = quoteRequestId.safeParse(params.requestId);
    if (!requestId.success) throw notFound();

    const result = await getQuoteRequest({ data: requestId.data });
    if (!result) throw notFound();
    return result;
  },
  component: QuoteRequestDetailRoute,
  notFoundComponent: () => (
    <QuoteRequestDetailMessage
      title="Quote request not found"
      message="This quote request could not be found."
    />
  ),
  errorComponent: () => (
    <QuoteRequestDetailMessage
      title="Couldn’t load quote request"
      message="Refresh the page to try again."
    />
  ),
});

function QuoteRequestDetailRoute() {
  return <QuoteRequestDetailPage result={Route.useLoaderData()} />;
}
