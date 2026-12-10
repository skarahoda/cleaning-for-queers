import { Select as SelectTrigger, SelectItem, SelectPopover, SelectProvider } from "@ariakit/react";
import { useId, type AriaAttributes, type Ref } from "react";
import ChevronDown from "../icons/chevron-down.svg?react";
import type { ChoiceOption } from "./Choice";

type SelectProps = {
  id?: string;
  options: readonly ChoiceOption[];
  name?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  ref?: Ref<HTMLButtonElement>;
  placeholder?: string;
  disabled?: boolean;
} & Pick<AriaAttributes, "aria-label" | "aria-labelledby" | "aria-describedby" | "aria-invalid">;

export function Select({
  "aria-labelledby": labelledBy,
  options,
  name,
  value,
  onChange,
  onBlur,
  ref,
  placeholder = "Select",
  disabled,
  ...attributes
}: SelectProps) {
  const valueId = `${useId()}-value`;
  const selected = options.find((option) => option.value === value);

  return (
    <>
      <SelectProvider value={value} setValue={onChange}>
        <SelectTrigger
          {...attributes}
          ref={ref}
          onBlur={onBlur}
          disabled={disabled}
          aria-labelledby={labelledBy ? `${labelledBy} ${valueId}` : undefined}
          className="flex h-13 w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-[10px] border-[1.5px] border-line bg-white px-4 text-left text-base leading-[1.55] text-[#5b6460] focus-visible:border-forest focus-visible:outline-2 focus-visible:outline-forest aria-expanded:border-forest aria-invalid:border-red-700 disabled:cursor-default disabled:opacity-60"
        >
          <span id={valueId} className="truncate">
            {selected?.label ?? placeholder}
          </span>
          <ChevronDown
            aria-hidden="true"
            className="shrink-0 text-forest [&_path]:[stroke-width:1.66667]"
          />
        </SelectTrigger>
        <SelectPopover
          portal
          sameWidth
          gutter={4}
          className="z-50 max-h-[min(16rem,var(--popover-available-height))] overflow-y-auto rounded-[10px] border-[1.5px] border-line bg-white p-1 text-base leading-[1.55] text-charcoal shadow-md"
        >
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className="cursor-pointer rounded-md px-3 py-2 outline-none aria-selected:font-bold aria-selected:text-forest data-active-item:bg-sage"
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectPopover>
      </SelectProvider>
      {name && <input type="hidden" name={name} value={value} disabled={disabled} />}
    </>
  );
}
