import { createServerFn } from "@tanstack/react-start";
import { quotePhotosSchema, quoteSchema } from "./quote.schema";
import { quoteSubmissionAvailable, sendQuote } from "./quote.server";

export const getQuoteAvailability = createServerFn({ method: "GET" }).handler(() =>
  quoteSubmissionAvailable(),
);

export const submitQuote = createServerFn({ method: "POST" })
  .validator(async (form: FormData) => {
    if (!(form instanceof FormData)) throw new Error("Invalid quote submission.");
    const details = form.get("details");
    if (typeof details !== "string") throw new Error("Missing quote details.");
    return {
      quote: quoteSchema.parse(JSON.parse(details)),
      photos: await quotePhotosSchema.parseAsync(form.getAll("photos")),
    };
  })
  .handler(({ data }) => sendQuote(data.quote, data.photos));
