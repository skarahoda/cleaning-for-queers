import type { ComponentPropsWithoutRef } from "react";
import { button, type ButtonSize, type ButtonVariant } from "./button.styles";

type Props = Omit<ComponentPropsWithoutRef<"button">, "className" | "style"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  command?: string;
  commandfor?: string;
};

export default function Button({
  variant = "primary",
  size,
  type = "button",
  disabled = false,
  "aria-disabled": ariaDisabled,
  ...attributes
}: Props) {
  const isDisabled = disabled || ariaDisabled === true || ariaDisabled === "true";

  return (
    <button
      {...attributes}
      type={type}
      disabled={isDisabled}
      aria-disabled={isDisabled || undefined}
      className={button({ variant, size })}
    />
  );
}
