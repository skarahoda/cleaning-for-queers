import { createServerFn } from "@tanstack/react-start";
import type { QuoteSubmission } from "../../supabase/functions/_shared/quote-schema";
import { quoteSubmissionAvailable, sendQuote, validateQuote } from "./quote.server";

export type { QuoteSubmission };

export const getQuoteAvailability = createServerFn({ method: "GET" }).handler(() =>
  quoteSubmissionAvailable(),
);

export const submitQuote = createServerFn({ method: "POST" })
  .validator(validateQuote)
  .handler(({ data }) => sendQuote(data));
