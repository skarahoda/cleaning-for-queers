import { cva, type VariantProps } from "class-variance-authority";

export const text = cva("", {
  variants: {
    variant: {
      "display-xl":
        "font-display text-[40px] leading-[44px] font-extrabold tracking-[-2px] sm:text-[72px] sm:leading-none",
      "display-l":
        "font-display text-[34px] leading-[38px] font-extrabold tracking-[-1.5px] sm:text-[56px] sm:leading-[1.05]",
      "display-m":
        "font-display text-[28px] leading-[32px] font-bold tracking-[-1px] sm:text-[40px] sm:leading-[1.1]",
      "heading-s":
        "font-display text-[20px] leading-[26px] font-bold tracking-[-0.5px] sm:text-[24px] sm:leading-[1.2]",
      "body-l": "font-sans text-[18px] leading-[1.5] font-normal tracking-normal sm:text-[20px]",
      "body-m": "font-sans text-[16px] leading-[1.55] font-normal tracking-normal",
      "label-caps": "font-sans text-[12px] leading-[1.3] font-bold tracking-[0.14em] uppercase",
    },
  },
  defaultVariants: { variant: "body-m" },
});

export type TextVariant = NonNullable<VariantProps<typeof text>["variant"]>;
