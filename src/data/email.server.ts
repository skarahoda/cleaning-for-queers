import "@tanstack/react-start/server-only";
import { render, toPlainText } from "@react-email/render";
import type { ReactElement } from "react";
import { Resend, type Attachment } from "resend";

export async function sendEmail({
  type,
  referenceId,
  from,
  to,
  subject,
  template,
  replyTo,
  attachments,
}: {
  type: string;
  referenceId?: string;
  from: string;
  to: string;
  subject: string;
  template: ReactElement;
  replyTo?: string;
  attachments?: Attachment[];
}) {
  try {
    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!apiKey) {
      console.error("Email send failed", referenceId, type, "missing_configuration");
      return;
    }

    const resend = new Resend(apiKey);
    const html = await render(template);
    const { error } = await resend.emails.send(
      { from, to, subject, replyTo, html, text: toPlainText(html), attachments },
      { signal: AbortSignal.timeout(8_000) },
    );
    if (error) {
      console.error("Email send failed", referenceId, type, error.name);
    }
  } catch {
    console.error("Email send failed", referenceId, type, "unexpected_error");
  }
}
