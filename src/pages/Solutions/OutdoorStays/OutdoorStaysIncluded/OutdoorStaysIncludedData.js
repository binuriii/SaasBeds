export const heading = {
  title: "What's included",
  description:
    "Room types for any unit, packages and extras, booking engine and website, channel manager, housekeeping and restaurant POS.",
};

/* Headings and features come from the Outdoor Stays solution spec.
   Sample glamping rates and packages only fill the mock UI cards. */

export const unitTypesBlock = {
  title: "Room types for any unit & booking website",
  description:
    "Add tents, cabins and treehouses in the Room Manager and sell them direct on your website in LKR and USD at any hour.",
  currencies: ["USD", "LKR"],
  modes: [
    "Room types for any unit",
    "Booking engine & website",
    "Channel manager",
  ],
  plans: [
    { short: "BB", label: "Bed and breakfast" },
    { short: "HB", label: "Half board" },
    { short: "FB", label: "Full board" },
  ],
  rows: [
    { label: "Luxury Safari Tent", values: ["195", "235", "275"] },
    { label: "Forest Treehouse", values: ["240", "280", "320"] },
    { label: "Eco Timber Cabin", values: ["165", "205", "245"] },
  ],
};

export const packagesExtrasBlock = {
  title: "Packages and extras",
  description:
    "Sell safari drives, guided walks and full-board camp stays as packages with separate local and foreign pricing.",
  bundle: {
    name: "2-Night Safari & Camp Experience",
    includes: "Luxury tent · Full board · Morning & evening game drives",
  },
  prices: [
    { label: "Foreign guest package", value: "USD 540", tone: "blue" },
    { label: "Local resident package", value: "LKR 95,000", tone: "pink" },
  ],
  chips: ["Packages", "Priced extras"],
};

export const restaurantPosBlock = {
  title: "Restaurant POS",
  description:
    "Post camp dining, bar and bush-dinner bills straight to the guest’s tent or cabin folio.",
  rows: [
    { label: "Dining & bar orders", value: "Posted to guest folio" },
    { label: "Kitchen tickets & screens", value: "Connected live" },
  ],
  note: "All charges on one stay bill",
};

export const channelsHkBlock = {
  title: "Channel manager & housekeeping",
  description:
    "List tents and cabins on Booking.com and track tent turnovers on the live housekeeping board.",
  tag: "Tents, cabins & pods",
  items: [
    { name: "Channel manager", status: "Booking.com synced" },
    { name: "Housekeeping board", status: "Unit cleaning status" },
  ],
};

export const summaryBlock = {
  title: "Built for glamping, eco-lodges & safari camps",
  description: "All six core outdoor stay modules included in one system.",
  badge: "Outdoor Stays",
  rows: [
    {
      name: "Room types for any unit · Tents, cabins, pods & treehouses",
      status: "Included",
    },
    {
      name: "Packages and extras · Safari & activity bundles in LKR and USD",
      status: "Included",
    },
    {
      name: "Booking engine and website · 24/7 direct bookings from abroad",
      status: "Included",
    },
    {
      name: "Channel manager · Sync unusual units with Booking.com & OTAs",
      status: "Included",
    },
    {
      name: "Housekeeping · Schedule and track cleaning of tents and cabins",
      status: "Included",
    },
    {
      name: "Restaurant POS · Post camp meals and bar bills to guest folios",
      status: "Included",
    },
  ],
  footer: "Rates and bookings tracked in LKR and USD",
};
