const local = import.meta.glob(
  "../../../../assets/RealEstatePropertyManagement/*.{png,jpg,jpeg,webp,avif,svg}",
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
    "Unit setup in the Room Manager, channel manager, booking engine, payments, housekeeping and reports for rental apartments and villas.",
};

export const panels = [
  {
    id: "units-distribution",
    label: "01 · Units & distribution",
    title: "Unit setup in Room Manager, channel manager & booking engine",
    image: resolveImage("REPMIncluded1"),
    steps: [
      {
        number: "01",
        text: "Unit setup in the Room Manager — configure apartments and villas across several buildings with the property switcher.",
      },
      {
        number: "02",
        text: "Channel manager & booking engine — rent units short-term on OTAs and take commission-free direct bookings on your website.",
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
    title: "Payments & outstanding balance tracking",
    image: resolveImage("REPMIncluded2"),
    steps: [
      {
        number: "01",
        text: "Payments — track rent, deposits and payments per unit in LKR and USD.",
      },
      {
        number: "02",
        text: "Outstanding balances — see which units or bookings have balances due in the Outstanding Payment report.",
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
    title: "Housekeeping & reports",
    image: resolveImage("REPMIncluded3"),
    steps: [
      {
        number: "01",
        text: "Housekeeping — manage cleaning schedules and mark out-of-order units off sale during maintenance.",
      },
      {
        number: "02",
        text: "Reports — list available units in the Vacant Room report and track issues in the Maintenance report.",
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
