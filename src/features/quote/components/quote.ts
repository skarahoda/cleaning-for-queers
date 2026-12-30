import {
  ServiceId,
  Frequency,
  HomeType,
  BedroomCount,
  BathroomCount,
  Condition,
  Pets,
  Products,
  type QuoteSubmission,
} from "#data";

export type QuoteValues = Omit<QuoteSubmission, "id"> & {
  photos: File[];
};

export const defaults: QuoteValues = {
  service: ServiceId.recurring,
  frequency: Frequency.once,
  home: HomeType.apartment,
  bedrooms: BedroomCount.studio,
  bathrooms: BathroomCount.one,
  condition: Condition.tidy,
  pets: Pets.none,
  addOns: { oven: 0, fridge: 0, windows: 0, laundry: 0, organizing: 0 },
  equipment: false,
  products: Products.bring,
  product_notes: "",
  allergies: "",
  access: "",
  dates: [],
  name: "",
  pronouns: "",
  email: "",
  phone: "",
  address: "",
  unit: "",
  notes: "",
  photos: [],
};
