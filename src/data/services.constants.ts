import { AddOnId, Condition, Frequency, ServiceId } from "./quote.options";

import { cleaningPrice, minimumPrice } from "./cleaning.price";

export type { ServiceId };

export type Rate = { amount: number; kind?: "starting" | "hour" | "load" | "surcharge" };

export function formatRate({ amount, kind }: Rate) {
  switch (kind) {
    case "starting":
      return `from $${amount}`;
    case "hour":
      return `$${amount} / hr`;
    case "load":
      return `$${amount} / load`;
    case "surcharge":
      return `+$${amount}`;
    case undefined:
      return `$${amount}`;
  }
}

export const addOns = [
  { id: AddOnId.oven, max: 1, name: "Inside oven", amount: 50, kind: "surcharge" },
  { id: AddOnId.fridge, max: 1, name: "Inside fridge", amount: 50, kind: "surcharge" },
  { id: AddOnId.windows, max: 1, name: "Interior windows", amount: 30, kind: "starting" },
  { id: AddOnId.laundry, max: undefined, name: "Laundry", amount: 25, kind: "load" },
  { id: AddOnId.organizing, max: undefined, name: "Extra organizing", amount: 50, kind: "hour" },
] as const satisfies readonly (Rate & { id: string; name: string; max?: number })[];

export type Service = {
  id: ServiceId;
  jump: string;
  title: string;
  description: string;
  prices: (Rate & { label: string })[];
  groups: { title: string; items: string[] }[];
  intro?: string;
  note?: string;
};

