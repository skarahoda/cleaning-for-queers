import { Link } from "@tanstack/react-router";
import { SubmissionTime } from "#blocks";
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "#core";
import { formatRate, type QuoteRequests } from "#data";
import { text } from "#theme";
import { RequestsPagination } from "./components/RequestsPagination";

type QuoteRequest = QuoteRequests["requests"][number];

function Requester({ request }: { request: QuoteRequest }) {
  return (
    <div className="wrap-anywhere">
      <Link
        to="/quote-requests/$requestId"
        params={{ requestId: request.id }}
        className="font-bold underline-offset-4 hover:underline focus-visible:underline after:absolute after:inset-0"
      >
        {request.name}
      </Link>
      <p>{request.email}</p>
    </div>
  );
}

function formatAddress({ address, unit }: Pick<QuoteRequest, "address" | "unit">) {
  return [address, unit && `Unit ${unit}`].filter(Boolean).join(", ") || "No address provided";
}

function RequestEntries({ requests }: Pick<QuoteRequests, "requests">) {
  return (
    <>
      <ul
        role="list"
        aria-label="Quote request results"
        data-scroll-restoration-id="quote-requests-mobile"
        tabIndex={0}
        className="min-h-0 divide-y divide-line overflow-auto overscroll-contain bg-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-forest sm:hidden"
      >
        {requests.map((request) => (
          <li
            key={request.id}
            className="relative grid gap-3 p-4 hover:bg-sage/40 focus-within:bg-sage/40"
          >
            <Requester request={request} />
            <dl className="grid gap-2">
              <div>
                <dt className="sr-only">Address</dt>
                <dd className="wrap-anywhere">{formatAddress(request)}</dd>
              </div>
              <div>
                <dt>Estimated total</dt>
                <dd className="font-bold">
                  {request.first_time_estimate_total !== null && "Then "}
                  {formatRate({ amount: request.estimate_total })}
                </dd>
                {request.first_time_estimate_total !== null && (
                  <dd className="text-sm">
                    First visit {formatRate({ amount: request.first_time_estimate_total })}
                  </dd>
                )}
              </div>
              <div>
                <dt className="sr-only">Submitted</dt>
                <dd>
                  <span className="relative z-1 inline-flex">
                    <SubmissionTime dateTime={request.created_at} />
                  </span>
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>

      <div className="hidden min-h-0 flex-col overflow-hidden rounded-lg border border-line [--table-columns:minmax(0,1fr)_minmax(0,1fr)_8rem_10rem] sm:flex">
        <Table aria-label="Quote requests" scrollable>
          <TableHead>
            <TableRow>
              <TableHeaderCell>Requester</TableHeaderCell>
              <TableHeaderCell>Address</TableHeaderCell>
              <TableHeaderCell>Estimated total</TableHeaderCell>
              <TableHeaderCell>Submitted</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody data-scroll-restoration-id="quote-requests" tabIndex={0}>
            {requests.map((request) => (
              <TableRow key={request.id} interactive>
                <TableCell>
                  <Requester request={request} />
                </TableCell>
                <TableCell>
                  <span className="wrap-anywhere">{formatAddress(request)}</span>
                </TableCell>
                <TableCell>
                  <div>
                    {request.first_time_estimate_total !== null && "Then "}
                    {formatRate({ amount: request.estimate_total })}
                  </div>
                  {request.first_time_estimate_total !== null && (
                    <div className="text-xs text-charcoal">
                      First visit {formatRate({ amount: request.first_time_estimate_total })}
                    </div>
                  )}
                </TableCell>
                <TableCell>
                  <span className="relative z-1 inline-flex">
                    <SubmissionTime dateTime={request.created_at} />
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}

export function QuoteRequestsPage({ result }: { result: QuoteRequests | null }) {
  return (
    <main className="flex min-h-0 flex-1 flex-col gap-3 bg-cream px-5 py-4 text-forest sm:gap-5 sm:px-[clamp(1.25rem,4.45vw,4rem)] sm:py-6">
      <h1 className={text({ variant: "display-l", className: "shrink-0" })}>Quote requests</h1>
      {result === null && (
        <p role="alert" className={text({ variant: "body-l" })}>
          Couldn’t load quote requests. Refresh the page to try again.
        </p>
      )}
      {result?.requests.length === 0 && (
        <p className={text({ variant: "body-l" })}>No quote requests yet.</p>
      )}
      {result && result.requests.length > 0 && (
        <>
          <RequestEntries requests={result.requests} />
          <RequestsPagination page={result.page} size={result.size} total={result.total} />
        </>
      )}
    </main>
  );
}
