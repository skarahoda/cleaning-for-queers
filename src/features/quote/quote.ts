import { addOns, services, type Rate } from "../../data/services.constants";

export const defaults = {
  service: "first-time",
  frequency: "once",
  home: "apartment",
  bedrooms: "2",
  bathrooms: "1",
  condition: "lived-in",
  pets: "none",
  addOns: [] as string[],
  equipment: false,
  products: "bring",
  allergies: "",
  access: "",
  dates: [] as string[],
  time: "morning",
  name: "",
  pronouns: "",
  email: "",
  phone: "",
  address: "",
  unit: "",
  notes: "",
  photos: null as FileList | null,
};

export type QuoteValues = typeof defaults;

export const heavyCondition = addOns.find((addOn) => addOn.id === "heavy")!;
export const firstTimeService = services.find((service) => service.id === "first-time")!;

export function getEstimate(values: QuoteValues) {
  const service = services.find((item) => item.id === values.service) ?? firstTimeService;
  const bedrooms = Number(values.bedrooms);
  const bathrooms = Number(values.bathrooms);
  const heavy = values.condition === "heavy";
  const resetTier = bedrooms >= 3 ? 2 : bedrooms === 2 ? 1 : 0;
  let rate: Rate;

  switch (service.id) {
    case "recurring": {
      const tier = bedrooms > 2 || bathrooms > 2 ? 2 : bathrooms === 2 ? 1 : 0;
      rate = service.prices[tier];
      break;
    }
    case "first-time":
      rate = service.prices[resetTier];
      break;
    case "move-in-out": {
      const reset = firstTimeService.prices[resetTier];
      rate = { ...reset, amount: reset.amount + service.prices[0].amount };
      break;
    }
    case "kitchen-bath":
      rate = service.prices[heavy ? 1 : 0];
      break;
    default:
      rate = service.prices[0];
  }

  const availableAddOns = addOns.filter(
    (addOn) =>
      addOn.id !== "heavy" &&
      (service.id !== "move-in-out" || !["oven", "fridge", "windows"].includes(addOn.id)),
  );
  const selectedAddOns = availableAddOns.filter((addOn) => values.addOns.includes(addOn.id));
  const conditionSurcharge = service.id === "organizing" ? 0 : heavyCondition.amount;
  const conditionPriceDifference =
    service.id === "kitchen-bath"
      ? service.prices[1].amount - service.prices[0].amount
      : conditionSurcharge;
  const extras =
    heavy && conditionSurcharge && service.id !== "kitchen-bath"
      ? [...selectedAddOns, heavyCondition]
      : selectedAddOns;
  const base = rate.kind === "hour" ? rate.amount * 3 : rate.amount;
  const total = base + extras.reduce((sum, addOn) => sum + addOn.amount, 0);
  const starting =
    rate.kind === "starting" ||
    rate.kind === "hour" ||
    extras.some((addOn) => addOn.kind === "starting");

  return {
    service,
    rate,
    base,
    extras,
    total,
    starting,
    availableAddOns,
    conditionPriceDifference,
  };
}

export function tomorrowInToronto() {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  const [year, month, day] = today.split("-").map(Number);
  return new Date(year, month - 1, day + 1);
}
