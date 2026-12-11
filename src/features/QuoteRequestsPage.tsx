import { text } from "#theme";

export function QuoteRequestsPage() {
  return (
    <main className="grid grow content-start gap-5 bg-cream px-5 py-10 text-forest sm:px-[clamp(1.25rem,4.45vw,4rem)] sm:py-20">
      <h1 className={text({ variant: "display-l" })}>Quote requests</h1>
      <p className={text({ variant: "body-l" })}>Quote requests will appear here.</p>
    </main>
  );
}
