import type { ReactNode } from "react";
import Spiral from "../icons/spiral.svg?react";
import { text } from "../theme/text";

type Props = {
  label: string;
  children: ReactNode;
  description: ReactNode;
};

export default function PageIntro({ label, children, description }: Props) {
  return (
    <section className="relative isolate grid gap-4 overflow-hidden bg-sage px-5 py-10 sm:gap-5 sm:px-[clamp(1.25rem,4.45vw,4rem)] sm:pt-24 sm:pb-20">
      <Spiral
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none absolute -top-10 -right-15 -z-10 size-[220px] opacity-8 sm:-top-15 sm:size-[420px]"
      />
      <p className={text({ variant: "label-caps" })}>{label}</p>
      <h1 className={text({ variant: "display-xl", className: "max-sm:tracking-[-1px]" })}>
        {children}
      </h1>
      <p className={text({ variant: "body-l", className: "max-w-[640px] text-charcoal" })}>
        {description}
      </p>
    </section>
  );
}
