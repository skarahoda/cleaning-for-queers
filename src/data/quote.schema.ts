import { z } from "zod";
import {
  ServiceId,
  Frequency,
  HomeType,
  BedroomCount,
  BathroomCount,
  Condition,
  Pets,
  AddOnId,
  Products,
  PreferredTime,
} from "./quote.options";

const optionalText = z
  .string()
  .trim()
  .max(4000)
  .transform((value) => value || null);

export const quoteSchema = z.strictObject({
  id: z.uuidv7(),
  service: z.enum(ServiceId),
  frequency: z.enum(Frequency),
  home: z.enum(HomeType),
  bedrooms: z.enum(BedroomCount),
  bathrooms: z.enum(BathroomCount),
  condition: z.enum(Condition),
  pets: z.enum(Pets),
  addOns: z.array(z.enum(AddOnId)).max(5),
  products: z.enum(Products),
  allergies: optionalText,
  access: optionalText,
  dates: z.array(z.iso.date()).min(1, "Select at least one date starting tomorrow."),
  time: z.enum(PreferredTime),
  name: z.string().trim().min(1, "Enter your name.").max(4000),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .max(254)
    .pipe(z.email({ pattern: z.regexes.html5Email, error: "Enter a valid email address." })),
  pronouns: optionalText,
  phone: optionalText,
  address: optionalText,
  unit: optionalText,
  notes: optionalText,
});

export type QuoteSubmission = z.input<typeof quoteSchema>;
export type SavedQuoteDetails = z.output<typeof quoteSchema>;
