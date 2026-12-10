const local = import.meta.glob(
  "../../../../assets/Solutions/Resorts/*.{png,jpg,jpeg,webp,avif,svg}",
  { eager: true, query: "?url", import: "default" },
);

const resolveImage = (value) => {
  if (!value) return "";
  if (/^(https?:)?\/\//i.test(value)) return value;
  if (value.startsWith("/"))
    return `${import.meta.env.BASE_URL}${value.slice(1)}`;
  const stem = (v) =>
    v
      .split("/")
      .pop()
      .replace(/\.[^.]+$/, "")
      .toLowerCase();
  const key = Object.keys(local).find((k) => stem(k) === stem(value));
  return key ? local[key] : "";
};

export const resortsAlsoChannels = ["BK", "AG", "EX"];

export const resortsAlsoIntro = {
  title: "Also included",
  description:
    "Channel manager, commission-free booking engine, 27 ready-made reports and resort HRM built into the same console.",
};

// Illustrative preview figures and labels only
export const resortsAlsoCards = [
  {
    eyebrow: "01 · Distribution",
    title: "Channel manager",
    description:
      "Set daily OTA prices in a dedicated CM Rate table, bulk-update date ranges and receive every OTA booking on one calendar.",
    image: resolveImage("ResortAlso1"),
    alt: "Resort channel manager syncing OTA rates and bookings",
    cta: "Daily CM Rate sync",
    meta: "Booking.com · Agoda · Expedia",
    badge: "2-way OTA sync",
  },
  {
    eyebrow: "02 · Direct bookings",
    title: "Booking engine",
    description:
      "Sell rooms, meal plans, packages and resort extras directly on your own website with instant alerts to reception.",
    value: "0%",
    suffix: "commission",
    note: "Direct website sales",
  },
  {
    eyebrow: "03 · Insights",
    title: "27 reports",
    description:
      "Ready-made reports with filters and export comparing bookings, occupancy, ADR, RevPAR and balances with previous periods.",
    value: "27",
    note: "Ready-made resort reports",
    macros: [
      { label: "B2B", value: "Tour operators" },
      { label: "F&B POS", value: "Outlet sales" },
      { label: "Close of day", value: "Night audit" },
    ],
  },
  {
    eyebrow: "04 · Resort staff",
    title: "HRM",
    description:
      "Run employee records, department shifts, attendance, leave and monthly payroll for resort teams right from the PMS menu.",
    image: resolveImage("ResortAlso2"),
    alt: "Resort hospitality team managed with SaaSBeds HRM",
    bottomTitle: "Shifts & payroll",
    note: "Payslips & attendance in one flow",
  },
];
