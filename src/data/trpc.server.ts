import { initTRPC } from "@trpc/server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { quoteSchema } from "./quote.schema";
import { sendQuote } from "./quote.server";

const t = initTRPC.create();

const appRouter = t.router({
  quote: t.router({
    submit: t.procedure.input(quoteSchema).mutation(({ input }) => sendQuote(input)),
  }),
});

export type AppRouter = typeof appRouter;

export function handleTrpcRequest({ request }: { request: Request }) {
  return fetchRequestHandler({ endpoint: "/api/trpc", req: request, router: appRouter });
}
