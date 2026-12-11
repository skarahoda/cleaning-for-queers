import type { ComponentProps } from "react";
import { QuoteForm } from "./components";

export function QuotePage(props: ComponentProps<typeof QuoteForm>) {
  return (
    <main className="grow bg-cream text-forest">
      <QuoteForm key={props.service} {...props} />
    </main>
  );
}
