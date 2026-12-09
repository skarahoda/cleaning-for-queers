import { cx } from "class-variance-authority";
import PageIntro from "../blocks/PageIntro";
import QuoteBand from "../blocks/QuoteBand";
import Check from "../icons/check.svg?react";
import Spiral from "../icons/spiral.svg?react";
import { text } from "../theme/text";

const promises = [
  {
    title: "Safe space",
    short: "Your identity, your home, your rules.",
    extra: " Always.",
    color: "bg-forest text-mint",
  },
  {
    title: "No judgement",
    short: "Messy is normal. Life happens.",
    extra: " I'm here to help, not comment.",
    color: "bg-sage",
  },
  {
    title: "Respectful",
    short: "Your space and your things, handled with care.",
    extra: "",
    color: "bg-sage",
  },
  {
    title: "Reliable",
    short: "On time, same cleaner, clear prices.",
    extra: " No surprises.",
    color: "bg-mint",
  },
];

const firstVisit = [
  [
    "Price confirmed up front by email or text.",
    "I confirm your booking by email or text, with the price up front.",
  ],
  [
    "I bring products; you have a vacuum & mop ready.",
    "I arrive on time with cleaning products, cloths and brushes. You provide a working vacuum and mop.",
  ],
  [
    "Quick walk-through of your priorities.",
    "We do a quick walk-through so I know your priorities.",
  ],
  [
    "Stay or head out — whatever feels right.",
    "I clean, you do your thing. Stay or head out — whatever feels right.",
  ],
  [
    "Pay after, by e-Transfer.",
    "Payment after the clean by e-Transfer. No deposit to request a quote.",
  ],
];

const sectionPadding = "px-5 py-12 sm:px-[clamp(1.25rem,4.45vw,4rem)] sm:py-28";
const display = [text({ variant: "display-l" }), "max-sm:tracking-[-1px]"];
const label = text({ variant: "label-caps" });

export default function AboutPage() {
  return (
    <main className="grow bg-cream text-forest">
      <PageIntro
        label="About"
        description={
          <>
            <span className="sm:hidden">
              A queer-owned, one-person cleaning service in Toronto — made for queer and trans
              folks.
            </span>
            <span className="hidden sm:inline">
              Cleaning for Queers is a queer-owned, one-person cleaning service in Toronto, made for
              queer and trans folks — and anyone who wants a judgement-free clean.
            </span>
          </>
        }
      >
        Cleaning by someone
        <br className="hidden sm:block" /> who gets it.
      </PageIntro>

      <section
        aria-labelledby="story"
        className={cx([
          sectionPadding,
          "grid items-center gap-[18px] sm:grid-cols-[minmax(0,560fr)_minmax(0,672fr)] sm:gap-[clamp(1.5rem,5.56vw,5rem)]",
        ])}
      >
        <div className="relative h-[360px] overflow-hidden rounded-[20px] bg-forest sm:h-auto sm:min-h-[360px] sm:w-full sm:max-w-[560px] sm:rounded-3xl sm:aspect-[7/8]">
          <Spiral
            aria-hidden="true"
            focusable="false"
            className="absolute top-[123.75px] left-[37%] size-[315px] text-mint opacity-12 sm:top-[41%] sm:size-[504px]"
          />
          <p className={cx([label, "absolute bottom-4 left-4 text-mint/60 sm:bottom-6 sm:left-6"])}>
            Photo · Simay with cleaning kit
          </p>
        </div>
        <div className="grid gap-[18px] sm:gap-6">
          <p className={label}>My story</p>
          <h2 id="story" className={cx(display)}>
            Hi, I'm Simay (she/her).
          </h2>
          <p className={cx([text({ variant: "body-l" }), "max-w-[600px] text-charcoal"])}>
            Letting someone into your home is personal. For a lot of us, it can also feel unsafe —
            the looks, the questions, the comments
            <span className="hidden sm:inline"> about your space or your life</span>.
          </p>
          <p className={cx([text({ variant: "body-l" }), "max-w-[600px] text-charcoal"])}>
            <span className="sm:hidden">
              So I ask your pronouns and use them. I don't judge the mess or the bad week behind it.
              I just clean — carefully and thoroughly.
            </span>
            <span className="hidden sm:inline">
              I started Cleaning for Queers so you never have to brace yourself. I ask your pronouns
              and use them. I don't judge the mess, the dishes, or the bad week behind them. I just
              clean — carefully and thoroughly.
            </span>
          </p>
          <p className="hidden text-sm leading-[1.5] text-charcoal/75 sm:block">
            — Simay, founder &amp; your cleaner
          </p>
        </div>
      </section>

      <section
        aria-labelledby="promises"
        className={cx([sectionPadding, "grid gap-3 bg-white sm:gap-12"])}
      >
        <p className={label}>What I stand for</p>
        <h2 id="promises" className={cx(display)}>
          Four promises<span className="hidden sm:inline">, every visit</span>
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-6 min-[1000px]:grid-cols-4">
          {promises.map(({ title, short, extra, color }, index) => (
            <li
              key={title}
              className={cx([
                color,
                "flex items-center gap-4 rounded-2xl p-5 sm:flex-col sm:items-start sm:gap-0 sm:rounded-[20px] sm:p-7",
              ])}
            >
              <Spiral
                aria-hidden="true"
                focusable="false"
                className="size-8 shrink-0 sm:mb-14 sm:size-9"
              />
              <div className="grid gap-0.5 sm:gap-3">
                <h3 className={text({ variant: "heading-s" })}>{title}</h3>
                <p
                  className={cx([
                    text({ variant: "body-m" }),
                    index === 0 ? "text-cream" : "text-charcoal",
                  ])}
                >
                  {short}
                  <span className="hidden sm:inline">{extra}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="first-visit"
        className={cx([
          sectionPadding,
          "grid gap-4 sm:grid-cols-[minmax(0,480fr)_minmax(0,752fr)] sm:gap-[clamp(1.5rem,5.56vw,5rem)]",
        ])}
      >
        <div className="grid content-start gap-3 sm:gap-4">
          <p className={label}>What to expect</p>
          <h2 id="first-visit" className={cx(display)}>
            Your first visit
          </h2>
        </div>
        <ol role="list" className="grid gap-3 sm:gap-5">
          {firstVisit.map(([mobile, desktop]) => (
            <li
              key={mobile}
              className="flex items-start gap-3 border-b border-line pb-3.5 sm:gap-4 sm:pb-5"
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-mint sm:size-8">
                <Check aria-hidden="true" focusable="false" className="size-4 sm:size-[18px]" />
              </span>
              <p
                className={cx([
                  text({ variant: "body-l" }),
                  "text-charcoal max-sm:text-base max-sm:leading-[1.55]",
                ])}
              >
                <span className="sm:hidden">{mobile}</span>
                <span className="hidden sm:inline">{desktop}</span>
              </p>
            </li>
          ))}
        </ol>
      </section>
      <QuoteBand />
    </main>
  );
}
