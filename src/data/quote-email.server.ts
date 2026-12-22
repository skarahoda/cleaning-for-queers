import "@tanstack/react-start/server-only";
import { Buffer } from "node:buffer";
import { createElement } from "react";
import { QuoteConfirmationEmail, QuoteNotificationEmail } from "#emails";
import { sendEmail } from "./email.server";
import { quotePhotoFilename, type SavedQuoteDetails } from "./quote.schema";

export async function sendQuoteEmails(
  quote: SavedQuoteDetails,
  photos: File[],
  estimateTotal: number,
) {
  const sender = process.env.QUOTE_EMAIL_FROM?.trim();
  const recipient = process.env.QUOTE_EMAIL_TO?.trim();
  if (!sender || !recipient) {
    console.error("Quote email send failed", quote.id, "missing_configuration");
    return;
  }

  const from = `Cleaning for Queers <${sender}>`;
  const confirmation = sendEmail({
    type: "confirmation",
    referenceId: quote.id,
    from,
    to: quote.email,
    replyTo: recipient,
    subject: "Your Cleaning for Queers quote request is in",
    template: createElement(QuoteConfirmationEmail),
  });

  const siteUrl = URL.parse(process.env.BASE_URL?.trim() ?? "");
  const detailUrl =
    siteUrl && ["http:", "https:"].includes(siteUrl.protocol)
      ? new URL(`/quote-requests/${quote.id}`, siteUrl).href
      : undefined;

  const notification = Promise.all(
    photos.map(async (photo, index) => ({
      filename: quotePhotoFilename(photo, index),
      content: Buffer.from(await photo.arrayBuffer()).toString("base64"),
      contentType: photo.type,
    })),
  )
    .then((attachments) =>
      sendEmail({
        type: "notification",
        referenceId: quote.id,
        from,
        to: recipient,
        subject: "New Cleaning for Queers quote request",
        template: createElement(QuoteNotificationEmail, { quote, detailUrl, estimateTotal }),
        attachments: attachments.length ? attachments : undefined,
      }),
    )
    .catch(() => {
      console.error("Email send failed", quote.id, "notification", "unexpected_error");
    });

  await Promise.all([confirmation, notification]);
}
