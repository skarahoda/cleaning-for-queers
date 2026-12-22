import { Condition, Frequency, ServiceId } from "./quote.options";

const servicePercent = {
  [ServiceId.recurring]: 100,
  [ServiceId.firstTime]: 140,
  [ServiceId.moveInOut]: 140,
  [ServiceId.kitchenBath]: 200,
};
const conditionPercent = {
  [Condition.tidy]: 100,
  [Condition.livedIn]: 110,
  [Condition.heavy]: 135,
};

const frequencyPercent = {
  [Frequency.once]: 140,
  [Frequency.monthly]: 100,
  [Frequency.biweekly]: 90,
  [Frequency.weekly]: 85,
};
const lowestPercent = Math.min(...Object.values(frequencyPercent));

export const minimumPrice = 160;
export const moveFee = 50;

// Quote calculator B22–B26. The form assumes one medium kitchen and full bathrooms.
export function cleaningPrice(
  service: keyof typeof servicePercent,
  condition: Condition,
  bedrooms: number,
  bathrooms: number,
  frequency: Frequency,
) {
  const kitchenHours = 0.75;
  const bathroomHours = bathrooms * 0.5;
  const otherHours = service === ServiceId.kitchenBath ? 0 : 0.5 + bedrooms * 0.25;
  const hours = kitchenHours + bathroomHours + otherHours;
  const moving = service === ServiceId.moveInOut;
  // Move cleans have no frequency selector and use the reset rate plus a fixed fee.
  const selectedPercent =
    frequency === Frequency.unsure ? lowestPercent : frequencyPercent[frequency];
  const percent = moving ? 100 : selectedPercent;
  // Divide once so half-$5 ties round up reliably.
  const cost =
    (hours * 75 * servicePercent[service] * conditionPercent[condition] * percent) / 1_000_000;
  const fee = moving ? moveFee : 0;
  // All selectable extras are multiples of $5, so they don't affect rounding.
  return Math.round((Math.max(minimumPrice, cost) + fee) / 5) * 5;
}
