const local = import.meta.glob(
  "../../../../assets/Solutions/ServicedApartments/*.{png,jpg,jpeg,webp,avif,svg}",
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

// Illustrative preview and fictional example data, not live serviced apartment records.
export const includedHeading = {
  title: "What's included",
  description:
    "Front desk calendar, payments and outstanding balances, housekeeping, guest profiles, reports and mobile app in one system.",
};

export const panels = [
  {
    id: "calendar-payments",
    label: "01 · Calendar & balances",
    title: "Front desk calendar & payments",
    image: resolveImage("ServicedAptIncluded1"),
    steps: [
      {
        number: "01",
        text: "Front desk calendar — manage nightly guests and longer apartment stays on one shared calendar.",
      },
      {
        number: "02",
        text: "Payments and outstanding balances — track deposits, payments and what each guest owes per booking in LKR and USD.",
      },
      {
        number: "03",
        text: "OTA sync & property switcher — list units on OTAs and switch between several buildings from one login.",
      },
    ],
    windows: [
      {
        title: "Front desk calendar",
        tag: "Example",
        fields: [
          { label: "Unit 7A", value: "2-Bed Serviced Apt" },
          { label: "Stay length", value: "28 nights" },
        ],
        lines: [
          { label: "Short & long stays", value: "On one grid", tone: "green" },
        ],
      },
      {
        title: "Payments & outstanding balances",
        tag: "Example",
        lines: [
          {
            label: "Deposit & instalments",
            value: "Recorded in LKR/USD",
            tone: "green",
          },
          {
            label: "Outstanding balance",
            value: "Tracked per booking",
            tone: "lime",
          },
        ],
      },
    ],
  },
  {
    id: "housekeeping-guests",
    label: "02 · Cleaning & residents",
    title: "Housekeeping & guest profiles",
    image: resolveImage("ServicedAptIncluded2"),
    steps: [
      {
        number: "01",
        text: "Housekeeping — keep apartment cleaning schedules clear across check-outs, turnovers and extended stays.",
      },
      {
        number: "02",
        text: "Guest profiles — keep contact details, preferences and full stay history for every resident.",
      },
      {
        number: "03",
        text: "In-House Guest report — see everyone currently staying across your apartments at any moment.",
      },
    ],
    windows: [
      {
        title: "Housekeeping schedule",
        tag: "Example",
        fields: [
          { label: "Unit 4B", value: "Clean · Ready" },
          { label: "Unit 9C", value: "Scheduled clean" },
        ],
        lines: [
          { label: "Cleaner assignment", value: "Updated live", tone: "green" },
        ],
        stages: ["Scheduled", "In progress", "Ready"],
        active: 2,
      },
      {
        title: "Guest profile & in-house log",
        tag: "Example",
        lines: [
          {
            label: "Resident stay history",
            value: "Saved in profile",
            tone: "green",
          },
          {
            label: "In-House Guest report",
            value: "Live roster",
            tone: "lime",
          },
        ],
      },
    ],
  },
  {
    id: "reports-mobile",
    label: "03 · Insights & mobile",
    title: "Reports & mobile app",
    image: resolveImage("ServicedAptIncluded3"),
    steps: [
      {
        number: "01",
        text: "Reports — track occupancy, revenue, payment collections and outstanding balances with filters and export.",
      },
      {
        number: "02",
        text: "Mobile app — monitor arrivals, in-house units and bookings from your phone on iOS and Android.",
      },
      {
        number: "03",
        text: "Multi-building control — move between apartment buildings seamlessly with the property switcher.",
      },
    ],
    windows: [
      {
        title: "Reports & mobile app",
        tag: "Example",
        fields: [
          { label: "Buildings", value: "Property switcher" },
          { label: "Mobile app", value: "iOS & Android" },
        ],
        lines: [
          {
            label: "Outstanding Payment report",
            value: "Ready-made",
            tone: "green",
          },
          {
            label: "In-House & Revenue reports",
            value: "LKR & USD",
            tone: "lime",
          },
        ],
        stages: ["Arrivals", "In-house", "Reported"],
        active: 1,
      },
    ],
  },
];
