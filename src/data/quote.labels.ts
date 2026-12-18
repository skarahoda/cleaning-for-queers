import {
  Frequency,
  HomeType,
  BedroomCount,
  BathroomCount,
  Pets,
  Products,
  PreferredTime,
  Condition,
} from "./quote.options";

export function getFrequencyLabel(value: Frequency) {
  switch (value) {
    case Frequency.once:
      return "Just once";
    case Frequency.weekly:
      return "Weekly";
    case Frequency.biweekly:
      return "Every 2 weeks";
    case Frequency.monthly:
      return "Monthly";
    case Frequency.unsure:
      return "Not sure yet";
  }
}

export function getHomeTypeLabel(value: HomeType) {
  switch (value) {
    case HomeType.apartment:
      return "Apartment / condo";
    case HomeType.house:
      return "House";
    case HomeType.townhouse:
      return "Townhouse";
    case HomeType.other:
      return "Other";
  }
}

export function getBedroomCountLabel(value: BedroomCount) {
  switch (value) {
    case BedroomCount.studio:
      return "Studio";
    case BedroomCount.one:
      return "1 bedroom";
    case BedroomCount.two:
      return "2 bedrooms";
    case BedroomCount.three:
      return "3 bedrooms";
    case BedroomCount.fourPlus:
      return "4+ bedrooms";
  }
}

export function getBathroomCountLabel(value: BathroomCount) {
  switch (value) {
    case BathroomCount.one:
      return "1 bathroom";
    case BathroomCount.two:
      return "2 bathrooms";
    case BathroomCount.three:
      return "3 bathrooms";
    case BathroomCount.fourPlus:
      return "4+ bathrooms";
  }
}

export function getPetsLabel(value: Pets) {
  switch (value) {
    case Pets.none:
      return "No pets";
    case Pets.cat:
      return "Cat(s)";
    case Pets.dog:
      return "Dog(s)";
    case Pets.other:
      return "Other";
  }
}

export function getEquipmentLabel(equipment: boolean) {
  return equipment ? "Customer provides" : "Cleaner brings";
}

export function getProductsLabel(value: Products) {
  switch (value) {
    case Products.bring:
      return "Bring your products";
    case Products.use:
      return "Use my products";
  }
}

export function getPreferredTimeLabel(value: PreferredTime) {
  switch (value) {
    case PreferredTime.morning:
      return "Morning · 9–12";
    case PreferredTime.afternoon:
      return "Afternoon · 12–4";
    case PreferredTime.flexible:
      return "Any time";
  }
}

export function getConditionLabel(value: Condition) {
  switch (value) {
    case Condition.tidy:
      return "Mostly kept up";
    case Condition.livedIn:
      return "Some buildup, needs extra care";
    case Condition.heavy:
      return "Needs a full reset";
  }
}
