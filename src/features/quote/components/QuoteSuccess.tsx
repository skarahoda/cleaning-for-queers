import { Link } from "@tanstack/react-router";
import { cx } from "class-variance-authority";
import ButtonLink from "../../../core/ButtonLink";
import Logo from "../../../core/Logo";
import Spiral from "../../../icons/spiral.svg?react";
import CloseIcon from "../../../icons/x.svg?react";
import { text } from "../../../theme/text";
import "./quote-success.css";

export default function QuoteSuccess({ onClose }: { onClose: () => void }) {
  return (
    <>
      <header className="flex h-18 items-center justify-between bg-forest pr-3 pl-5 text-mint sm:hidden">
        <Link to="/" aria-label="Cleaning for Queers home">
          <Logo size="compact" theme="dark" />
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close confirmation"
          className="grid size-12 shrink-0 place-items-center rounded-xl focus-visible:outline-2"
        >
          <CloseIcon aria-hidden="true" focusable="false" className="size-5" />
        </button>
      </header>

      <section className="flex grow flex-col items-center gap-5 bg-forest px-6 pt-20 pb-12 text-center text-mint sm:gap-6 sm:bg-cream sm:pt-30 sm:pb-35 sm:text-forest">
        <Spiral
          aria-hidden="true"
          focusable="false"
          className="quote-success-spiral size-25 shrink-0 sm:size-30"
        />
        <p className={text({ variant: "label-caps" })}>Request sent</p>
        <h1
          className={cx([
            text({ variant: "display-xl" }),
            'max-w-[900px] max-sm:text-[38px] max-sm:leading-[42px] [font-variation-settings:"opsz"_14]',
          ])}
        >
          Thank you — your request is in!
        </h1>
        <p
          className={cx([text({ variant: "body-l" }), "max-w-[640px] text-cream sm:text-charcoal"])}
        >
          <span className="sm:hidden">
            I'll reply within 24 hours with your confirmed price and time.
          </span>
          <span className="hidden sm:inline">
            I'll look over the details and reply within 24 hours with your confirmed price and time.
            Keep an eye on your inbox (and spam folder, just in case).
          </span>
        </p>
        <div className="grid w-full max-w-[342px] sm:hidden">
          <ButtonLink to="/" variant="accent">
            Back to home
          </ButtonLink>
        </div>
        <div className="hidden sm:block">
          <ButtonLink to="/">Back to home</ButtonLink>
        </div>
      </section>
    </>
  );
}
