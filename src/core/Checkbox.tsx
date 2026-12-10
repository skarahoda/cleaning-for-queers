import { Checkbox as AriakitCheckbox } from "@ariakit/react";
import type { ComponentPropsWithRef } from "react";

type CheckboxProps = Omit<ComponentPropsWithRef<"input">, "className" | "style" | "type">;

export function Checkbox(props: CheckboxProps) {
  return <AriakitCheckbox {...props} className="size-5 shrink-0 accent-forest" />;
}
