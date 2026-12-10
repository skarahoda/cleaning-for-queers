import { createLink } from "@tanstack/react-router";
import type { ComponentPropsWithRef } from "react";
import { Button } from "./Button";
import type { ButtonVariant } from "./button.styles";

type Props = Omit<ComponentPropsWithRef<"a">, "className" | "style"> & {
  variant?: ButtonVariant;
};

export const ButtonLink = createLink(function ButtonLinkBase({
  variant = "primary",
  "aria-disabled": ariaDisabled,
  tabIndex,
  ...attributes
}: Props) {
  const isDisabled = ariaDisabled === true || ariaDisabled === "true";

  return (
    <Button
      asChild
      variant={variant}
      aria-disabled={isDisabled || undefined}
      tabIndex={isDisabled ? -1 : tabIndex}
    >
      <a {...attributes} />
    </Button>
  );
});
