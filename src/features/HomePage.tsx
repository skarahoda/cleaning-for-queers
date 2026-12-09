import { cx } from "class-variance-authority";
import ButtonLink from "../core/ButtonLink";
import Spiral from "../icons/spiral.svg?react";
import { text } from "../theme/text";

const values = [
  "Pronouns always respected",
  "Queer-owned & operated",
  "No judgement, ever",
  "Flexible scheduling",
];

const services = [
  {
    title: "Recurring clean",
    mobile: "Weekly, every 2 weeks or monthly.",
    desktop: "Weekly, every 2 weeks or monthly. Same cleaner, same care, every time.",
    price: 160,
    accent: false,
  },
  {
    title: "First-time reset",
    mobile: "A deep top-to-bottom clean.",
    desktop: "A deep top-to-bottom clean to get your home back to baseline.",
    price: 230,
    accent: true,
  },
  {
    title: "Move-in / move-out",
    mobile: "Spotless for keys or unpacking.",
    desktop: "Hand back the keys — or start fresh — with a spotless, empty home.",
    price: 280,
    accent: false,
  },
];

const steps = [
  {
    title: "Get a quote",
    mobile: "About 2 minutes.",
    desktop: "Answer a few questions about your home. Takes about 2 minutes.",
  },
  {
    title: "I confirm",
    mobile: "Price and time within 24 hours.",
    desktop: "I reply within 24 hours with your price and available times.",
  },
  {
    title: "I clean",
    mobile: "Cleaning products included.",
    desktop: "I bring the cleaning products. You have a vacuum and mop ready.",
  },
  {
    title: "You relax",
    mobile: "Rebook whenever you like.",
    desktop: "Come home to a clean space. Rebook whenever you like.",
  },
];

const gutter = "px-5 sm:px-[clamp(1.25rem,4.45vw,4rem)]";
const sectionPadding = [gutter, "py-14 sm:py-28"];
const label = text({ variant: "label-caps" });
const display = text({ variant: "display-l" });
const largeDisplay = text({ variant: "display-xl" });
const heading = text({ variant: "heading-s" });
const body = text({ variant: "body-m" });
const largeBody = text({ variant: "body-l" });
const smallBody = "text-sm leading-[1.5]";

