import type { ComponentPropsWithRef } from "react";
import { control } from "./form-control.styles";

type InputProps = Omit<ComponentPropsWithRef<"input">, "className" | "style">;

export function Input(props: InputProps) {
  return <input {...props} className={control} />;
}
