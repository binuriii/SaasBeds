export const heading = {
  title: "What's included",
  description:
    "Property switcher, Super Admin view, channel manager, booking engine, housekeeping and reports across your rental portfolio.",
};

export const portfolioBlock = {
  title: "Property switcher & Super Admin view",
  description:
    "Manage many owners’ properties from one login, switch between listings in the header and oversee the whole portfolio.",
  currencies: ["LKR", "USD"],
  modes: ["Property switcher", "Super Admin view", "Per-property reports"],
  plans: [
    { short: "UNITS", label: "Units" },
    { short: "OCC", label: "Occupancy" },
    { short: "CURR", label: "Currencies" },
  ],
  rows: [
    { label: "Colombo Coastal Villas", values: ["12", "86%", "LKR & USD"] },
    { label: "Ella Hilltop Cabins", values: ["08", "89%", "LKR & USD"] },
    { label: "Galle Fort Heritage Homes", values: ["10", "84%", "LKR & USD"] },
  ],
};

export const distributionBlock = {
  title: "Channel manager & booking engine",
  description:
    "List all portfolio properties on OTAs through the channel manager and take direct bookings via the booking engine.",
  bundle: {
    name: "Portfolio Distribution & Direct Bookings",
    includes:
      "Multi-property OTA sync · Direct website booking engine · 0% direct fee",
  },
  prices: [
    { label: "OTA listings", value: "All synced", tone: "blue" },
    { label: "New properties", value: "Onboard anytime", tone: "pink" },
  ],
  chips: ["Channel manager", "Booking engine"],
};

export const housekeepingBlock = {
  title: "Housekeeping",
  description:
    "Manage cleaning teams and cleaner assignments across every rental property in your portfolio.",
  rows: [
    { label: "Housekeeping board", value: "Clean, Dirty & In Progress" },
    { label: "Cleaner management", value: "Assigned across units" },
  ],
  note: "Multi-property cleaning",
};

export const reportsHrmBlock = {
  title: "Reports & staff payroll",
  description:
    "Track revenue per property in LKR and USD and pay staff through SaaSBeds HRM.",
  tag: "Per-property reporting",
  items: [
    { name: "Per-property reports", status: "Filters & export" },
    { name: "SaaSBeds HRM", status: "Rosters & payroll" },
  ],
};

export const summaryBlock = {
  title: "Built for rental property managers",
  description: "All six core portfolio capabilities included under one login.",
  badge: "Rental Portfolio",
  rows: [
    {
      name: "Property switcher · Switch between owners’ properties from the header",
      status: "Included",
    },
    {
      name: "Super Admin view · Portfolio-wide oversight above individual listings",
      status: "Included",
    },
    {
      name: "Channel manager · Sync all portfolio properties across major OTAs",
      status: "Included",
    },
    {
      name: "Booking engine · Commission-free direct bookings for your portfolio",
      status: "Included",
    },
    {
      name: "Housekeeping · Manage cleaning teams and turnovers across properties",
      status: "Included",
    },
    {
      name: "Reports · Per-property revenue, occupancy and payment reports",
      status: "Included",
    },
  ],
  footer: "Priced by rooms per property",
};
