import { createServerFn } from "@tanstack/react-start";
import { setResponseStatus } from "@tanstack/react-start/server";
import { hasSession, verifySession } from "./auth.server";
import { quoteRequestId, quoteRequestPhoto } from "./quote-request-detail.schema";
import { downloadQuoteRequestPhoto, readQuoteRequest } from "./quote.server";

export const getQuoteRequest = createServerFn({ method: "GET" })
  .validator(quoteRequestId)
  .handler(async ({ data }) => {
    await verifySession();
    return readQuoteRequest(data);
  });

export type QuoteRequestDetail = NonNullable<Awaited<ReturnType<typeof getQuoteRequest>>>;

const privateHeaders = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex",
  "X-Content-Type-Options": "nosniff",
};

function photoError(status: number, message: string) {
  setResponseStatus(status);
  return new Response(message, { status, headers: privateHeaders });
}

export const getQuoteRequestPhoto = createServerFn({ method: "GET" })
  .validator(quoteRequestPhoto)
  .handler(async ({ data: { requestId, filename } }) => {
    if (!(await hasSession())) return photoError(401, "Sign-in required.");

    try {
      const body = await downloadQuoteRequestPhoto(requestId, filename);
      if (!body) return photoError(404, "Photo not found.");

      return new Response(body, {
        headers: {
          ...privateHeaders,
          "Content-Length": String(body.size),
          "Content-Type": filename.endsWith(".jpg") ? "image/jpeg" : "image/png",
        },
      });
    } catch {
      return photoError(502, "Couldn’t load the photo.");
    }
  });
