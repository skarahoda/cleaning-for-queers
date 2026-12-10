import { Button as AriakitButton } from "@ariakit/react";
import type { ComponentPropsWithoutRef, ReactElement, ReactNode } from "react";
import { button, type ButtonSize, type ButtonVariant } from "./button.styles";

type Props = Omit<ComponentPropsWithoutRef<"button">, "children" | "className" | "style"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  command?: string;
  commandfor?: string;
} & ({ asChild: true; children: ReactElement } | { asChild?: false; children?: ReactNode });

export default function Button({
  variant = "primary",
  size,
  type = "button",
  disabled = false,
  "aria-disabled": ariaDisabled,
  asChild,
  children,
  ...attributes
}: Props) {
  const isDisabled = disabled || ariaDisabled === true || ariaDisabled === "true";

  return (
    <AriakitButton
      {...attributes}
      type={asChild ? undefined : type}
      render={asChild ? children : undefined}
      disabled={isDisabled}
      aria-disabled={isDisabled || undefined}
      className={button({ variant, size })}
    >
      {asChild ? undefined : children}
    </AriakitButton>
  );
}
