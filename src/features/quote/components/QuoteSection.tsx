import type { ReactNode } from "react";
import { text } from "../../../theme/text";

export function QuoteSection({
  number,
  title,
  description,
  children,
}: {
  number: number;
  title: string;
  description: string;
  children: ReactNode;
}) {
  const id = "quote-section-" + number;
  return (
    <section
      aria-labelledby={id}
      className="grid min-w-0 gap-5 rounded-2xl border border-line bg-white p-4 sm:gap-7 sm:rounded-3xl sm:p-[clamp(1.25rem,2.5vw,2.25rem)]"
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-full bg-forest font-display font-bold text-mint sm:size-10"
        >
          {number}
        </span>
        <div>
          <h2 id={id} className={text({ variant: "heading-s" })}>
            {title}
          </h2>
          <p className="text-sm text-charcoal">{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}
