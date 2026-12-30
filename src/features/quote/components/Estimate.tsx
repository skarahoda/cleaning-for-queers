import { Spiral as SpiralIcon } from "#icons";
import { useEffect, useRef, useState } from "react";
import { button } from "#core";
import { text } from "#theme";
import {
  formatRate,
  getPreferredTimeLabel,
  getFrequencyLabel,
  getConditionLabel,
  getPetsLabel,
  Frequency,
  Pets,
  type Condition,
  type Estimate as QuoteEstimate,
} from "#data";
import type { QuoteValues } from "./quote";
import { cx } from "class-variance-authority";

const dollars = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 0,
});
const shortDate = new Intl.DateTimeFormat("en-CA", { month: "short", day: "numeric" });

function Total({ estimate }: { estimate: QuoteEstimate }) {
  return (
    <>
      {estimate.starting && "From "}
      {dollars.format(estimate.total)}
    </>
  );
}

function TotalRow({
  label,
  amount,
  starting,
}: {
  label: string;
  amount?: number;
  starting?: boolean;
}) {
  return (
    <div
      className="flex flex-wrap items-baseline justify-between gap-2 text-mint"
      aria-live="polite"
    >
      <span className={text({ variant: "label-caps" })}>{label}</span>
      <strong>
        {starting && "From "}
        <span className={text({ variant: "display-m" })}>
          {amount !== undefined && dollars.format(amount)}
        </span>
      </strong>
    </div>
  );
}

type SummaryProps = {
  dates: QuoteValues["dates"];
  estimate: QuoteEstimate;
  condition: Condition;
  pets: Pets;
};

function EstimateDetails({ dates, estimate, condition, pets }: SummaryProps) {
  return (
    <div className="relative grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 text-sm wrap-anywhere text-white">
      <dl className="grid gap-3">
        <div className="flex items-start justify-between gap-3">
          <dt>
            <strong>{estimate.service.title}</strong>
            <br />
            {estimate.rate.kind === "hour"
              ? "3-hour minimum"
              : `${estimate.bedrooms === 0 ? "Studio" : `${estimate.bedrooms} bed`} · ${estimate.bathrooms} bath`}
            {estimate.frequency &&
              ` · ${estimate.frequency === Frequency.unsure ? "frequency undecided" : getFrequencyLabel(estimate.frequency).toLowerCase()}`}
          </dt>
          <dd>
            {estimate.rate.kind === "starting" && "From "}
            {dollars.format(estimate.base)}
          </dd>
        </div>
        {estimate.extras.map((addOn) => (
          <div key={addOn.id} className="flex justify-between gap-3">
            <dt>
              {addOn.name}
              {addOn.quantity > 1 && " × " + addOn.quantity}
            </dt>
            <dd>
              {addOn.kind === "load" || addOn.kind === "hour" || addOn.quantity > 1
                ? dollars.format(addOn.amount * addOn.quantity)
                : formatRate(addOn)}
            </dd>
          </div>
        ))}
      </dl>

      <div className="bg-white/25 h-[1px]" />
      <ul className="grid gap-2">
        {dates.map(({ date, time }) => (
          <li key={date} className="flex items-start gap-2">
            <SpiralIcon
              aria-hidden="true"
              focusable="false"
              className="mt-0.5 size-3.5 shrink-0 text-mint"
            />
            <span>
              {shortDate.format(new Date(date + "T12:00:00"))} · {getPreferredTimeLabel(time)}
            </span>
          </li>
        ))}
        <li className="flex items-start gap-2">
          <SpiralIcon
            aria-hidden="true"
            focusable="false"
            className="mt-0.5 size-3.5 shrink-0 text-mint"
          />
          <span>
            {getConditionLabel(condition)}
            {pets !== Pets.none && ` · ${getPetsLabel(pets)}`}
          </span>
        </li>
      </ul>
      <div className="bg-white/25 h-[1px]" />
      <TotalRow
        label="Estimated total"
        amount={estimate.total}
        starting={estimate.starting}
      />
      {estimate.firstVisitTotal !== undefined &&
        estimate.firstVisitTotal > estimate.total &&
        estimate.frequency !== undefined &&
        estimate.frequency !== Frequency.once &&
        estimate.frequency !== Frequency.unsure && (
          <p className="flex items-baseline justify-end gap-2 text-mint">
            <strong>{`+${dollars.format(estimate.firstVisitTotal - estimate.total)}`}</strong>
            <span className={text({ variant: "label-caps" })}>for the initial clean</span>
          </p>
        )}
      <p className="rounded-xl bg-forest-deep p-3">
        Final price confirmed before your clean. Pay after your clean by e-Transfer.
      </p>
    </div>
  );
}

