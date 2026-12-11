export const heading = {
  title: "What's included",
  description:
    "Room Manager for apartment types, seasonal and daily OTA rates, housekeeping, guided night audit, guest profiles and reports in one console.",
};

/* Headings and features come from the Aparthotels solution spec.
   Sample apartment rates and labels only fill the mock UI cards. */

export const unitsRatesBlock = {
  title: "Room Manager & dual rate tables",
  description:
    "Configure apartment types in the Room Manager, set seasonal direct rates in LKR and USD, and manage daily OTA prices in CM Rate.",
  currencies: ["LKR", "USD"],
  modes: ["Room Manager", "Rate Manager", "CM Rate"],
  plans: [
    { short: "RO", label: "Room only" },
    { short: "BB", label: "Bed and breakfast" },
    { short: "OTA", label: "Daily CM Rate" },
  ],
  rows: [
    { label: "Studio Unit", values: ["14,500", "17,000", "18,500"] },
    { label: "1-Bedroom Apt", values: ["21,000", "24,500", "26,000"] },
    { label: "2-Bedroom Suite", values: ["32,000", "37,000", "39,500"] },
  ],
};

export const housekeepingBlock = {
  title: "Housekeeping",
  description:
    "Live Clean, Dirty and In Progress board for every apartment unit with cleaner assignment, priorities and out-of-order status.",
  bundle: {
    name: "Apartment Housekeeping Board",
    includes:
      "Cleaner assignment · Early check-in priorities · Maintenance status",
  },
  prices: [
    { label: "Turnarounds", value: "Live status", tone: "blue" },
    { label: "Out-of-order", value: "Auto off-sale", tone: "pink" },
  ],
  chips: ["Housekeeping", "Priorities"],
};

export const nightAuditBlock = {
  title: "Night audit",
  description:
    "Follow a guided step-by-step close of check-outs, check-ins, outlet bills and rate checks before rolling the business date.",
  rows: [
    { label: "Guided close of day", value: "Step-by-step checks" },
    { label: "Night Audit Report", value: "Daily close record" },
  ],
  note: "Hotel-grade daily close",
};

export const guestsReportsBlock = {
  title: "Guest profiles & reports",
  description:
    "Keep stay history per guest and monitor occupancy, ADR, RevPAR and revenue across 27 ready-made reports.",
  tag: "27 ready-made reports",
  items: [
    { name: "Guest profiles", status: "Contacts & history" },
    { name: "Reports dashboard", status: "Occupancy, ADR & RevPAR" },
  ],
};

export const summaryBlock = {
  title: "Built for apartment stays with hotel service",
  description:
    "All six core aparthotel modules included in one connected platform.",
  badge: "Aparthotel edition",
  rows: [
    {
      name: "Room Manager for apartment types · Studio, 1BR, 2BR & extras",
      status: "Included",
    },
    {
      name: "Rate Manager and CM Rate · Seasonal direct & daily OTA pricing",
      status: "Included",
    },
    {
      name: "Housekeeping · Live unit statuses, priorities & cleaner assignment",
      status: "Included",
    },
    {
      name: "Night audit · Guided step-by-step close of day & report",
      status: "Included",
    },
    {
      name: "Guest profiles · Full contact records and stay history",
      status: "Included",
    },
    {
      name: "Reports · 27 ready-made reports with filters and export",
      status: "Included",
    },
  ],
  footer: "Managed from one console",
};
