import { createServerFn } from "@tanstack/react-start";
import { verifySession } from "./auth.server";
import { quoteRequestsSearch } from "./quote-requests.search";
import { readQuoteRequests } from "./quote.server";

export const getQuoteRequests = createServerFn({ method: "GET" })
  .validator(quoteRequestsSearch)
  .handler(async ({ data }) => {
    await verifySession();
    const result = await readQuoteRequests(data);

    return result === null ? null : { ...result, ...data };
  });

export type QuoteRequests = NonNullable<Awaited<ReturnType<typeof getQuoteRequests>>>;
