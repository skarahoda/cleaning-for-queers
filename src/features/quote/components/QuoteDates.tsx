import { Button, DatePicker, Select } from "#core";
import { getPreferredTimeLabel, PreferredTime } from "#data";
import { X } from "#icons";
import type { QuoteValues } from "./quote";

const timeOptions = Object.values(PreferredTime).map((value) => ({
  value,
  label: getPreferredTimeLabel(value),
}));
const dateLabel = new Intl.DateTimeFormat("en-CA", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function QuoteDates({
  minDate,
  value,
  onChange,
}: {
  minDate: Date;
  value: QuoteValues["dates"];
  onChange: (dates: QuoteValues["dates"]) => void;
}) {
  const byDate = new Map(value.map((entry) => [entry.date, entry]));

  function changeTime(date: string, next: string) {
    const time = timeOptions.find((option) => option.value === next)?.value;
    if (time) onChange(value.map((entry) => (entry.date === date ? { date, time } : entry)));
  }

  return (
    <div className="grid w-full max-w-md gap-3">
      <DatePicker
        minDate={minDate}
        value={[...byDate.keys()]}
        onChange={(dates) =>
          onChange(dates.map((date) => byDate.get(date) ?? { date, time: PreferredTime.flexible }))
        }
      />
      {value.length > 0 && (
        <ul aria-label="Selected dates" className="divide-y divide-line">
          {value.map(({ date, time }) => {
            const label = dateLabel.format(new Date(date));
            return (
              <li key={date} className="flex flex-wrap items-center gap-2 py-2">
                <time dateTime={date} className="grow basis-22 text-sm font-bold text-balance">
                  {label}
                </time>
                <div className="flex grow basis-52 items-center gap-1">
                  <Select
                    size="compact"
                    aria-label={`Preferred time for ${label}`}
                    options={timeOptions}
                    value={time}
                    onChange={(next) => changeTime(date, next)}
                  />
                  <Button
                    variant="ghost"
                    size="compact-icon"
                    aria-label={`Remove ${label}`}
                    onClick={() => onChange(value.filter((entry) => entry.date !== date))}
                  >
                    <X aria-hidden="true" className="size-4" />
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
