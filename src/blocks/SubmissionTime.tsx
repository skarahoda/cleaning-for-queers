import { Tooltip } from "#core";

const relativeTime = new Intl.RelativeTimeFormat("en-CA", { numeric: "always" });
const exactTime = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto",
  year: "numeric",
  month: "long",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
  timeZoneName: "short",
});

function formatRelativeTime(timestamp: number, now: number) {
  const minutes = Math.trunc((timestamp - now) / 60_000);
  if (minutes === 0) return "Just now";

  const hours = Math.trunc(minutes / 60);
  const days = Math.trunc(hours / 24);
  if (days !== 0) return relativeTime.format(days, "day");
  if (hours !== 0) return relativeTime.format(hours, "hour");
  return relativeTime.format(minutes, "minute");
}

export function SubmissionTime({ dateTime }: { dateTime: string }) {
  const now = Date.now();
  const timestamp = new Date(dateTime);

  return (
    <Tooltip
      showOnClick
      trigger={
        <button
          type="button"
          className="cursor-pointer text-left underline decoration-dotted underline-offset-4 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <time dateTime={dateTime} suppressHydrationWarning>
            {formatRelativeTime(timestamp.getTime(), now)}
          </time>
        </button>
      }
    >
      {exactTime.format(timestamp)}
    </Tooltip>
  );
}
