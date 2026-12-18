import { addOns } from "./services.constants";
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
  addOns: z
    .record(z.enum(AddOnId), z.int32().nonnegative())
    .refine(
      (quantities) =>
        addOns.every(
          (item) => item.id === "heavy" || item.max === null || quantities[item.id] <= item.max,
        ),
      "An add-on exceeds its maximum quantity.",
    ),
  equipment: z.boolean(),
  products: z.enum(Products),
  allergies: optionalText,
  access: optionalText,
  dates: z
    .array(z.strictObject({ date: z.iso.date(), time: z.enum(PreferredTime) }))
    .min(1, "Select at least one date starting tomorrow.")
    .refine(
      (dates) => new Set(dates.map(({ date }) => date)).size === dates.length,
      "Select each date only once.",
    ),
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

export const maxQuotePhotoMegabytes = 10;
export const quotePhotoTypes = ["image/jpeg", "image/png"];

export function quotePhotoFilename(photo: File, index: number) {
  return `photo-${index + 1}.${photo.type === "image/jpeg" ? "jpg" : "png"}`;
}

const jpegSignature = [0xff, 0xd8, 0xff];
const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

export const quotePhotosSchema = z
  .array(z.file())
  .refine((photos) => photos.every((photo) => quotePhotoTypes.includes(photo.type)), {
    message: "Choose JPG or PNG photos.",
    abort: true,
  })
  .refine(
    (photos) =>
      photos.reduce((total, photo) => total + photo.size, 0) <= maxQuotePhotoMegabytes * 1_000_000,
    { message: `Choose photos that total ${maxQuotePhotoMegabytes} MB or less.`, abort: true },
  )
  .refine(async (photos) => {
    const matches = await Promise.all(
      photos.map(async (photo) => {
        const signature = photo.type === "image/jpeg" ? jpegSignature : pngSignature;
        const bytes = new Uint8Array(await photo.slice(0, signature.length).arrayBuffer());
        return signature.every((byte, index) => bytes[index] === byte);
      }),
    );
    return matches.every(Boolean);
  }, "Choose valid JPG or PNG photos.");
