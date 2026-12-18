import { Chip, FieldError } from "#core";
import { maxQuotePhotoMegabytes, quotePhotoTypes } from "#data";
import { Spiral } from "#icons";
import { useId, useRef } from "react";
import { useController, type Control } from "react-hook-form";
import type { QuoteValues } from "./quote";

function photoKey(photo: File) {
  return JSON.stringify([photo.name, photo.size, photo.lastModified]);
}

export function QuotePhotos({
  control,
  disabled,
}: {
  control: Control<QuoteValues>;
  disabled: boolean;
}) {
  const { field, fieldState } = useController({ control, name: "photos" });
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();
  const labelId = `${id}-label`;
  const helpId = `${id}-help`;
  const errorId = fieldState.error ? `${id}-error` : undefined;

  return (
    <div className="grid min-w-0 gap-2">
      <label className="relative flex cursor-pointer items-center gap-3 rounded-xl border-[1.5px] border-dashed border-forest bg-cream p-4 focus-within:outline-2 focus-within:outline-offset-2 has-disabled:cursor-default sm:p-5">
        <Spiral aria-hidden="true" className="size-6 shrink-0 text-charcoal sm:size-7" />
        <span className="grid gap-1">
          <strong id={labelId} className="text-sm">
            Add photos (optional)
          </strong>
          <span id={helpId} className="grid gap-2 text-sm text-charcoal">
            <span>
              A few photos help me give you a more accurate quote. Pick any of these that apply to
              your clean.
            </span>
            <span>
              <strong>Bathroom</strong> — Close-ups of the tub or shower tiles and windows, plus
              photos of the sink and floor.
            </span>
            <span>
              <strong>Kitchen</strong> — A close-up of the stove and photos of the sink and floor.
            </span>
            <span>
              Feel free to include photos of anything else you think would help me prepare your
              quote.
            </span>
            <span className="text-xs">JPG or PNG · {maxQuotePhotoMegabytes} MB total</span>
          </span>
        </span>
        <input
          className="sr-only"
          type="file"
          accept={quotePhotoTypes.join(",")}
          multiple
          disabled={disabled}
          aria-labelledby={labelId}
          aria-invalid={Boolean(fieldState.error)}
          aria-describedby={errorId ? `${helpId} ${errorId}` : helpId}
          name={field.name}
          ref={(input) => {
            inputRef.current = input;
            field.ref(input);
          }}
          onBlur={field.onBlur}
          onChange={({ currentTarget }) => {
            const photos = new Map(field.value.map((photo) => [photoKey(photo), photo]));
            for (const photo of currentTarget.files ?? []) {
              const key = photoKey(photo);
              if (!photos.has(key)) photos.set(key, photo);
            }
            currentTarget.value = "";
            if (photos.size > field.value.length) field.onChange([...photos.values()]);
          }}
        />
      </label>
      {fieldState.error && <FieldError id={errorId}>{fieldState.error.message}</FieldError>}
      {!!field.value.length && (
        <ul role="list" aria-label="Selected photos" className="flex flex-wrap gap-2">
          {field.value.map((photo, index) => (
            <li key={photoKey(photo)} className="min-w-0 max-w-full">
              <Chip
                label={photo.name}
                disabled={disabled}
                onRemove={(event) => {
                  const row = event.currentTarget.closest("li");
                  const adjacent = row?.nextElementSibling ?? row?.previousElementSibling;
                  (adjacent?.querySelector("button") ?? inputRef.current)?.focus();
                  field.onChange(field.value.filter((_, itemIndex) => itemIndex !== index));
                }}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
