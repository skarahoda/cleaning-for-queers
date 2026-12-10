import { Focusable } from "@ariakit/react";
import type { ComponentPropsWithRef } from "react";
import { control } from "./form-control.styles";

type TextareaProps = Omit<ComponentPropsWithRef<"textarea">, "className" | "style">;

export function Textarea(props: TextareaProps) {
  return <Focusable render={<textarea {...props} />} className={control} />;
}
