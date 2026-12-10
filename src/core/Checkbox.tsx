import type { ComponentPropsWithRef } from "react";

type CheckboxProps = Omit<ComponentPropsWithRef<"input">, "className" | "style" | "type">;

export function Checkbox(props: CheckboxProps) {
  return <input {...props} type="checkbox" className="size-5 shrink-0 accent-forest" />;
}
