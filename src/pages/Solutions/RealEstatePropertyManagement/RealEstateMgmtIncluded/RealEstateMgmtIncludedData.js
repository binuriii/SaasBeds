const local = import.meta.glob(
  "../../../../assets/Solutions/RealEstatePropertyManagement/*.{png,jpg,jpeg,webp,avif,svg}",
  { eager: true, query: "?url", import: "default" },
);

const resolveImage = (name) => {
  const stem = (v) =>
    v
      .split("/")
      .pop()
      .replace(/\.[^.]+$/, "")
      .toLowerCase();
  const key = Object.keys(local).find((k) => stem(k) === stem(name));
  return key ? local[key] : "";
};

export const includedHeading = {
  title: "What's included",
  description:
    "Manage rental units, bookings, payments, housekeeping and reports in one place.",
};

export const panels = [
  {
    id: "units-distribution",
    label: "01 · Units & distribution",
    title: "Unit Setup & Booking Channels",
    image: resolveImage("REPMIncluded1"),
    steps: [
      {
        number: "01",
        text: "Set up apartments and villas across buildings with the property switcher.",
      },
      {
        number: "02",
        text: "Sync OTA listings and accept commission-free direct bookings.",
      },
    ],
    windows: [
      {
        title: "Room Manager · Rental units",
        tag: "Example",
        fields: [
          { label: "Portfolio", value: "Apartments & Villas" },
          { label: "Buildings", value: "Property switcher" },
        ],
        lines: [
          { label: "Short-term OTA sync", value: "Connected", tone: "green" },
          {
            label: "Direct booking engine",
            value: "0% commission",
            tone: "lime",
          },
        ],
      },
    ],
  },
  {
    id: "payments-balances",
    label: "02 · Rent & balances",
    title: "Payments & Balance Tracking",
    image: resolveImage("REPMIncluded2"),
    steps: [
      {
        number: "01",
        text: "Track rent, deposits and payments per unit in LKR and USD.",
      },
      {
        number: "02",
        text: "Identify outstanding balances with the Outstanding Payment report.",
      },
    ],
    windows: [
      {
        title: "Payments & unit ledger",
        tag: "Example",
        fields: [
          { label: "Unit 12B", value: "LKR & USD ledger" },
          { label: "Balance status", value: "Tracked per booking" },
        ],
        lines: [
          {
            label: "Payment Collection report",
            value: "Ready-made",
            tone: "green",
          },
        ],
      },
    ],
  },
  {
    id: "housekeeping-reports",
    label: "03 · Maintenance & vacancy",
    title: "Housekeeping & Reports",
    image: resolveImage("REPMIncluded3"),
    steps: [
      {
        number: "01",
        text: "Schedule cleaning and mark units unavailable during maintenance.",
      },
      {
        number: "02",
        text: "Track vacant units and maintenance issues with reports.",
      },
    ],
    windows: [
      {
        title: "Vacant units & maintenance",
        tag: "Example",
        fields: [
          { label: "Vacant Room report", value: "Live unit list" },
          { label: "Maintenance report", value: "Out-of-order tracking" },
        ],
        lines: [
          {
            label: "Housekeeping & unit readiness",
            value: "Synced live",
            tone: "green",
          },
        ],
        stages: ["Maintenance", "Cleaned", "Available"],
        active: 2,
      },
    ],
  },
];