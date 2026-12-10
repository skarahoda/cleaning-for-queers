import { Button as AriakitButton } from "@ariakit/react";
import { useState } from "react";

const fullDate = new Intl.DateTimeFormat("en-CA", { dateStyle: "full" });
const monthLabel = new Intl.DateTimeFormat("en-CA", { month: "long", year: "numeric" });
const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function dateKey(date: Date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

export function DatePicker({
  minDate,
  value,
  onChange,
}: {
  minDate: Date;
  value: string[];
  onChange: (value: string[]) => void;
}) {
  const [activeMonth, changeMonth] = useState<Date>();
  const month = activeMonth ?? new Date(minDate.getFullYear(), minDate.getMonth(), 1);
  const year = month.getFullYear();
  const index = month.getMonth();
  const days = new Date(year, index + 1, 0).getDate();
  const firstDay = new Date(year, index, 1).getDay();
  const pastMonth = dateKey(month).slice(0, 7) <= dateKey(minDate).slice(0, 7);
  const minimum = dateKey(minDate);
  const moveMonth = (delta: number) => changeMonth(new Date(year, index + delta, 1));
  const navigation =
    "grid size-9 cursor-pointer place-items-center rounded-full hover:bg-sage disabled:cursor-default disabled:opacity-35";

  return (
    <div
      role="group"
      aria-label="Preferred dates"
      className="rounded-xl border border-line bg-[#fafbf8] p-2.5 sm:p-3"
    >
      <div className="mb-1 flex items-center justify-between">
        <AriakitButton
          type="button"
          aria-label="Previous month"
          disabled={pastMonth}
          onClick={() => moveMonth(-1)}
          className={navigation}
        >
          ‹
        </AriakitButton>
        <p aria-live="polite" className="font-display text-lg font-bold">
          {monthLabel.format(month)}
        </p>
        <AriakitButton
          type="button"
          aria-label="Next month"
          onClick={() => moveMonth(1)}
          className={navigation}
        >
          ›
        </AriakitButton>
      </div>
      <div className="grid grid-cols-7 justify-items-center gap-y-1 text-sm">
        {weekdays.map((day) => (
          <abbr key={day} title={day} className="text-xs no-underline">
            {day[0]}
          </abbr>
        ))}
        {Array.from({ length: firstDay }, (_, offset) => (
          <span key={offset} aria-hidden="true" />
        ))}
        {Array.from({ length: days }, (_, offset) => {
          const day = offset + 1;
          const date = new Date(year, index, day);
          const key = dateKey(date);
          const selected = value.includes(key);
          return (
            <AriakitButton
              key={key}
              type="button"
              aria-label={fullDate.format(date)}
              aria-pressed={selected}
              disabled={key < minimum}
              className="grid aspect-square w-full max-w-11 cursor-pointer place-items-center rounded-full enabled:hover:bg-sage disabled:cursor-default disabled:opacity-35 aria-pressed:bg-forest aria-pressed:text-mint aria-pressed:enabled:hover:bg-forest-deep focus-visible:outline-2 focus-visible:outline-offset-1"
              onClick={() =>
                onChange(selected ? value.filter((item) => item !== key) : [...value, key].sort())
              }
            >
              {day}
            </AriakitButton>
          );
        })}
      </div>
    </div>
  );
}
