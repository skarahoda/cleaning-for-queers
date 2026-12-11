import { cva, type VariantProps } from "class-variance-authority";

export const button = cva(
  "inline-flex items-center justify-center whitespace-nowrap font-sans text-[15px] font-extrabold leading-[1.2] tracking-[4px] uppercase transition-[background-color,box-shadow] duration-150 ease-out not-disabled:not-aria-disabled:cursor-pointer focus-visible:outline-2 disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 not-[button]:aria-disabled:pointer-events-none motion-reduce:transition-none",
  {
    variants: {
      size: {
        default: "rounded-xl px-7 py-4 focus-visible:outline-offset-4",
        icon: "size-12 rounded-xl focus-visible:outline-offset-4",
        "compact-icon": "size-9 shrink-0 rounded-full",
      },
      variant: {
        primary:
          "focus-visible:outline-forest bg-forest text-mint not-disabled:not-aria-disabled:hover:bg-forest-deep",
        accent:
          "focus-visible:outline-mint bg-mint text-forest not-disabled:not-aria-disabled:hover:bg-white",
        outline:
          "focus-visible:outline-forest border-[1.5px] border-forest bg-transparent text-forest not-disabled:not-aria-disabled:hover:bg-sage",
        "outline-on-dark":
          "focus-visible:outline-mint border-[1.5px] border-mint bg-forest text-mint not-disabled:not-aria-disabled:hover:bg-forest-deep",
        ghost:
          "bg-transparent text-forest focus-visible:outline-forest not-disabled:not-aria-disabled:hover:bg-line",
      },
    },
    compoundVariants: [
      {
        variant: ["primary", "accent", "outline", "outline-on-dark"],
        class:
          "not-disabled:not-aria-disabled:hover:shadow-md not-disabled:not-aria-disabled:hover:shadow-forest-deep/18",
      },
    ],
    defaultVariants: { size: "default", variant: "primary" },
  },
);

export type ButtonVariant = NonNullable<VariantProps<typeof button>["variant"]>;
export type ButtonSize = NonNullable<VariantProps<typeof button>["size"]>;
