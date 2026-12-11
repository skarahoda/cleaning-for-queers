import "@tanstack/react-start/server-only";
import { render, toPlainText } from "@react-email/render";
import { createElement, type ReactElement } from "react";
import { Resend } from "resend";
import { QuoteConfirmationEmail } from "../emails/QuoteConfirmationEmail";
import { QuoteNotificationEmail } from "../emails/QuoteNotificationEmail";
import type { SavedQuoteDetails } from "./quote.schema";

export async function sendQuoteEmails(quote: SavedQuoteDetails) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.QUOTE_EMAIL_FROM?.trim();
  const recipient = process.env.QUOTE_EMAIL_TO?.trim();
  const resend = apiKey && from && recipient ? new Resend(apiKey) : undefined;

  async function send({
    type,
    to,
    subject,
    template,
    replyTo,
  }: {
    type: "confirmation" | "notification";
    to?: string;
    subject: string;
    template: ReactElement;
    replyTo?: string;
  }) {
    try {
      if (!resend || !from || !to) {
        console.error("Quote email send failed", quote.id, type, "missing_configuration");
        return;
      }

      const html = await render(template);
      const { error } = await resend.emails.send(
        {
          from: `Cleaning for Queers <${from}>`,
          to,
          subject,
          replyTo,
          html,
          text: toPlainText(html),
        },
        { signal: AbortSignal.timeout(8_000) },
      );
      if (error) {
        console.error("Quote email send failed", quote.id, type, error.name);
      }
    } catch {
      console.error("Quote email send failed", quote.id, type, "unexpected_error");
    }
  }

  await Promise.all([
    send({
      type: "confirmation",
      to: quote.email,
      replyTo: recipient,
      subject: "Your Cleaning for Queers quote request is in",
      template: createElement(QuoteConfirmationEmail),
    }),
    send({
      type: "notification",
      to: recipient,
      subject: "New Cleaning for Queers quote request",
      template: createElement(QuoteNotificationEmail, { quote }),
    }),
  ]);
}
