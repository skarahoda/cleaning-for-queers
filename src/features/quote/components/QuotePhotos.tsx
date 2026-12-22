import { Chip, FieldError } from "#core";
import { maxQuotePhotoMegabytes, quotePhotoTypes } from "#data";
import { Spiral } from "#icons";
import { useEffect, useEffectEvent, useId, useRef, useState } from "react";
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

  const [dragging, setDragging] = useState(false);

  function addPhotos(files: FileList) {
    if (disabled || !files.length) return;
    const photos = new Map(field.value.map((photo) => [photoKey(photo), photo]));
    for (const photo of files) {
      const key = photoKey(photo);
      if (!photos.has(key)) photos.set(key, photo);
    }
    if (photos.size > field.value.length) field.onChange([...photos.values()]);
  }

  const addDroppedPhotos = useEffectEvent(addPhotos);

  useEffect(() => {
    const controller = new AbortController();
    const options = { capture: true, signal: controller.signal };

    // Accept the drag even before the overlay becomes the browser's drop target.
    const acceptFiles = (event: DragEvent) => {
      const data = event.dataTransfer;
      if (!data) return;
      if (
        !data.types.includes("Files") &&
        !Array.from(data.items).some((item) => item.kind === "file")
      )
        return;
      event.preventDefault();
      data.dropEffect = disabled ? "none" : "copy";
      setDragging(true);
    };

    window.addEventListener("dragenter", acceptFiles, options);
    window.addEventListener("dragover", acceptFiles, options);
    window.addEventListener(
      "drop",
      (event) => {
        const data = event.dataTransfer;
        if (!data || (!data.files.length && !data.types.includes("Files"))) return;
        event.preventDefault();
        setDragging(false);
        addDroppedPhotos(data.files);
      },
      options,
    );
    return () => controller.abort();
  }, [disabled]);

  return (
    <div className="grid min-w-0 gap-2">
      {dragging && (
        <div
          aria-hidden="true"
          onDragLeave={() => setDragging(false)}
          onPointerMove={() => setDragging(false)}
          className="fixed inset-0 z-50 grid place-items-center bg-mint/85 text-2xl font-bold text-forest backdrop-blur-sm sm:text-4xl data-disabled:opacity-0"
          data-disabled={disabled || undefined}
        >
          Drop photos here
        </div>
      )}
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
            if (currentTarget.files) addPhotos(currentTarget.files);
            currentTarget.value = "";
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
