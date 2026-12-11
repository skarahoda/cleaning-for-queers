import { z } from "zod";

export const quoteRequestsDefaults = { page: 1, size: 10 } as const;

export const quoteRequestsSearch = z.object({
  page: z
    .int()
    .min(1)
    .max(Math.floor(Number.MAX_SAFE_INTEGER / 100))
    .optional()
    .default(quoteRequestsDefaults.page)
    .catch(quoteRequestsDefaults.page),
  size: z
    .int()
    .min(1)
    .max(100)
    .optional()
    .default(quoteRequestsDefaults.size)
    .catch(quoteRequestsDefaults.size),
});

export type QuoteRequestsSearch = z.infer<typeof quoteRequestsSearch>;
