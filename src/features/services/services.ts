export type Service = {
  id: string;
  jump: string;
  title: string;
  description: string;
  prices: [string, string][];
  groups: { title: string; items: string[] }[];
  intro?: string;
  note?: string;
};

export const services: Service[] = [
  {
    id: "recurring",
    jump: "Recurring",
    title: "Recurring clean",
    description: "Weekly, every 2 weeks or monthly. Same cleaner, same care.",
    prices: [
      ["Up to 2 bed / 1 bath", "$160"],
      ["2 bed / 2 bath", "$180"],
      ["Larger homes", "from $240"],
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
    id: "first-time",
    jump: "First-time",
    title: "First-time reset",
    description: "A deep, top-to-bottom clean to get your home back to baseline.",
    prices: [
      ["1 bedroom", "$230"],
      ["2 bedroom", "$280"],
      ["3+ bedroom", "from $320"],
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
    id: "move-in-out",
    jump: "Move-in/out",
    title: "Move-in / move-out",
    description: "An empty home, cleaned for the keys or for unpacking.",
    prices: [["Any size", "First-time reset + $50"]],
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
    id: "kitchen-bath",
    jump: "Kitchen + bath",
    title: "Kitchen + bathroom only",
    description: "Just the hard parts, done deep. Great between regular cleans.",
    prices: [
      ["Light", "$180"],
      ["Heavy (lots of build-up)", "$220"],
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
    id: "organizing",
    jump: "Organizing",
    title: "Organizing",
    description: 'Closets, pantry, kitchen, the "everything" drawer.',
    prices: [["Per hour · 3-hour minimum", "$60"]],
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
