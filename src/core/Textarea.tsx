import type { ComponentPropsWithRef } from "react";
import { control } from "./form-control.styles";

type TextareaProps = Omit<ComponentPropsWithRef<"textarea">, "className" | "style">;

export function Textarea(props: TextareaProps) {
  return <textarea {...props} className={control} />;
}
