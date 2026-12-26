const local = import.meta.glob(
  "../../../../assets/Solutions/Villas/*.{png,jpg,jpeg,webp,avif,svg}",
  { eager: true, query: "?url", import: "default" }
);

const resolveImage = (name) => {
  const stem = (v) =>
    v.split("/").pop().replace(/\.[^.]+$/, "").toLowerCase();

  const key = Object.keys(local).find((k) => stem(k) === stem(name));
  return key ? local[key] : "";
};

export const includedHeading = {
  title: "What's included",
  description: "Bookings, payments and villa operations in one platform.",
};

export const panels = [
  {
    id: "booking-channels",
    label: "01 · Bookings",
    title: "Website & channel manager",
    image: resolveImage("VillaIncluded1"),
    steps: [
      { number: "01", text: "Accept direct bookings through your free website." },
      { number: "02", text: "Sync Airbnb and Booking.com automatically." },
      { number: "03", text: "Manage seasonal villa rates." },
    ],
    windows: [
      {
        title: "Website & booking engine",
        tag: "Example",
        fields: [
          { label: "Website", value: "Included free" },
          { label: "Direct bookings", value: "0% commission" },
        ],
        lines: [
          { label: "Seasonal rates", value: "Rate Manager live", tone: "green" },
        ],
      },
      {
        title: "Channel manager",
        tag: "Example",
        lines: [
          { label: "Airbnb & Booking.com", value: "Connected", tone: "green" },
          { label: "Availability", value: "Auto-updated", tone: "lime" },
        ],
      },
    ],
  },
  {
    id: "payments-housekeeping",
    label: "02 · Operations",
    title: "Payments & housekeeping",
    image: resolveImage("VillaIncluded2"),
    steps: [
      { number: "01", text: "Track guest deposits and balances." },
      { number: "02", text: "Schedule cleaning between stays." },
      { number: "03", text: "Keep villas ready for check-in." },
    ],
    windows: [
      {
        title: "Payments & balances",
        tag: "Example",
        fields: [
          { label: "Deposit", value: "Recorded" },
          { label: "Balance", value: "Tracked" },
        ],
        lines: [
          { label: "Payment status", value: "Up to date", tone: "green" },
        ],
      },
      {
        title: "Housekeeping board",
        tag: "Example",
        lines: [
          { label: "Cleaning", value: "Scheduled", tone: "lime" },
          { label: "Villa readiness", value: "Ready", tone: "green" },
        ],
        stages: ["Check-out", "Cleaning", "Ready"],
        active: 2,
      },
    ],
  },
  {
    id: "mobile-switcher",
    label: "03 · Portfolio",
    title: "Mobile app & switcher",
    image: resolveImage("VillaIncluded3"),
    steps: [
      { number: "01", text: "Manage bookings from your phone." },
      { number: "02", text: "Switch between multiple villas easily." },
      { number: "03", text: "Monitor your entire portfolio." },
    ],
    windows: [
      {
        title: "SaaSBeds mobile app",
        tag: "Example",
        fields: [
          { label: "Access", value: "iOS & Android" },
          { label: "Login", value: "Single account" },
        ],
        lines: [
          { label: "Property switcher", value: "All villas linked", tone: "green" },
          { label: "Live bookings", value: "Synced on phone", tone: "lime" },
        ],
        stages: ["Villa A", "Villa B", "Portfolio"],
        active: 2,
      },
    ],
  },
];