import { X } from "#icons";
import type { MouseEventHandler } from "react";
import { Button } from "./Button";

export function Chip({
  label,
  onRemove,
  disabled,
}: {
  label: string;
  onRemove: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
}) {
  return (
    <span className="inline-flex max-w-full items-center gap-1 rounded-full bg-sage pl-3 text-sm font-bold text-forest">
      <span className="min-w-0 truncate" title={label}>
        {label}
      </span>
      <Button
        variant="ghost"
        size="compact-icon"
        aria-label={`Remove ${label}`}
        disabled={disabled}
        onClick={onRemove}
      >
        <X aria-hidden="true" className="size-4" />
      </Button>
    </span>
  );
}
