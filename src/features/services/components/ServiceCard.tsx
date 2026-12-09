import { cx } from "class-variance-authority";
import ButtonLink from "../../../core/ButtonLink";
import Check from "../../../icons/check.svg?react";
import ChevronDown from "../../../icons/chevron-down.svg?react";
import Spiral from "../../../icons/spiral.svg?react";
import { text } from "../../../theme/text";
import { formatRate, type Service } from "../../../data/services.constants";

type Props = {
  service: Service;
  expanded?: boolean;
};

export default function ServiceCard({ service, expanded = false }: Props) {
  const { id, title, description, prices, groups, intro, note } = service;
  const titleId = `${id}-title`;
  const quoteSearch = { service: id };

  return (
    <article
      id={id}
      aria-labelledby={titleId}
      className="group/card scroll-mt-24 overflow-hidden rounded-[20px] border-[1.5px] border-line bg-white has-[details[open]]:border-forest sm:scroll-mt-28 sm:rounded-3xl"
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

      <details open={expanded} className="group/details">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 border-t border-line bg-cream px-5 py-3.5 font-extrabold leading-[1.55] focus-visible:outline-none focus-visible:underline group-open/details:border-forest group-open/details:bg-forest group-open/details:text-mint sm:px-8 sm:py-[18px] [&::-webkit-details-marker]:hidden">
          <span className="group-open/details:hidden">See what's included</span>
          <span className="hidden group-open/details:inline">Hide what's included</span>
          <ChevronDown
            aria-hidden="true"
            focusable="false"
            className="size-5 shrink-0 group-open/details:rotate-180"
          />
        </summary>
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
      </details>
      <div className="grid px-5 pt-4 pb-5 group-has-[details[open]]/card:pt-0 sm:hidden">
        <div className="hidden group-has-[details[open]]/card:grid">
          <ButtonLink to="/quote" search={quoteSearch} aria-label={`Get a quote for ${title}`}>
            Get a quote
          </ButtonLink>
        </div>
        <div className="grid group-has-[details[open]]/card:hidden">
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
