import { cx } from "class-variance-authority";
import { AddOnTile } from "#core";
import { PageIntro, QuoteBand } from "#blocks";
import { ServiceCard } from "./components";
import {
  cleaningStartingPrices,
  formatRate,
  type addOns as catalogAddOns,
  type Service,
} from "#data";
import { Plus } from "#icons";
import { text } from "#theme";

const questions = [
  {
    question: "Do I need to be home?",
    answer: "No. Many clients leave a key or buzzer code. Whatever you're comfortable with.",
    mobileAnswer: "No — leave a key or buzzer code if you prefer.",
  },
  {
    question: "Do you bring supplies?",
    answer:
      "I bring all cleaning products, cloths and brushes. You provide a working vacuum (emptied and charged) and a mop — required for every clean.",
  },
  {
    question: "How do I pay?",
    answer: "After the clean, by e-Transfer. No payment is needed to request a quote.",
  },
  {
    question: "What if I need to reschedule?",
    mobileQuestion: "Rescheduling?",
    answer: "Free with 48 hours' notice. Life happens — just let me know.",
  },
];

const gutter = "px-5 sm:px-[clamp(1.25rem,4.45vw,4rem)]";
const label = text({ variant: "label-caps" });
const heading = text({ variant: "heading-s" });
const display = [text({ variant: "display-l" }), "max-sm:tracking-[-1px]"];

export function ServicesPage({
  services,
  addOns,
}: {
  services: Service[];
  addOns: typeof catalogAddOns;
}) {
  return (
    <main className="grow bg-cream text-forest">
      <PageIntro
        label="Queer-owned cleaning"
        description={
          <>
            Recurring cleaning{" "}
            {formatRate({ amount: cleaningStartingPrices.recurring, kind: "starting" })}, deep
            cleaning {formatRate({ amount: cleaningStartingPrices.firstTime, kind: "starting" })},
            and move-in or move-out cleaning{" "}
            {formatRate({ amount: cleaningStartingPrices.moveInOut, kind: "starting" })}.{" "}
            <span className="hidden sm:inline">
              Whole-home cleans include kitchen, bathrooms, dusting, floors and tidying.{" "}
            </span>
            I’ll confirm your quote before I come.
          </>
        }
      >
        Toronto home cleaning services and prices
      </PageIntro>

      <nav
        aria-label="Jump to a service"
        className="flex gap-2 overflow-x-auto px-5 pt-5 pb-1 sm:hidden"
      >
        {services.map(({ id, jump }) => (
          <a
            key={id}
            href={`#${id}`}
            className="shrink-0 rounded-full border-[1.5px] border-line bg-white px-5 py-3 text-sm leading-[1.5] font-extrabold hover:border-forest focus-visible:-outline-offset-4"
          >
            {jump}
          </a>
        ))}
      </nav>

      <section
        aria-label="Cleaning services and prices"
        className={cx([gutter, "grid gap-4 pt-5 pb-12 sm:gap-6 sm:py-24"])}
      >
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
        <aside
          aria-label="Equipment and exclusions"
          className="grid gap-[18px] rounded-[20px] bg-sage p-5 text-sm leading-[1.5] text-charcoal sm:grid-cols-3 sm:gap-10 sm:px-8 sm:py-7"
        >
          <div className="grid content-start gap-2">
            <h2 className={cx([label, "flex flex-wrap items-center gap-2 text-forest"])}>
              You provide{" "}
              <span className="rounded-full bg-forest px-2 py-0.5 text-mint">Required</span>
            </h2>
            <p>A working vacuum (emptied &amp; charged) and a mop. Required for every clean.</p>
          </div>
          <div className="grid content-start gap-2">
            <h2 className={cx([label, "text-forest"])}>I bring</h2>
            <p>All cleaning products, cloths, sponges and brushes. Scent-free on request.</p>
          </div>
          <div className="grid content-start gap-2">
            <h2 className={cx([label, "text-forest"])}>Not included</h2>
            <p>
              Outside windows, carpet shampooing, mould or biohazard clean-up, moving heavy
              furniture, washing full walls (I spot-clean).
            </p>
          </div>
        </aside>
      </section>

      <section
        aria-labelledby="add-ons"
        className={cx([gutter, "grid gap-4 bg-sage py-12 sm:gap-10 sm:py-24"])}
      >
        <div className="grid gap-3 sm:gap-4">
          <p className={label}>Add-ons</p>
          <h2 id="add-ons" className={cx(display)}>
            Little extras<span className="hidden sm:inline">, big difference</span>
          </h2>
        </div>
        <div
          role="group"
          aria-label="Add-ons"
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
        >
          {addOns.map((addOn) => (
            <AddOnTile key={addOn.id} disabled name={addOn.name} price={formatRate(addOn)} />
          ))}
        </div>
      </section>

      <section
        aria-labelledby="faq"
        className={cx([
          gutter,
          "grid bg-cream py-12 sm:grid-cols-[minmax(0,420fr)_minmax(0,812fr)] sm:gap-[clamp(1.5rem,5.56vw,5rem)] sm:py-28",
        ])}
      >
        <div className="grid content-start gap-3 pb-4 sm:gap-4 sm:pb-0">
          <p className={label}>Good to know</p>
          <h2 id="faq" className={cx(display)}>
            Questions,
            <br className="hidden sm:block" /> answered
          </h2>
        </div>
        <div className="sm:hidden">
          {questions.map(({ question, answer, mobileQuestion, mobileAnswer }, index) => (
            <details
              key={question}
              open={index === 0}
              className="group/faq border-b border-line py-[18px]"
            >
              <summary
                className={cx([
                  heading,
                  "flex cursor-pointer list-none items-center justify-between gap-2 [&::-webkit-details-marker]:hidden",
                ])}
              >
                {mobileQuestion ?? question}
                <Plus
                  aria-hidden="true"
                  focusable="false"
                  className="size-5 shrink-0 group-open/faq:hidden"
                />
                <span
                  className="hidden w-5 shrink-0 justify-center group-open/faq:flex"
                  aria-hidden="true"
                >
                  −
                </span>
              </summary>
              <p className={cx([text({ variant: "body-m" }), "mt-2 text-charcoal"])}>
                {mobileAnswer ?? answer}
              </p>
            </details>
          ))}
        </div>
        <dl className="hidden sm:block">
          {questions.map(({ question, answer }) => (
            <div key={question} className="grid gap-2 border-b border-line py-6">
              <dt className={heading}>{question}</dt>
              <dd className={cx([text({ variant: "body-m" }), "max-w-[680px] text-charcoal"])}>
                {answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <QuoteBand />
    </main>
  );
}