export default function HomePage() {
  return (
    <main className="grow bg-cream text-forest">
      <section
        className={cx([
          gutter,
          "grid items-center gap-5 pt-8 pb-12 sm:grid-cols-2 sm:gap-[clamp(1.5rem,5vw,4rem)] sm:pt-22 sm:pb-24",
        ])}
      >
        <div className="flex min-w-0 flex-col gap-5 sm:items-start sm:gap-6">
          <p className={label}>
            Home cleaning · Toronto<span className="hidden sm:inline"> · Queer-owned</span>
          </p>
          <h1 className={cx([largeDisplay, "max-sm:tracking-[-1px]"])}>
            A clean home,
            <br />
            no judgement.
          </h1>
          <p className={cx([largeBody, "max-w-[560px] text-charcoal"])}>
            <span className="sm:hidden">
              Tired? Overwhelmed? Let me take this one thing off your plate — with care and your
              pronouns respected.
            </span>
            <span className="hidden sm:inline">
              Tired? Overwhelmed? Can't keep up? I get it. Let me take this one thing off your plate
              — with care, discretion and your pronouns respected.
            </span>
          </p>
          <div className="grid gap-3 sm:flex sm:flex-wrap sm:gap-4">
            <ButtonLink to="/quote">Get a quote</ButtonLink>
            <ButtonLink to="/services" variant="outline">
              See services
            </ButtonLink>
          </div>
          <p className={cx([smallBody, "text-charcoal/75"])}>
            <span className="sm:hidden">Free estimate · no payment to request</span>
            <span className="hidden sm:inline">
              Free estimate in 2 minutes · No payment needed to request
            </span>
          </p>
        </div>

        <div className="relative h-[300px] overflow-hidden rounded-[20px] bg-sage sm:h-[560px] sm:rounded-3xl">
          <Spiral
            aria-hidden="true"
            focusable="false"
            className="absolute top-[97.5px] left-[46%] size-[270px] opacity-12 sm:top-[182px] sm:left-[43.1%] sm:size-[504px]"
          />
          <p
            className={cx([
              heading,
              "absolute top-[30px] left-2 rotate-6 rounded-full bg-mint px-4 py-2.5 sm:top-11 sm:left-5 sm:px-5 sm:py-3",
            ])}
          >
            Safe space
          </p>
          <p className={cx([label, "absolute bottom-4 left-4 opacity-60 sm:bottom-6 sm:left-6"])}>
            Photo · Soap foam close-up
          </p>
        </div>
      </section>

      <ul
        className={cx([
          gutter,
          "flex flex-col gap-3.5 bg-forest py-6 text-base leading-[1.55] font-bold text-mint sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:py-7",
        ])}
      >
        {values.map((value) => (
          <li key={value} className="flex items-center gap-3">
            <Spiral
              aria-hidden="true"
              focusable="false"
              strokeWidth="48"
              className="size-5 shrink-0 sm:size-[22px]"
            />
            {value}
          </li>
        ))}
      </ul>

      <section
        aria-labelledby="home-services"
        className={cx([sectionPadding, "grid gap-5 bg-white sm:gap-12"])}
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-5 sm:gap-4">
            <p className={label}>Services</p>
            <h2 id="home-services" className={cx([display, "max-sm:tracking-[-1px]"])}>
              <span className="sm:hidden">Pick the clean that fits your life.</span>
              <span className="hidden sm:inline">
                Pick the clean that fits
                <br />
                your life right now.
              </span>
            </h2>
          </div>
          <div className="hidden shrink-0 sm:block">
            <ButtonLink to="/services" variant="outline">
              All services
            </ButtonLink>
          </div>
        </div>

        <ul className="grid gap-5 sm:grid-cols-3 sm:gap-6">
          {services.map(({ title, mobile, desktop, price, accent }) => (
            <li
              key={title}
              className={cx([
                "flex items-center gap-4 rounded-[20px] p-5 sm:flex-col sm:items-start sm:rounded-3xl sm:p-[clamp(0.875rem,2.25vw,2rem)]",
                accent ? "bg-forest text-mint" : "bg-sage text-forest",
              ])}
            >
              <Spiral
                aria-hidden="true"
                focusable="false"
                className={cx(["size-9 shrink-0 sm:mb-10 sm:size-10", !accent && "text-charcoal"])}
              />
              <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-initial sm:gap-4">
                <h3 className="font-display text-xl leading-[26px] font-bold tracking-[-0.5px] sm:text-[clamp(1.25rem,2.78vw,2.5rem)] sm:leading-[1.1] sm:tracking-[-1px]">
                  {title}
                </h3>
                <p
                  className={cx([
                    accent ? "text-cream" : "text-charcoal",
                    smallBody,
                    "max-w-[340px] sm:text-base sm:leading-[1.55]",
                  ])}
                >
                  <span className="sm:hidden">{mobile}</span>
                  <span className="hidden sm:inline">{desktop}</span>
                </p>
              </div>
              <p
                className={cx([
                  heading,
                  "shrink-0 max-sm:font-sans max-sm:text-sm max-sm:leading-[1.5] max-sm:font-extrabold max-sm:tracking-normal",
                ])}
              >
                from ${price}
              </p>
            </li>
          ))}
        </ul>
        <div className="grid sm:hidden">
          <ButtonLink to="/services" variant="outline">
            All services &amp; prices
          </ButtonLink>
        </div>
      </section>

      <section
        aria-labelledby="home-steps"
        className={cx([sectionPadding, "flex flex-col gap-6 bg-sage sm:gap-14"])}
      >
        <div className="flex flex-col gap-6 sm:gap-4">
          <p className={label}>How it works</p>
          <h2 id="home-steps" className={cx([display, "max-sm:tracking-[-1px]"])}>
            Four gentle steps
          </h2>
        </div>
        <ol role="list" className="grid gap-6 sm:grid-cols-4">
          {steps.map(({ title, mobile, desktop }, index) => (
            <li
              key={title}
              className="flex items-start gap-4 border-t-[1.5px] border-forest pt-4 sm:flex-col sm:gap-3 sm:border-t-2 sm:pt-6"
            >
              <span aria-hidden="true" className={text({ variant: "display-m" })}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-0.5 sm:gap-3">
                <h3 className={heading}>{title}</h3>
                <p className={cx([body, "max-w-[280px] text-charcoal"])}>
                  <span className="sm:hidden">{mobile}</span>
                  <span className="hidden sm:inline">{desktop}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="home-about"
        className={cx([
          sectionPadding,
          "grid items-center gap-5 sm:grid-cols-[minmax(0,520fr)_minmax(0,712fr)] sm:gap-[clamp(1.5rem,5.56vw,5rem)]",
        ])}
      >
        <div className="relative h-[280px] overflow-hidden rounded-[20px] bg-forest text-mint sm:aspect-square sm:h-auto sm:rounded-3xl">
          <Spiral
            aria-hidden="true"
            focusable="false"
            className="absolute top-[91px] left-[49.6%] size-[252px] opacity-12 sm:top-[32.5%] sm:left-[37%] sm:size-[90%]"
          />
          <p className={cx([label, "absolute bottom-4 left-4 opacity-60 sm:bottom-6 sm:left-6"])}>
            Photo · Portrait of the cleaner
          </p>
        </div>
        <div className="flex flex-col gap-5 sm:gap-6">
          <p className={label}>About</p>
          <h2 id="home-about" className={cx([display, "max-w-[640px] max-sm:tracking-[-1px]"])}>
            Hi, I'm Simay (she/her).
          </h2>
          <p className={cx([largeBody, "max-w-[620px] text-charcoal"])}>
            <span className="sm:hidden">
              Everyone deserves to feel safe when someone comes into their home. No awkward
              questions, no judgement about the mess — just a calm, thorough clean.
            </span>
            <span className="hidden sm:inline">
              I started Cleaning for Queers because everyone deserves to feel safe and relaxed when
              someone comes into their home. No awkward questions, no judgement about the mess —
              just a calm, thorough clean from someone who gets it.
            </span>
          </p>
          <div className="grid sm:block">
            <ButtonLink to="/about" variant="outline">
              More about me
            </ButtonLink>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="home-quote"
        className={cx([
          gutter,
          "relative isolate flex flex-col gap-5 overflow-hidden bg-forest py-14 text-mint sm:items-center sm:gap-7 sm:py-26 sm:text-center",
        ])}
      >
        <Spiral
          aria-hidden="true"
          focusable="false"
          className="absolute -top-15 -right-[110px] -z-10 size-[300px] opacity-7 sm:-top-30 sm:-right-40 sm:size-[560px]"
        />
        <h2 id="home-quote" className={cx([largeDisplay, "max-sm:tracking-[-1px]"])}>
          Ready for a lighter week?
        </h2>
        <p className={cx([largeBody, "text-cream"])}>
          <span className="sm:hidden">Your estimate within 24 hours.</span>
          <span className="hidden sm:inline">
            Tell me about your home and I'll send your estimate within 24 hours.
          </span>
        </p>
        <div className="grid sm:block">
          <ButtonLink to="/quote" variant="accent">
            Get a quote
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
