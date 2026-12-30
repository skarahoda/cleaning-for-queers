import { cx } from "class-variance-authority";
import { useState } from "react";
import { AddOnTile } from "#core";
import { PageIntro, QuoteBand } from "#blocks";
import { ServiceCard } from "./components";
import { formatRate, type addOns as catalogAddOns, type Service } from "#data";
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
      "Yes, I bring cleaning products, cloths, sponges and brushes. You’ll need to provide a working vacuum (emptied and charged) and a mop. For move-in/out cleans, I can bring both.",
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

function FaqAccordion({
  question,
  answer,
  initiallyExpanded = false,
}: {
  question: string;
  answer: string;
  initiallyExpanded?: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(initiallyExpanded);
  const panelId = `faq-${question.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <div className="border-b border-line py-[18px]">
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={panelId}
        onClick={() => setIsExpanded((open) => !open)}
        className={cx([
          heading,
          "flex w-full cursor-pointer items-center justify-between gap-2 text-left",
        ])}
      >
        {question}
        <Plus
          aria-hidden="true"
          focusable="false"
          className={cx([
            "size-5 shrink-0 transition-transform duration-200 motion-reduce:transition-none",
            isExpanded && "rotate-45",
          ])}
        />
      </button>
      <div
        id={panelId}
        aria-hidden={!isExpanded}
        inert={!isExpanded}
        className={cx([
          "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
          isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        ])}
      >
        <div className="min-h-0 overflow-hidden">
          <p className={cx([text({ variant: "body-m" }), "mt-2 text-charcoal"])}>{answer}</p>
        </div>
      </div>
    </div>
  );
}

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
        label="Services &amp; prices"
        description={
          <>
            <span className="hidden sm:inline">
              Every clean includes kitchen, bathrooms, dusting, floors and tidying.{" "}
            </span>
            Prices are starting points — your quote is confirmed before I come.
          </>
        }
      >
        Honest prices,
        <br className="hidden sm:block" /> thorough cleans.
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
            <h2 className={cx([label, "text-forest"])}>You provide</h2>
            <p>
              A working vacuum (emptied and charged) and a mop. Both are optional for move-in/out
              cleans.
            </p>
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
            <FaqAccordion
              key={question}
              question={mobileQuestion ?? question}
              answer={mobileAnswer ?? answer}
              initiallyExpanded={index === 0}
            />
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
