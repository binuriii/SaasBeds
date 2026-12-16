export const heading = {
  title: "What's included",
  description:
    "Rate Manager, channel manager, booking engine, payments, housekeeping and reports in one console.",
};

/* Headings and features come from the Holiday Lets solution spec.
   Sample seasonal rates and figures only fill the mock UI cards. */

export const rateManagerBlock = {
  title: "Rate Manager & channel manager",
  description:
    "Add peak and off-peak seasons in the Rate Manager and keep every OTA booking on one shared calendar.",
  currencies: ["LKR", "USD"],
  modes: ["Rate Manager", "Channel manager", "Daily CM Rate"],
  plans: [
    { short: "OFF", label: "Off-peak season" },
    { short: "SHD", label: "Shoulder season" },
    { short: "PEAK", label: "Peak season" },
  ],
  rows: [
    { label: "2-Bed Holiday Let", values: ["18,000", "24,000", "32,000"] },
    { label: "3-Bed Holiday Home", values: ["26,000", "34,000", "45,000"] },
    { label: "OTA availability", values: ["Synced", "Synced", "Synced"] },
  ],
};

export const bookingEngineBlock = {
  title: "Booking engine",
  description:
    "Take commission-free direct bookings on your own website with live seasonal availability and priced extras.",
  bundle: {
    name: "Direct Website Booking Engine",
    includes:
      "Live seasonal calendar · Local & foreign pricing · 0% OTA commission",
  },
  prices: [
    { label: "Direct bookings", value: "0% fee", tone: "blue" },
    { label: "Multi-let support", value: "Property switcher", tone: "pink" },
  ],
  chips: ["Booking engine", "Direct bookings"],
};

export const paymentsBlock = {
  title: "Payments",
  description:
    "Track deposits, payments, refunds and outstanding balances per booking in LKR and USD.",
  rows: [
    { label: "Payments & deposits", value: "Recorded in LKR & USD" },
    { label: "Outstanding balances", value: "Flagged on dashboard" },
  ],
  note: "Clear folio tracking",
};

export const hkReportsBlock = {
  title: "Housekeeping & reports",
  description:
    "Assign and track cleaning between stays on the housekeeping board and see which channel brings the most bookings.",
  tag: "Revenue by Booking Source",
  items: [
    { name: "Housekeeping board", status: "Clean & Dirty status" },
    { name: "Channel reports", status: "Filters & export" },
  ],
};

export const summaryBlock = {
  title: "Everything for holiday let owners",
  description: "All six core holiday let modules included in one system.",
  badge: "Holiday Let Edition",
  rows: [
    {
      name: "Rate Manager · Peak and off-peak seasonal pricing in LKR & USD",
      status: "Included",
    },
    {
      name: "Channel manager · Sync every OTA onto one shared calendar",
      status: "Included",
    },
    {
      name: "Booking engine · Commission-free direct bookings on your website",
      status: "Included",
    },
    {
      name: "Payments · Track deposits, balances and refunds per stay",
      status: "Included",
    },
    {
      name: "Housekeeping · Assign and track cleaning between guests",
      status: "Included",
    },
    {
      name: "Reports · Revenue by Booking Source & 27 ready-made reports",
      status: "Included",
    },
  ],
  footer: "Manage one or several holiday lets from one login",
};
