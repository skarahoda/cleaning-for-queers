import { Radio } from "@ariakit/react";

export type ChoiceOption = { value: string; label: string };

export function Choice({
  label,
  name,
  value,
  checked,
  onChange,
}: ChoiceOption & {
  name: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="relative cursor-pointer">
      <Radio
        className="peer sr-only"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
      />
      <span className="flex min-h-11 items-center rounded-full border-[1.5px] border-line px-5 py-2.5 text-sm font-extrabold text-forest peer-checked:border-forest peer-checked:bg-forest peer-checked:text-mint peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-forest hover:border-forest">
        {label}
      </span>
    </label>
  );
}
