import { useState } from "react";
import { cx } from "class-variance-authority";
import { ButtonLink } from "#core";
import { Check, ChevronDown, Spiral } from "#icons";
import { text } from "#theme";
import { formatRate, type Service } from "#data";

type Props = {
  service: Service;
  expanded?: boolean;
};

export function ServiceCard({ service, expanded = false }: Props) {
  const [isExpanded, setIsExpanded] = useState(expanded);
  const { id, title, description, prices, groups, intro, note } = service;
  const titleId = `${id}-title`;
  const quoteSearch = { service: id };

  return (
    <article
      id={id}
      aria-labelledby={titleId}
      className="group/card scroll-mt-24 overflow-hidden rounded-[20px] border-[1.5px] border-line bg-white has-[button[aria-expanded=true]]:border-forest sm:scroll-mt-28 sm:rounded-3xl"
    >
      <div className="grid gap-4 p-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-center sm:gap-[clamp(1rem,2.78vw,2.5rem)] sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)_auto]">
        <div className="flex items-center gap-3 sm:items-start sm:gap-4">
          <Spiral aria-hidden="true" focusable="false" className="size-7 shrink-0 sm:size-9" />
          <div className="grid gap-0.5 sm:gap-1.5">
            <h2
              id={titleId}
              className="font-display text-2xl leading-[1.2] font-bold tracking-[-0.5px] sm:text-[30px] sm:leading-[34px] sm:tracking-[-1px]"
            >
              {title}
            </h2>
            <p className="text-sm leading-[1.5] text-charcoal sm:text-base sm:leading-[1.55]">
              {description}
            </p>
          </div>
        </div>
        <dl className="divide-y divide-line rounded-xl bg-sage px-4 py-2 text-sm leading-[1.5] text-charcoal sm:text-base">
          {prices.map(({ label, ...price }) => (
            <div
              key={label}
              className="flex flex-wrap items-baseline justify-between gap-x-2 py-[7px]"
            >
              <dt>{label}</dt>
              <dd className="ml-auto font-extrabold text-forest">
                {formatRate(price.kind === "hour" ? { amount: price.amount } : price)}
              </dd>
            </div>
          ))}
        </dl>
        <div className="hidden sm:col-span-2 sm:block lg:col-span-1">
          <ButtonLink to="/quote" search={quoteSearch} aria-label={`Get a quote for ${title}`}>
            Get a quote
          </ButtonLink>
        </div>
      </div>

      <div>
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={`${id}-included`}
          onClick={() => setIsExpanded((open) => !open)}
          className="flex w-full cursor-pointer items-center gap-2 border-t border-line bg-cream px-5 py-3.5 text-left font-extrabold leading-[1.55] focus-visible:outline-none focus-visible:underline aria-expanded:border-forest aria-expanded:bg-forest aria-expanded:text-mint sm:px-8 sm:py-[18px]"
        >
          <ChevronDown
            aria-hidden="true"
            focusable="false"
            className={cx([
              "size-5 shrink-0 transition-transform duration-200 motion-reduce:transition-none",
              isExpanded && "rotate-180",
            ])}
          />
          {isExpanded ? "Hide what's included" : "See what's included"}
        </button>
        <div
          id={`${id}-included`}
          aria-hidden={!isExpanded}
          inert={!isExpanded}
          className={cx([
            "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
            isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          ])}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="grid gap-[18px] p-5 text-charcoal sm:gap-5 sm:px-8 sm:pt-7 sm:pb-8">
              {intro && <p className="font-bold text-forest">{intro}</p>}
              <div
                className={cx([
                  "grid gap-[18px] sm:gap-[clamp(1rem,2.78vw,2.5rem)]",
                  groups.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2",
                ])}
              >
                {groups.map(({ title: groupTitle, items }) => (
                  <div key={groupTitle} className="grid content-start gap-2.5">
                    <h3 className={cx([text({ variant: "label-caps" }), "text-forest"])}>
                      {groupTitle}
                    </h3>
                    <ul className="grid gap-2.5 text-sm leading-[1.5] sm:text-base sm:leading-[1.55]">
                      {items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            aria-hidden="true"
                            focusable="false"
                            className="mt-0.5 size-4 shrink-0 text-forest"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {note && (
                <p className="rounded-xl bg-sage px-4 py-3 text-sm font-bold text-forest">{note}</p>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="grid px-5 pt-4 pb-5 group-has-[button[aria-expanded=true]]/card:pt-0 sm:hidden">
        <div className="hidden group-has-[button[aria-expanded=true]]/card:grid">
          <ButtonLink to="/quote" search={quoteSearch} aria-label={`Get a quote for ${title}`}>
            Get a quote
          </ButtonLink>
        </div>
        <div className="grid group-has-[button[aria-expanded=true]]/card:hidden">
          <ButtonLink
            to="/quote"
            search={quoteSearch}
            variant="outline"
            aria-label={`Get a quote for ${title}`}
          >
            Get a quote
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
