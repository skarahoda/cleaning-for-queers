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
  service: ServiceId.firstTime,
  frequency: Frequency.once,
  home: HomeType.apartment,
  bedrooms: BedroomCount.two,
  bathrooms: BathroomCount.one,
  condition: Condition.livedIn,
  pets: Pets.none,
  addOns: { oven: 0, fridge: 0, windows: 0, laundry: 0, organizing: 0 },
  equipment: false,
  products: Products.bring,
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
