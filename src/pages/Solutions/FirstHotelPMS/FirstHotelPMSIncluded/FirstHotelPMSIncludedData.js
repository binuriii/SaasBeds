export const heading = {
  title: "Your First Hotel System: Buyer's Guide",
  description:
    "Seven key topics covering PMS, booking channels, rates, housekeeping, night audit and setup.",
};

export const coreThreeBlock = {
  title: "PMS, Channel Manager & Booking Engine",
  description:
    "Manage hotel operations, OTA bookings and direct website reservations in one system.",
  currencies: ["LKR", "USD"],
  modes: ["PMS basics", "Channel manager", "Booking engine"],
  plans: [
    { short: "ROLE", label: "Primary job" },
    { short: "SYNC", label: "Calendar" },
    { short: "FEE", label: "Commission" },
  ],
  rows: [
    { label: "Hotel PMS", values: ["Front desk & bills", "Live grid", "Included"] },
    { label: "Channel manager", values: ["Booking.com & Agoda", "2-way sync", "Flat plan"] },
    { label: "Booking engine", values: ["Your website", "Instant", "0% fee"] },
  ],
};

export const separateRatesBlock = {
  title: "Direct vs OTA Rates",
  description:
    "Set seasonal direct rates in Rate Manager and adjust daily OTA prices in CM Rate.",
  bundle: {
    name: "Two Rate Tables",
    includes: "Seasonal direct rates · Daily OTA pricing",
  },
  prices: [
    { label: "Rate Manager", value: "Seasonal direct", tone: "blue" },
    { label: "CM Rate", value: "Daily OTA", tone: "pink" },
  ],
  chips: ["Direct rates", "OTA rates"],
};

export const opsExplainedBlock = {
  title: "Housekeeping & Night Audit",
  description:
    "Track room cleaning and close each business day with guided steps.",
  rows: [
    { label: "Housekeeping board", value: "Clean, Dirty & In Progress" },
    { label: "Night audit", value: "Guided daily close" },
  ],
  note: "Easy for new staff",
};

export const setupQuestionsBlock = {
  title: "Choosing a Provider & Getting Started",
  description:
    "Compare usability, support and pricing. SaaSBeds helps set up rooms, import bookings and train staff.",
  tag: "Onboarding included",
  items: [
    { name: "Browser-based access", status: "No new computers" },
    { name: "Colombo support & training", status: "0112 000 562" },
  ],
};

export const summaryBlock = {
  title: "First-Time Buyer Checklist",
  description: "Seven essential hotel system topics in one guide.",
  badge: "First-Time Buyer Guide",
  rows: [
    { name: "Hotel PMS · Reservations, billing & reports", status: "Covered" },
    { name: "Channel manager · OTA rates & availability", status: "Covered" },
    { name: "Booking engine · Direct website bookings", status: "Covered" },
    { name: "Rate management · Direct and OTA pricing", status: "Covered" },
    { name: "Daily operations · Housekeeping & night audit", status: "Covered" },
    { name: "Provider questions · Support, usability & pricing", status: "Covered" },
    { name: "SaaSBeds setup · Room setup, imports & training", status: "Covered" },
  ],
  footer: "Priced by package and number of rooms",
};