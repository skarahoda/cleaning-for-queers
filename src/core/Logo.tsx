import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";
import Spiral from "../icons/spiral.svg?react";

const logo = cva("inline-flex w-fit items-center py-4", {
  variants: {
    size: { full: "gap-[14px]", compact: "gap-[10px]" },
    theme: { light: "bg-cream text-forest", dark: "bg-forest text-mint" },
    inset: { standard: "px-4", flush: "px-0" },
  },
  defaultVariants: { size: "full", theme: "light" },
});

const wordmark = cva("font-display font-extrabold leading-[1.2] tracking-[-0.5px]", {
  variants: { size: { full: "text-[24px]", compact: "text-[20px]" } },
});

type Props = Omit<ComponentPropsWithoutRef<"span">, "className" | "style"> & {
  size?: NonNullable<VariantProps<typeof logo>["size"]>;
  theme?: NonNullable<VariantProps<typeof logo>["theme"]>;
  inset?: NonNullable<VariantProps<typeof logo>["inset"]>;
};

export default function Logo({
  size = "full",
  theme = "light",
  inset = "standard",
  ...attributes
}: Props) {
  const markSize = size === "full" ? 44 : 34;

  return (
    <span {...attributes} className={logo({ size, theme, inset })}>
      <Spiral
        width={markSize}
        height={markSize}
        strokeWidth={(520 * 2.5) / markSize}
        aria-hidden="true"
        focusable="false"
        className="block shrink-0"
      />
      <span className="flex shrink-0 flex-col items-start gap-1 whitespace-nowrap">
        <span className={wordmark({ size })}>Cleaning for Queers</span>
        {size === "full" && (
          <span className="font-sans text-[10px] font-bold leading-[1.3] tracking-[1.4px]">
            CLEAN · ORGANIZE · NO JUDGEMENT
          </span>
        )}
      </span>
    </span>
  );
}
