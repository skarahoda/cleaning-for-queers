import type { ValueOf } from "type-fest";

export const ServiceId = {
  firstTime: "first-time",
  recurring: "recurring",
  moveInOut: "move-in-out",
  kitchenBath: "kitchen-bath",
  organizing: "organizing",
} as const;
export type ServiceId = ValueOf<typeof ServiceId>;

export const Frequency = {
  once: "once",
  weekly: "weekly",
  biweekly: "biweekly",
  monthly: "monthly",
  unsure: "unsure",
} as const;
export type Frequency = ValueOf<typeof Frequency>;

export const HomeType = {
  apartment: "apartment",
  house: "house",
  townhouse: "townhouse",
  other: "other",
} as const;
export type HomeType = ValueOf<typeof HomeType>;

export const BedroomCount = { studio: "0", one: "1", two: "2", three: "3", fourPlus: "4" } as const;
export type BedroomCount = ValueOf<typeof BedroomCount>;

export const BathroomCount = { one: "1", two: "2", three: "3", fourPlus: "4" } as const;
export type BathroomCount = ValueOf<typeof BathroomCount>;

export const Condition = { tidy: "tidy", livedIn: "lived-in", heavy: "heavy" } as const;
export type Condition = ValueOf<typeof Condition>;

export const Pets = { none: "none", cat: "cat", dog: "dog", other: "other" } as const;
export type Pets = ValueOf<typeof Pets>;

export const AddOnId = {
  oven: "oven",
  fridge: "fridge",
  windows: "windows",
  laundry: "laundry",
  organizing: "organizing",
} as const;
export type AddOnId = ValueOf<typeof AddOnId>;

export const Products = { bring: "bring", use: "use" } as const;
export type Products = ValueOf<typeof Products>;

export const PreferredTime = {
  morning: "morning",
  afternoon: "afternoon",
  flexible: "flexible",
} as const;
export type PreferredTime = ValueOf<typeof PreferredTime>;
