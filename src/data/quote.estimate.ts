import { cleaningPrice } from "./cleaning.price";
import { ServiceId, Frequency } from "./quote.options";
import type { QuoteSubmission } from "./quote.schema";
import { addOns, services, type Rate, type Service } from "./services.constants";

const recurringService = services.find((service) => service.id === ServiceId.recurring)!;

export type Estimate = {
  service: Service;
  bedrooms: number;
  bathrooms: number;
  frequency: Frequency | undefined;
  rate: Rate;
  base: number;
  minBase: number | undefined;
  extras: ((typeof addOns)[number] & { quantity: number })[];
  total: number;
  firstVisitTotal: number | undefined;
  firstVisitBase: number | undefined;
  starting: boolean;
  availableAddOns: (typeof addOns)[number][];
};

export function getEstimate(
  values: Pick<
    QuoteSubmission,
    "service" | "bedrooms" | "bathrooms" | "frequency" | "condition" | "addOns"
  >,
) {
  const service = services.find((item) => item.id === values.service) ?? recurringService;
  const bedrooms = Number(values.bedrooms);
  const bathrooms = Number(values.bathrooms);
  const frequency = service.id === ServiceId.moveInOut ? undefined : values.frequency;
  const rate: Rate =
    service.id === ServiceId.organizing
      ? {
          amount: service.prices[0].amount * 3,
          kind: "hour",
        }
      : {
          amount: cleaningPrice(
            service.id,
            values.condition,
            bedrooms,
            bathrooms,
            values.frequency,
          ),
          kind:
            frequency === Frequency.unsure ||
            bathrooms >= 4 ||
            (bedrooms >= 4 && service.id !== ServiceId.kitchenBath)
              ? "starting"
              : undefined,
        };

  const availableAddOns = addOns.filter(
    (addOn) =>
      service.id !== ServiceId.moveInOut || !["oven", "fridge", "windows"].includes(addOn.id),
  );
  const extras = availableAddOns.flatMap((addOn) => {
    const quantity = values.addOns?.[addOn.id] ?? 0;
    return quantity ? [{ ...addOn, quantity }] : [];
  });
  const base = rate.amount;
  const extrasTotal = extras.reduce((sum, addOn) => sum + addOn.amount * addOn.quantity, 0);
  const total = base + extrasTotal;
  const minBase =
    values.frequency === Frequency.once &&
    (service.id === ServiceId.recurring || service.id === ServiceId.kitchenBath)
      ? cleaningPrice(service.id, values.condition, bedrooms, bathrooms, Frequency.unsure)
      : undefined;
  const firstVisitBase =
    values.frequency !== Frequency.once &&
    (service.id === ServiceId.recurring || service.id === ServiceId.kitchenBath)
      ? cleaningPrice(service.id, values.condition, bedrooms, bathrooms, Frequency.once)
      : undefined;
  const firstVisitTotal = firstVisitBase === undefined ? undefined : firstVisitBase + extrasTotal;
  const starting =
    rate.kind === "starting" ||
    rate.kind === "hour" ||
    extras.some((addOn) => addOn.kind === "starting");

  return {
    service,
    bedrooms,
    bathrooms,
    frequency,
    rate,
    base,
    extras,
    total,
    minBase,
    firstVisitBase,
    firstVisitTotal,
    starting,
    availableAddOns,
  } satisfies Estimate;
}
