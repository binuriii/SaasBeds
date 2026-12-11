export const heading = {
  title: "What's included",
  description:
    "Packages, food and beverage outlets, resort operations and tour operator sales managed from one console.",
};

/* Card headings and bullets come from the Resorts solution spec.
   Sample rates, outlet counts and labels only fill the mock UI cards. */

export const packagesBlock = {
  title: "Packages",
  description:
    "Local and foreign pricing, meal plans and resort extras bundled onto one guest bill.",
  currencies: ["LKR", "USD"],
  markets: ["Local pricing", "Foreign pricing", "Extras"],
  plans: [
    { short: "BB", label: "Bed and breakfast" },
    { short: "HB", label: "Half board" },
    { short: "AI", label: "All inclusive" },
  ],
  rows: [
    { label: "Local rate", values: ["24,500", "31,000", "39,500"] },
    { label: "Foreign rate", values: ["USD 145", "USD 185", "USD 235"] },
    { label: "Resort extras", values: ["Airport", "Spa", "Excursions"] },
  ],
};

export const fnbBlock = {
  title: "Food and beverage",
  description:
    "Restaurant and bar POS with kitchen screens, posting charges straight to the guest's folio.",
  bundle: {
    name: "Restaurant & bar POS",
    includes: "Orders sent to kitchen screens · bills posted to room",
  },
  prices: [
    { label: "Room charges", value: "Live folio", tone: "blue" },
    { label: "Kitchen screens", value: "Synced", tone: "pink" },
  ],
  chips: ["Restaurant POS", "Bar POS"],
};

export const operationsBlock = {
  title: "Operations",
  description:
    "Housekeeping for rooms and public areas, night audit and store procurement.",
  rows: [
    { label: "Housekeeping", value: "Rooms & public areas" },
    { label: "Night audit & procurement", value: "Daily close & stores" },
  ],
  note: "One resort workflow",
};

export const b2bBlock = {
  title: "B2B",
  description:
    "Tour operator panel with agreed operator discounts and reporting.",
  tag: "Tour operator panel",
  items: [
    { name: "Operator discounts", status: "Per agency" },
    { name: "Tour Operator Report", status: "Ready-made" },
  ],
};

export const summaryBlock = {
  title: "Built for resort teams",
  description:
    "All four core resort modules included in one connected platform.",
  badge: "Resort edition",
  rows: [
    {
      name: "Packages · Local & foreign pricing, meal plans, extras",
      status: "Included",
    },
    {
      name: "Food and beverage · Restaurant & bar POS, room charges, kitchen screens",
      status: "Included",
    },
    {
      name: "Operations · Rooms & public area housekeeping, night audit, procurement",
      status: "Included",
    },
    {
      name: "B2B · Tour operator panel, operator discounts, Tour Operator Report",
      status: "Included",
    },
  ],
  footer: "Managed from one console",
};
