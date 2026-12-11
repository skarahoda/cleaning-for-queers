import { Link, useNavigate } from "@tanstack/react-router";
import { Select } from "#core";
import type { QuoteRequests } from "#data";
import { ChevronDown } from "#icons";

const pageSizes = [10, 25, 50, 100];
const number = new Intl.NumberFormat("en-CA");
const pageControl =
  "inline-flex h-10 min-w-8 items-center justify-center rounded-lg border border-line px-1.5 text-sm font-bold tabular-nums hover:bg-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest disabled:opacity-40 disabled:hover:bg-transparent aria-[current=page]:border-forest aria-[current=page]:bg-forest aria-[current=page]:text-mint sm:min-w-10";

function getPageItems(page: number, lastPage: number): (number | "before" | "after")[] {
  if (lastPage <= 7) return Array.from({ length: lastPage }, (_, index) => index + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, "after", lastPage];
  if (page >= lastPage - 3) {
    return [1, "before", lastPage - 4, lastPage - 3, lastPage - 2, lastPage - 1, lastPage];
  }
  return [1, "before", page - 1, page, page + 1, "after", lastPage];
}

function StepLink({
  direction,
  page,
  size,
  disabled,
}: {
  direction: "prev" | "next";
  page: number;
  size: number;
  disabled: boolean;
}) {
  const label = direction === "prev" ? "Previous page" : "Next page";
  const icon = (
    <ChevronDown
      aria-hidden="true"
      className={direction === "prev" ? "size-4 rotate-90" : "size-4 -rotate-90"}
    />
  );

  if (disabled) {
    return (
      <button type="button" className={pageControl} disabled aria-label={label}>
        {icon}
      </button>
    );
  }

  return (
    <Link
      to="/quote-requests"
      search={{ page, size }}
      rel={direction}
      aria-label={label}
      className={pageControl}
    >
      {icon}
    </Link>
  );
}

export function RequestsPagination({
  page,
  size,
  total,
}: Pick<QuoteRequests, "page" | "size" | "total">) {
  const navigate = useNavigate({ from: "/quote-requests" });
  const lastPage = Math.ceil(total / size);
  const sizes = Array.from(new Set([...pageSizes, size])).sort((a, b) => a - b);
  const firstResult = (page - 1) * size + 1;
  const lastResult = Math.min(page * size, total);

  return (
    <nav
      aria-label="Quote requests pagination"
      className="flex shrink-0 flex-col gap-3 border-t border-line pt-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
    >
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <p aria-live="polite" className="text-forest/80">
          Showing {number.format(firstResult)}–{number.format(lastResult)} of {number.format(total)}{" "}
          {total === 1 ? "request" : "requests"}
        </p>
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="text-forest/80">
            Per page
          </span>
          <div className="w-32">
            <Select
              aria-label="Requests per page"
              size="compact"
              value={String(size)}
              options={sizes.map((value) => ({ value: String(value), label: `${value} per page` }))}
              onChange={(value) => void navigate({ search: { page: 1, size: Number(value) } })}
            />
          </div>
        </div>
      </div>

      <ul role="list" className="flex flex-wrap items-center gap-1 sm:ml-auto">
        <li>
          <StepLink direction="prev" page={page - 1} size={size} disabled={page <= 1} />
        </li>
        {getPageItems(page, lastPage).map((item) => (
          <li key={item}>
            {typeof item === "number" ? (
              <Link
                to="/quote-requests"
                search={{ page: item, size }}
                activeOptions={{ exact: true, explicitUndefined: true }}
                aria-label={`Page ${number.format(item)}`}
                aria-current={item === page ? "page" : undefined}
                className={pageControl}
              >
                {number.format(item)}
              </Link>
            ) : (
              <span
                aria-hidden="true"
                className="inline-flex h-10 min-w-8 items-center justify-center rounded-lg border border-line text-sm text-forest/70 sm:min-w-10"
              >
                …
              </span>
            )}
          </li>
        ))}
        <li>
          <StepLink direction="next" page={page + 1} size={size} disabled={page >= lastPage} />
        </li>
      </ul>
    </nav>
  );
}
