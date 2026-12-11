import { createFileRoute } from "@tanstack/react-router";
import { QuoteRequestsPage } from "#features";

export const Route = createFileRoute("/_authenticated/quote-requests")({
  head: () => ({
    meta: [
      { title: "Quote requests | Cleaning for Queers" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: QuoteRequestsPage,
});
