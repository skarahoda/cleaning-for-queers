import { cx } from "class-variance-authority";
import { ButtonLink } from "#core";
import { Spiral } from "#icons";
import { text } from "#theme";

export function QuoteSuccess() {
  return (
    <section className="flex flex-col items-center gap-5 px-6 pt-20 pb-12 text-center sm:gap-6 sm:pt-30 sm:pb-35">
      <Spiral aria-hidden="true" focusable="false" className="size-25 shrink-0 sm:size-30" />
      <p className={text({ variant: "label-caps" })}>Request sent</p>
      <h1 tabIndex={-1} className={cx(text({ variant: "display-xl" }), "max-w-[900px]")}>
        Thank you — your request is in!
      </h1>
      <p className={cx([text({ variant: "body-l" }), "max-w-[640px] text-charcoal"])}>
        <span className="sm:hidden">
          I'll reply within 48 hours with your confirmed price and time.
        </span>
        <span className="hidden sm:inline">
          I'll look over the details and reply within 48 hours with your confirmed price and time.
          Keep an eye on your inbox (and spam folder, just in case).
        </span>
      </p>
      <p className={cx([text({ variant: "body-m" }), "text-charcoal"])}>
        Questions? Email{" "}
        <a className="font-semibold underline" href="mailto:hello@cleaningforqueers.ca">
          hello@cleaningforqueers.ca
        </a>
        .
      </p>
      <p className={cx([text({ variant: "body-m" }), "text-charcoal"])}>
        Final price confirmed before your clean.
      </p>
      <ButtonLink to="/">Back to home</ButtonLink>
    </section>
  );
}
