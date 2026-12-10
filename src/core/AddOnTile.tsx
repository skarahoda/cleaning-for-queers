import { Button as AriakitButton } from "@ariakit/react";
import CheckIcon from "../icons/check.svg?react";
import PlusIcon from "../icons/plus.svg?react";

type Props = { name: string; price: string } & (
  | { disabled: true; selected?: never; onClick?: never }
  | { disabled?: false; selected: boolean; onClick: () => void }
);

export function AddOnTile({ name, price, disabled, selected = false, onClick }: Props) {
  const Icon = selected ? CheckIcon : PlusIcon;
  return (
    <AriakitButton
      type="button"
      disabled={disabled}
      aria-pressed={disabled ? undefined : selected}
      className="grid min-h-32 enabled:cursor-pointer sm:min-h-37 content-start justify-items-start gap-2 rounded-2xl border-[1.5px] border-line bg-white p-3 text-left text-forest aria-pressed:border-forest aria-pressed:bg-sage enabled:hover:border-forest focus-visible:outline-2 focus-visible:outline-offset-2"
      onClick={onClick}
    >
      <span
        aria-hidden="true"
        className={
          selected
            ? "grid size-10 place-items-center rounded-full bg-forest text-mint"
            : "grid size-10 place-items-center rounded-full bg-sage"
        }
      >
        <Icon aria-hidden="true" focusable="false" className="size-5" />
      </span>
      <span className="text-sm font-extrabold">{name}</span>
      <span className="text-xs text-charcoal">{price}</span>
    </AriakitButton>
  );
}
