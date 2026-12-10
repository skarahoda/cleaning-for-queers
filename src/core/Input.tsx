import { Focusable } from "@ariakit/react";
import type { ComponentPropsWithRef } from "react";
import { control } from "./form-control.styles";

type InputProps = Omit<ComponentPropsWithRef<"input">, "className" | "style">;

export function Input(props: InputProps) {
  return <Focusable render={<input {...props} />} className={control} />;
}
