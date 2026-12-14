import { AddOnId, ServiceId } from "./quote.options";

export type { ServiceId };

export type Rate = { amount: number; kind?: "starting" | "hour" | "load" | "surcharge" | "reset" };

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
    case "reset":
      return `First-time reset + $${amount}`;
    case undefined:
      return `$${amount}`;
  }
}

export const addOns = [
  { id: AddOnId.oven, name: "Inside oven", amount: 30, kind: "surcharge" },
  { id: AddOnId.fridge, name: "Inside fridge", amount: 30, kind: "surcharge" },
  { id: AddOnId.windows, name: "Interior windows", amount: 30, kind: "starting" },
  { id: AddOnId.laundry, name: "Laundry", amount: 25, kind: "load" },
  { id: AddOnId.organizing, name: "Extra organizing", amount: 60, kind: "hour" },
  { id: "heavy", name: "Heavy condition", amount: 50, kind: "surcharge" },
] as const satisfies readonly (Rate & { id: string; name: string })[];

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

const firstTimeStartingPrice = 230;
const moveInOutSurcharge = 50;

export const cleaningStartingPrices = {
  recurring: 160,
  firstTime: firstTimeStartingPrice,
  moveInOut: firstTimeStartingPrice + moveInOutSurcharge,
} as const;

export const services: Service[] = [
  {
    id: ServiceId.recurring,
    jump: "Recurring",
    title: "Recurring clean",
    description: "Weekly, every 2 weeks or monthly. Same cleaner, same care.",
    prices: [
      { label: "Up to 2 bed / 1 bath", amount: cleaningStartingPrices.recurring },
      { label: "2 bed / 2 bath", amount: 180 },
      { label: "Larger homes", amount: 240, kind: "starting" },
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
    title: "First-time reset (deep clean)",
    description: "A deep, top-to-bottom clean to get your home back to baseline.",
    prices: [
      { label: "1 bedroom", amount: cleaningStartingPrices.firstTime },
      { label: "2 bedroom", amount: 280 },
      { label: "3+ bedroom", amount: 320, kind: "starting" },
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
    prices: [{ label: "Any size", amount: moveInOutSurcharge, kind: "reset" }],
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
      { label: "Light", amount: 180 },
      { label: "Heavy (lots of build-up)", amount: 220 },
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
