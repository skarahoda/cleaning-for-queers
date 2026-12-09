import { createServerFn } from "@tanstack/react-start";
import { quoteSubmissionAvailable } from "./quote.server";

export const getQuoteAvailability = createServerFn({ method: "GET" }).handler(() =>
  quoteSubmissionAvailable(),
);
