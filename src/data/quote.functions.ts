import { createServerFn } from "@tanstack/react-start";
import { quoteSchema } from "./quote.schema";
import { quoteSubmissionAvailable, sendQuote } from "./quote.server";

export const getQuoteAvailability = createServerFn({ method: "GET" }).handler(() =>
  quoteSubmissionAvailable(),
);

export const submitQuote = createServerFn({ method: "POST" })
  .validator(quoteSchema)
  .handler(({ data }) => sendQuote(data));
