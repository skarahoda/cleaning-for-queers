import { cva, type VariantProps } from "class-variance-authority";

export const button = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl font-sans text-[15px] font-extrabold leading-[1.2] tracking-[4px] uppercase transition-[background-color,box-shadow] duration-150 ease-out not-disabled:not-aria-disabled:cursor-pointer not-disabled:not-aria-disabled:hover:shadow-md not-disabled:not-aria-disabled:hover:shadow-forest-deep/18 focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 not-[button]:aria-disabled:pointer-events-none motion-reduce:transition-none",
  {
    variants: {
      size: { default: "px-7 py-4", icon: "size-12" },
      variant: {
        primary:
          "focus-visible:outline-forest bg-forest text-mint not-disabled:not-aria-disabled:hover:bg-forest-deep",
        accent:
          "focus-visible:outline-mint bg-mint text-forest not-disabled:not-aria-disabled:hover:bg-white",
        outline:
          "focus-visible:outline-forest border-[1.5px] border-forest bg-transparent text-forest not-disabled:not-aria-disabled:hover:bg-sage",
        "outline-on-dark":
          "focus-visible:outline-mint border-[1.5px] border-mint bg-forest text-mint not-disabled:not-aria-disabled:hover:bg-forest-deep",
      },
    },
    defaultVariants: { size: "default", variant: "primary" },
  },
);

export type ButtonVariant = NonNullable<VariantProps<typeof button>["variant"]>;
export type ButtonSize = NonNullable<VariantProps<typeof button>["size"]>;
