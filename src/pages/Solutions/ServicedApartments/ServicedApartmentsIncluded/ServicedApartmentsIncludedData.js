const local = import.meta.glob(
  "../../../../assets/Solutions/ServicedApartments/*.{png,jpg,jpeg,webp,avif,svg}",
  { eager: true, query: "?url", import: "default" },
);

const resolveImage = (name) => {
  const stem = (v) =>
    v.split("/").pop().replace(/\.[^.]+$/, "").toLowerCase();

  const key = Object.keys(local).find((k) => stem(k) === stem(name));
  return key ? local[key] : "";
};

export const includedHeading = {
  title: "What's included",
  description: "Bookings, payments and apartment operations in one place.",
};

export const panels = [
  {
    id: "calendar-payments",
    label: "01 · Bookings",
    title: "Calendar & payments",
    image: resolveImage("ServicedAptIncluded1"),
    steps: [
      { number: "01", text: "Manage short and long stays in one calendar." },
      { number: "02", text: "Track deposits and balances in LKR and USD." },
      { number: "03", text: "Sync OTAs and manage multiple buildings." },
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
          { label: "Bookings", value: "One shared calendar", tone: "green" },
        ],
      },
      {
        title: "Payments & balances",
        tag: "Example",
        lines: [
          { label: "Deposits", value: "Recorded", tone: "green" },
          { label: "Outstanding balance", value: "Tracked", tone: "lime" },
        ],
      },
    ],
  },
  {
    id: "housekeeping-guests",
    label: "02 · Operations",
    title: "Housekeeping & guests",
    image: resolveImage("ServicedAptIncluded3"),
    steps: [
      { number: "01", text: "Schedule apartment cleaning." },
      { number: "02", text: "Manage guest profiles and stay history." },
      { number: "03", text: "Track all in-house guests." },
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
          { label: "Cleaner assignment", value: "Updated", tone: "green" },
        ],
        stages: ["Scheduled", "In progress", "Ready"],
        active: 2,
      },
      {
        title: "Guest profiles",
        tag: "Example",
        lines: [
          { label: "Stay history", value: "Saved", tone: "green" },
          { label: "In-house guests", value: "Live roster", tone: "lime" },
        ],
      },
    ],
  },
  {
    id: "reports-mobile",
    label: "03 · Insights",
    title: "Reports & mobile app",
    image: resolveImage("ServicedAptIncluded2"),
    steps: [
      { number: "01", text: "Monitor occupancy, revenue and payments." },
      { number: "02", text: "Manage bookings from your phone." },
      { number: "03", text: "Switch between multiple properties." },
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
          { label: "Payment reports", value: "Ready-made", tone: "green" },
          { label: "Revenue reports", value: "LKR & USD", tone: "lime" },
        ],
        stages: ["Arrivals", "In-house", "Reported"],
        active: 1,
      },
    ],
  },
];