import type { ComponentProps } from "react";
import QuoteForm from "./QuoteForm";
import "./quote-page.css";

export default function QuotePage(props: ComponentProps<typeof QuoteForm>) {
  return (
    <main data-quote-page className="grow bg-cream text-forest">
      <QuoteForm key={props.service} {...props} />
    </main>
  );
}
