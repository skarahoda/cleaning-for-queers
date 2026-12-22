import { ServiceId, Condition, type Frequency } from "./quote.options";
import type { QuoteSubmission } from "./quote.schema";
import { addOns, services, type Rate, type Service } from "./services.constants";

const heavyCondition = addOns.find((addOn) => addOn.id === "heavy")!;
const firstTimeService = services.find((service) => service.id === ServiceId.firstTime)!;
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
    case ServiceId.recurring:
      return getRecurringRate(service, bedrooms, bathrooms);
    case ServiceId.firstTime:
      return getFirstTimeRate(service, bedrooms);
    case ServiceId.moveInOut:
      return getMoveInOutRate(service, bedrooms);
    case ServiceId.kitchenBath:
      return service.prices[heavy ? 1 : 0];
    case ServiceId.organizing:
      return service.prices[0];
  }
}

export type Estimate = {
  service: Service;
  bedrooms: number;
  bathrooms: number;
  frequency: Frequency | undefined;
  rate: Rate;
  base: number;
  extras: ((typeof addOns)[number] & { quantity: number })[];
  total: number;
  starting: boolean;
  availableAddOns: typeof selectableAddOns;
  conditionPriceDifference: number;
};

export function getEstimate(
  values: Pick<
    QuoteSubmission,
    "service" | "bedrooms" | "bathrooms" | "frequency" | "condition" | "addOns"
  >,
) {
  const service = services.find((item) => item.id === values.service) ?? firstTimeService;
  const bedrooms = Number(values.bedrooms);
  const bathrooms = Number(values.bathrooms);
  const heavy = values.condition === Condition.heavy;
  const rate = getServiceRate(service, bedrooms, bathrooms, heavy);

  const availableAddOns = selectableAddOns.filter(
    (addOn) =>
      service.id !== ServiceId.moveInOut || !["oven", "fridge", "windows"].includes(addOn.id),
  );
  const selectedAddOns = availableAddOns.flatMap((addOn) => {
    const quantity = values.addOns?.[addOn.id] ?? 0;
    return quantity ? [{ ...addOn, quantity }] : [];
  });
  const conditionSurcharge = service.id === ServiceId.organizing ? 0 : heavyCondition.amount;
  const conditionPriceDifference =
    service.id === ServiceId.kitchenBath
      ? service.prices[1].amount - service.prices[0].amount
      : conditionSurcharge;
  const extras =
    heavy && conditionSurcharge && service.id !== ServiceId.kitchenBath
      ? [...selectedAddOns, { ...heavyCondition, quantity: 1 }]
      : selectedAddOns;
  const base = rate.kind === "hour" ? rate.amount * 3 : rate.amount;
  const total = base + extras.reduce((sum, addOn) => sum + addOn.amount * addOn.quantity, 0);
  const starting =
    rate.kind === "starting" ||
    rate.kind === "hour" ||
    extras.some((addOn) => addOn.kind === "starting");

  return {
    service,
    bedrooms,
    bathrooms,
    frequency: service.id === ServiceId.moveInOut ? undefined : values.frequency,
    rate,
    base,
    extras,
    total,
    starting,
    availableAddOns,
    conditionPriceDifference,
  } satisfies Estimate;
}
