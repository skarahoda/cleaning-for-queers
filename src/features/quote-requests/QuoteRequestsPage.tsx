import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "#core";
import type { QuoteRequests } from "#data";
import { text } from "#theme";
import { RequestsPagination } from "./components/RequestsPagination";
import { SubmissionTime } from "./components/SubmissionTime";

type QuoteRequest = QuoteRequests["requests"][number];

function Requester({ name, email }: Pick<QuoteRequest, "name" | "email">) {
  return (
    <div className="wrap-anywhere">
      <p className="font-bold">{name}</p>
      <p>{email}</p>
    </div>
  );
}

function formatAddress({ address, unit }: Pick<QuoteRequest, "address" | "unit">) {
  return [address, unit && `Unit ${unit}`].filter(Boolean).join(", ") || "No address provided";
}

function RequestEntries({ requests }: Pick<QuoteRequests, "requests">) {
  return (
    <>
      <ul role="list" className="grid gap-3 sm:hidden">
        {requests.map((request) => (
          <li key={request.id} className="grid gap-3 rounded-lg border border-line p-4">
            <Requester name={request.name} email={request.email} />
            <dl className="grid gap-2">
              <div>
                <dt className="sr-only">Address</dt>
                <dd className="wrap-anywhere">{formatAddress(request)}</dd>
              </div>
              <div>
                <dt className="sr-only">Submitted</dt>
                <dd>
                  <SubmissionTime dateTime={request.created_at} />
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>

      <div className="hidden sm:block">
        <Table aria-label="Quote requests" fixedLayout>
          <colgroup>
            <col />
            <col className="w-[clamp(12rem,32vw,20rem)]" />
            <col className="w-40" />
          </colgroup>
          <TableHead sticky>
            <TableRow>
              <TableHeaderCell>Requester</TableHeaderCell>
              <TableHeaderCell>Address</TableHeaderCell>
              <TableHeaderCell>Submitted</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {requests.map((request) => (
              <TableRow key={request.id}>
                <TableCell>
                  <Requester name={request.name} email={request.email} />
                </TableCell>
                <TableCell>
                  <span className="wrap-anywhere">{formatAddress(request)}</span>
                </TableCell>
                <TableCell>
                  <SubmissionTime dateTime={request.created_at} />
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
          <div
            data-scroll-restoration-id="quote-requests"
            role="region"
            aria-label="Quote request results"
            tabIndex={0}
            className="min-h-0 flex-1 overflow-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-forest sm:rounded-lg sm:border sm:border-line"
          >
            <RequestEntries requests={result.requests} />
          </div>
          <RequestsPagination page={result.page} size={result.size} total={result.total} />
        </>
      )}
    </main>
  );
}
