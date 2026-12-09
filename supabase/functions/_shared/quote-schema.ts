import { z } from "zod";

const optionalText = z
  .string()
  .trim()
  .max(4000)
  .transform((value) => value || null);

const quoteService = z.enum([
  "first-time",
  "recurring",
  "move-in-out",
  "kitchen-bath",
  "organizing",
]);

export type ServiceId = z.infer<typeof quoteService>;

export const quoteSchema = z.strictObject({
  id: z.uuidv4(),
  service: quoteService,
  frequency: z.enum(["once", "weekly", "biweekly", "monthly"]),
  home: z.enum(["apartment", "house", "townhouse", "other"]),
  bedrooms: z.enum(["0", "1", "2", "3", "4"]),
  bathrooms: z.enum(["1", "2", "3", "4"]),
  condition: z.enum(["tidy", "lived-in", "heavy"]),
  pets: z.enum(["none", "cat", "dog", "other"]),
  addOns: z.array(z.enum(["oven", "fridge", "windows", "laundry", "organizing"])).max(5),
  products: z.enum(["bring", "use"]),
  allergies: optionalText,
  access: optionalText,
  dates: z.array(z.iso.date()).min(1),
  time: z.enum(["morning", "afternoon", "flexible"]),
  name: z.string().trim().min(1).max(4000),
  email: z
    .string()
    .trim()
    .max(254)
    .pipe(z.email({ pattern: z.regexes.html5Email })),
  pronouns: optionalText,
  phone: optionalText,
  address: optionalText,
  unit: optionalText,
  notes: optionalText,
});

export type QuoteSubmission = z.input<typeof quoteSchema>;
