import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";

const control =
  "min-h-13 w-full rounded-[10px] border-[1.5px] border-line bg-[#fafbf8] px-3 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-2 focus:outline-forest aria-invalid:border-red-700";
const labelStyle = "text-sm font-bold text-charcoal";
type FieldProps = { label: string; error?: string };

function Field({ label, error, id, children }: FieldProps & { id: string; children: ReactNode }) {
  return (
    <div className="grid min-w-0 gap-2">
      <label htmlFor={id} className={labelStyle}>
        {label}
      </label>
      {children}
      {error && <FieldError id={id + "-error"}>{error}</FieldError>}
    </div>
  );
}

export function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="text-sm font-bold text-red-700">
      {children}
    </p>
  );
}

export function Input({
  label,
  error,
  ...props
}: FieldProps & Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "style">) {
  const id = useId();
  return (
    <Field label={label} error={error} id={id}>
      <input
        {...props}
        id={id}
        className={control}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? id + "-error" : undefined}
      />
    </Field>
  );
}

export function Textarea({
  label,
  error,
  ...props
}: Pick<FieldProps, "label" | "error"> &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className" | "style">) {
  const id = useId();
  return (
    <Field label={label} id={id} error={error}>
      <textarea
        {...props}
        id={id}
        className={control}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? id + "-error" : undefined}
      />
    </Field>
  );
}

export type Choice = { value: string; label: string };

export function Select({
  label,
  options,
  name,
  value,
  onChange,
}: {
  label: string;
  options: Choice[];
  name: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <Field label={label} id={id}>
      <select
        id={id}
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={control}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

export function ChoiceGroup({
  label,
  options,
  name,
  value,
  onChange,
}: {
  label: string;
  options: Choice[];
  name: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className={labelStyle}>{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option.value} className="cursor-pointer">
            <input
              className="peer sr-only"
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            <span className="flex min-h-11 items-center rounded-full border-[1.5px] border-line px-5 py-2.5 text-sm font-extrabold text-forest peer-checked:border-forest peer-checked:bg-forest peer-checked:text-mint peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-forest hover:border-forest">
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Checkbox({
  label,
  error,
  ...props
}: FieldProps & Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "style" | "type">) {
  const id = useId();
  return (
    <div className="grid gap-1">
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-bold text-charcoal">
        <input
          {...props}
          type="checkbox"
          className="size-5 shrink-0 accent-forest"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? id : undefined}
        />
        {label}
      </label>
      {error && <FieldError id={id}>{error}</FieldError>}
    </div>
  );
}
