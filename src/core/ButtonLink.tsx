import { createLink } from "@tanstack/react-router";
import type { ComponentPropsWithRef } from "react";
import { button, type ButtonVariant } from "./button.styles";

type Props = Omit<ComponentPropsWithRef<"a">, "className" | "style"> & {
  variant?: ButtonVariant;
};

function ButtonAnchor({
  variant = "primary",
  "aria-disabled": ariaDisabled,
  tabIndex,
  ...attributes
}: Props) {
  const isDisabled = ariaDisabled === true || ariaDisabled === "true";

  return (
    <a
      {...attributes}
      aria-disabled={isDisabled || undefined}
      tabIndex={isDisabled ? -1 : tabIndex}
      className={button({ variant })}
    />
  );
}

export default createLink(ButtonAnchor);
