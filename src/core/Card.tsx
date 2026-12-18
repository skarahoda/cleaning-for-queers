import type { ReactNode } from "react";

type CardProps = {
  as?: "div" | "section";
  children: ReactNode;
};

export function Card({ as: Element = "div", children }: CardProps) {
  return (
    <Element className="grid min-w-0 gap-4 rounded-xl border border-line bg-white p-4 sm:p-6">
      {children}
    </Element>
  );
}