export const services: Service[] = [
  {
    id: ServiceId.recurring,
    jump: "Recurring",
    title: "Recurring clean",
    description: "Weekly, every 2 weeks or monthly. Same cleaner, same care.",
    prices: [
      { label: "Minimum per visit", amount: minimumPrice },
      {
        label: "2 bed / 1 bath · tidy · monthly",
        amount: cleaningPrice(ServiceId.recurring, Condition.tidy, 2, 1, Frequency.monthly),
      },
      {
        label: "2 bed / 2 bath · tidy · monthly",
        amount: cleaningPrice(ServiceId.recurring, Condition.tidy, 2, 2, Frequency.monthly),
      },
    ],
    groups: [
      {
        title: "KITCHEN",
        items: [
          "Counters, backsplash & table wiped",
          "Sink & faucet scrubbed and shined",
          "Stovetop & knobs cleaned",
          "Outside of fridge, oven & dishwasher",
          "Inside & outside of microwave",
          "Garbage & recycling taken out",
          "Floor vacuumed & mopped",
        ],
      },
      {
        title: "BATHROOMS",
        items: [
          "Toilet disinfected inside, outside & base",
          "Tub, shower & faucets scrubbed",
          "Sink, counter & mirror cleaned",
          "Cabinet fronts wiped",
          "Bins emptied",
          "Floor vacuumed & mopped",
        ],
      },
      {
        title: "BEDROOMS & LIVING AREAS",
        items: [
          "Reachable surfaces, shelves & décor dusted",
          "Light switches & door handles wiped",
          "Window sills dusted",
          "Mirrors & glass cleaned",
          "Beds made (fresh sheets if left out)",
          "Light tidying, cushions straightened",
          "Floors & rugs vacuumed, hard floors mopped",
        ],
      },
    ],
  },
  {
    id: ServiceId.firstTime,
    jump: "First-time",
    title: "First-time reset",
    description: "A deep, top-to-bottom clean to get your home back to baseline.",
    prices: [
      {
        label: "1 bed / 1 bath · lived-in · once",
        amount: cleaningPrice(ServiceId.firstTime, Condition.livedIn, 1, 1, Frequency.once),
      },
      {
        label: "2 bed / 1 bath · lived-in · once",
        amount: cleaningPrice(ServiceId.firstTime, Condition.livedIn, 2, 1, Frequency.once),
      },
      {
        label: "2 bed / 2 bath · heavy · once",
        amount: cleaningPrice(ServiceId.firstTime, Condition.heavy, 2, 2, Frequency.once),
      },
    ],
    groups: [
      {
        title: "KITCHEN",
        items: [
          "Cabinet fronts & handles degreased",
          "Backsplash & grout scrubbed",
          "Range hood (outside) degreased",
          "Small appliances moved, cleaned under",
          "Table & chair legs wiped",
        ],
      },
      {
        title: "BATHROOMS",
        items: [
          "Soap scum & limescale removed",
          "Grout scrubbed",
          "Glass shower doors de-spotted",
          "Behind the toilet & baseboards",
        ],
      },
      {
        title: "WHOLE HOME",
        items: [
          "Baseboards hand-wiped",
          "Doors, frames & handles",
          "Light fixtures & fans (reachable)",
          "Blinds dusted, vents wiped",
          "Scuffs spot-cleaned on walls",
          "Under & behind movable furniture",
          "Cobwebs removed",
        ],
      },
    ],
    intro: "Everything in a recurring clean, plus:",
  },
  {
    id: ServiceId.moveInOut,
    jump: "Move-in/out",
    title: "Move-in / move-out",
    description: "An empty home, cleaned for the keys or for unpacking.",
    prices: [
      {
        label: "2 bed / 1 bath · lived-in",
        amount: cleaningPrice(ServiceId.moveInOut, Condition.livedIn, 2, 1, Frequency.once),
      },
    ],
    groups: [
      {
        title: "KITCHEN",
        items: [
          "Inside oven, racks & door glass",
          "Inside fridge & freezer (shelves out)",
          "Inside dishwasher & seals",
          "Inside all cabinets & drawers",
          "Range hood & filter",
          "Behind/under stove & fridge (if they slide out)",
        ],
      },
      {
        title: "BATHROOMS",
        items: [
          "Inside vanity & medicine cabinet",
          "Grout & caulking scrubbed",
          "Exhaust fan cover wiped",
        ],
      },
      {
        title: "WHOLE HOME",
        items: [
          "Inside closets & shelves",
          "Window tracks & inside glass",
          "All vents & light switches",
          "Balcony swept (condos)",
        ],
      },
    ],
    intro: "Everything in a first-time reset, plus:",
    note: "Home should be empty before I start",
  },
  {
    id: ServiceId.kitchenBath,
    jump: "Kitchen + bath",
    title: "Kitchen + bathroom only",
    description: "Just the hard parts, done deep. Great between regular cleans.",
    prices: [
      {
        label: "1 bath · tidy · once",
        amount: cleaningPrice(ServiceId.kitchenBath, Condition.tidy, 0, 1, Frequency.once),
      },
      {
        label: "1 bath · heavy · once",
        amount: cleaningPrice(ServiceId.kitchenBath, Condition.heavy, 0, 1, Frequency.once),
      },
    ],
    groups: [
      {
        title: "KITCHEN",
        items: [
          "Counters, backsplash & grout",
          "Sink & faucet scrubbed",
          "Stovetop, knobs & range hood (outside)",
          "Outside of all appliances",
          "Inside & outside of microwave",
          "Cabinet fronts degreased",
          "Baseboards & floor",
        ],
      },
      {
        title: "BATHROOMS",
        items: [
          "Toilet inside, outside & base",
          "Tub & shower descaled, grout scrubbed",
          "Glass doors & mirrors",
          "Sink, counter & cabinet fronts",
          "Baseboards & floor",
        ],
      },
    ],
  },
  {
    id: ServiceId.organizing,
    jump: "Organizing",
    title: "Organizing",
    description: 'Closets, pantry, kitchen, the "everything" drawer.',
    prices: [{ label: "Per hour · 3-hour minimum", amount: 60, kind: "hour" }],
    groups: [
      {
        title: "WHAT WE DO TOGETHER",
        items: [
          "Sort & declutter: keep, donate, toss (you decide)",
          "Set up simple zones that make sense to you",
          "Fold & arrange clothes, linens, shoes",
          "Pantry, fridge & under-sink organized",
          "Wipe shelves and drawers as we go",
        ],
      },
      {
        title: "GOOD TO KNOW",
        items: [
          "Containers & labels on request (extra cost)",
          "Donations bagged and left by your door",
          "Go at your pace, take breaks anytime",
          "Zero judgement, promise",
        ],
      },
    ],
  },
];