export function Estimate({
  submitButton,
  ...summary
}: SummaryProps & { submitButton: HTMLButtonElement | null }) {
  const { estimate } = summary;
  const [submitVisible, setSubmitVisible] = useState(false);
  const sheet = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!submitButton) return;
    const observer = new IntersectionObserver(([entry]) => setSubmitVisible(entry.isIntersecting));
    observer.observe(submitButton);
    return () => observer.disconnect();
  }, [submitButton]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 40rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) sheet.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  const jumpToSubmit = () => {
    sheet.current?.close();
    submitButton?.focus({ preventScroll: true });
    submitButton?.scrollIntoView({ block: "center" });
  };

  return (
    <>
      <aside
        aria-label="Your estimate"
        className="relative hidden min-w-0 self-start overflow-hidden rounded-3xl bg-forest p-[clamp(1rem,2.2vw,2rem)] sm:sticky sm:top-28 sm:grid sm:grid-cols-[minmax(0,1fr)] sm:gap-4"
      >
        <SpiralIcon
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute -top-15 -right-20 size-[260px] text-mint opacity-8"
        />
        <h2 className={cx(text({ variant: "label-caps" }) , " relative text-mint")}>Your estimate</h2>
        <EstimateDetails {...summary} />
        <button
          type="button"
          className={
            button({ variant: "accent" }) +
            " relative w-full whitespace-normal! wrap-anywhere text-center"
          }
          onClick={jumpToSubmit}
        >
          Send my quote request
        </button>
        <p className={cx([text({ variant: "body-m" }), "relative wrap-anywhere text-white"])}>
          Questions?{" "}
          <a href="mailto:hello@cleaningforqueers.ca" className="underline">
            hello@cleaningforqueers.ca
          </a>
        </p>
      </aside>
      {!submitVisible && (
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 bg-forest px-5 pt-3 pb-[max(.75rem,env(safe-area-inset-bottom))] text-mint shadow-lg sm:hidden">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => sheet.current?.showModal()}
            className="grid min-h-11 cursor-pointer justify-items-start text-left"
          >
            <span className={text({ variant: "label-caps" })}>Estimated total</span>
            <strong className="font-display text-xl">
              <Total estimate={estimate} /> <span aria-hidden="true">⌃</span>
            </strong>
          </button>
          <button type="button" className={button({ variant: "accent" })} onClick={jumpToSubmit}>
            Send
          </button>
        </div>
      )}
      <dialog
        ref={sheet}
        aria-labelledby="estimate-sheet-title"
        className="fixed inset-x-0 top-auto bottom-0 m-0 max-h-[85dvh] w-full max-w-none overflow-y-auto rounded-t-3xl bg-forest p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-mint backdrop:bg-forest-deep/50"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 id="estimate-sheet-title" className={text({ variant: "heading-s" })}>
            Your estimate
          </h2>
          <button
            type="button"
            className="min-h-11 cursor-pointer px-2 font-bold"
            onClick={() => sheet.current?.close()}
          >
            Close
          </button>
        </div>
        <EstimateDetails {...summary} />
        <button
          type="button"
          onClick={jumpToSubmit}
          className={button({ variant: "accent" }) + " mt-4 w-full whitespace-normal! text-center"}
        >
          Send my quote request
        </button>
      </dialog>
    </>
  );
}
