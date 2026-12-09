import type { QuoteSubmission } from "../../data/quote.functions";
import { addOns, services, type Rate, type Service } from "../../data/services.constants";

export type QuoteValues = Omit<QuoteSubmission, "id"> & {
  equipment: boolean;
  photos: FileList | null;
};

export const defaults: QuoteValues = {
  service: "first-time",
  frequency: "once",
  home: "apartment",
  bedrooms: "2",
  bathrooms: "1",
  condition: "lived-in",
  pets: "none",
  addOns: [],
  equipment: false,
  products: "bring",
  allergies: "",
  access: "",
  dates: [],
  time: "morning",
  name: "",
  pronouns: "",
  email: "",
  phone: "",
  address: "",
  unit: "",
  notes: "",
  photos: null,
};

export const heavyCondition = addOns.find((addOn) => addOn.id === "heavy")!;
export const firstTimeService = services.find((service) => service.id === "first-time")!;
const selectableAddOns = addOns.filter((addOn) => addOn.id !== "heavy");

function getFirstTimeRate(service: Service, bedrooms: number): Rate {
  if (bedrooms >= 3) return service.prices[2];
  return service.prices[bedrooms === 2 ? 1 : 0];
}

function getRecurringRate(service: Service, bedrooms: number, bathrooms: number): Rate {
  if (bedrooms > 2 || bathrooms > 2) return service.prices[2];
  return service.prices[bathrooms === 2 ? 1 : 0];
}

function getMoveInOutRate(service: Service, bedrooms: number): Rate {
  const reset = getFirstTimeRate(firstTimeService, bedrooms);
  return { ...reset, amount: reset.amount + service.prices[0].amount };
}

function getServiceRate(
  service: Service,
  bedrooms: number,
  bathrooms: number,
  heavy: boolean,
): Rate {
  switch (service.id) {
    case "recurring":
      return getRecurringRate(service, bedrooms, bathrooms);
    case "first-time":
      return getFirstTimeRate(service, bedrooms);
    case "move-in-out":
      return getMoveInOutRate(service, bedrooms);
    case "kitchen-bath":
      return service.prices[heavy ? 1 : 0];
    case "organizing":
      return service.prices[0];
  }
}

export function getEstimate(values: QuoteValues) {
  const service = services.find((item) => item.id === values.service) ?? firstTimeService;
  const bedrooms = Number(values.bedrooms);
  const bathrooms = Number(values.bathrooms);
  const heavy = values.condition === "heavy";
  const rate = getServiceRate(service, bedrooms, bathrooms, heavy);

  const availableAddOns = selectableAddOns.filter(
    (addOn) => service.id !== "move-in-out" || !["oven", "fridge", "windows"].includes(addOn.id),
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
