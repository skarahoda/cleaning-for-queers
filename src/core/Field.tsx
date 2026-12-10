import { useId, type ReactElement, type ReactNode } from "react";
import {
  Controller,
  type ControllerProps,
  type ControllerRenderProps,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

type FieldControl = {
  id: string;
  labelId: string;
  errorId?: string;
};

const labelStyle = "text-sm font-bold text-charcoal";

type FieldAttributes = {
  id: string;
  "aria-labelledby": string;
  "aria-invalid": boolean;
  "aria-describedby"?: string;
};

type FieldLayoutProps = {
  label: string;
  error?: string;
  layout?: "stacked" | "inline" | "group";
  children: ReactNode;
};

type FieldProps<Values extends FieldValues, Name extends FieldPath<Values>> = Omit<
  ControllerProps<Values, Name>,
  "render"
> &
  Pick<FieldLayoutProps, "label" | "layout"> & {
    render: (props: {
      field: ControllerRenderProps<Values, Name> & FieldAttributes;
    }) => ReactElement;
  };

export function Field<Values extends FieldValues, Name extends FieldPath<Values>>({
  label,
  layout = "stacked",
  render,
  ...controllerProps
}: FieldProps<Values, Name>) {
  const id = useId();
  const labelId = `${id}-label`;

  return (
    <Controller
      {...controllerProps}
      render={({ field, fieldState }) => {
        const error = fieldState.error?.message;
        const errorId = error ? `${id}-error` : undefined;

        return (
          <FieldLayout
            id={id}
            labelId={labelId}
            errorId={errorId}
            label={label}
            error={error}
            layout={layout}
          >
            {render({
              field: {
                ...field,
                id,
                "aria-labelledby": labelId,
                "aria-invalid": Boolean(fieldState.error),
                "aria-describedby": errorId,
              },
            })}
          </FieldLayout>
        );
      }}
    />
  );
}

function FieldLayout({
  id,
  labelId,
  errorId,
  label,
  error,
  layout,
  children,
}: FieldControl & FieldLayoutProps & Required<Pick<FieldLayoutProps, "layout">>) {
  const errorMessage = error && <FieldError id={errorId}>{error}</FieldError>;

  switch (layout) {
    case "group":
      return (
        <div
          role="group"
          aria-labelledby={labelId}
          aria-describedby={errorId}
          className="flex min-w-0 flex-col gap-2"
        >
          <span id={labelId} className={labelStyle}>
            {label}
          </span>
          <div className="flex flex-wrap gap-2">{children}</div>
          {errorMessage}
        </div>
      );
    case "inline":
      return (
        <div className="grid gap-1">
          <label
            id={labelId}
            htmlFor={id}
            className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-bold text-charcoal"
          >
            {children}
            {label}
          </label>
          {errorMessage}
        </div>
      );
    case "stacked":
      return (
        <div className="grid min-w-0 gap-2">
          <label id={labelId} htmlFor={id} className={labelStyle}>
            {label}
          </label>
          {children}
          {errorMessage}
        </div>
      );
  }
}

export function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="text-sm font-bold text-red-700">
      {children}
    </p>
  );
}
