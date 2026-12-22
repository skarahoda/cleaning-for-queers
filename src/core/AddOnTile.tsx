import { Button as AriakitButton } from "@ariakit/react";
import { useRef } from "react";
import { Check, Minus, Plus, Trash } from "#icons";

type Props = { name: string; price?: string; max?: number } & (
  | {
      disabled: true;
      quantity?: number;
      onChange?: never;
    }
  | {
      disabled?: false;
      quantity: number;
      onChange: (quantity: number) => void;
    }
);

const tile =
  "relative grid min-h-32 sm:min-h-37 content-start justify-items-start gap-2 rounded-2xl border-[1.5px] p-3 text-left text-forest";
const button =
  "grid size-8 place-items-center rounded-full enabled:cursor-pointer enabled:hover:bg-forest enabled:hover:text-mint disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2";

export function AddOnTile({ name, price, disabled, quantity = 0, max, onChange }: Props) {
  const plus = useRef<HTMLButtonElement>(null);
  const selected = quantity > 0;
  const label = (
    <>
      <span className="text-sm font-extrabold">{name}</span>
      <span className="text-xs text-charcoal">{price ?? "Included"}</span>
    </>
  );
  if (disabled || max === 1) {
    const Icon = selected ? Check : Plus;
    return (
      <AriakitButton
        type="button"
        disabled={disabled}
        aria-pressed={disabled && !selected ? undefined : selected}
        className={
          tile +
          " enabled:cursor-pointer border-line bg-white aria-pressed:border-forest aria-pressed:bg-sage disabled:aria-pressed:opacity-70 enabled:hover:border-forest focus-visible:outline-2 focus-visible:outline-offset-2"
        }
        onClick={() => onChange?.(selected ? 0 : 1)}
      >
        <span
          className={
            selected
              ? "my-1 grid size-8 place-items-center rounded-full bg-forest text-mint"
              : "my-1 grid size-8 place-items-center rounded-full bg-sage"
          }
        >
          <Icon aria-hidden="true" focusable="false" className="size-4" />
        </span>
        {label}
      </AriakitButton>
    );
  }

  const Decrease = quantity === 1 ? Trash : Minus;
  return (
    <div
      role="group"
      aria-label={name}
      className={
        tile + (selected ? " border-forest bg-sage" : " border-line bg-white hover:border-forest")
      }
    >
      <div
        className={
          selected
            ? "my-1 gap-1 flex min-w-8 items-center justify-center rounded-full bg-white shadow-sm [@media(hover:hover)]:[&:not(:hover):not(:has(:focus-visible))_button]:w-0 [@media(hover:hover)]:[&:not(:hover):not(:has(:focus-visible))_button]:opacity-0"
            : "my-1 gap-1 rounded-full bg-sage"
        }
      >
        {selected && (
          <>
            <button
              type="button"
              className={button}
              aria-label={(quantity === 1 ? "Remove " : "Decrease ") + name}
              onClick={() => {
                if (quantity === 1) plus.current?.focus();
                onChange(quantity - 1);
              }}
            >
              <Decrease aria-hidden="true" className="size-4" />
            </button>
            <span aria-live="polite" className="min-w-4 text-center text-xs font-bold tabular-nums">
              {quantity}
            </span>
          </>
        )}
        <button
          ref={plus}
          type="button"
          className={button + (selected ? "" : " after:absolute after:inset-0")}
          aria-label={selected ? "Increase " + name : "Add " + name + ", " + price}
          disabled={max !== undefined && quantity >= max}
          onClick={() => onChange(quantity + 1)}
        >
          <Plus aria-hidden="true" className="size-4" />
        </button>
      </div>
      {label}
    </div>
  );
}
