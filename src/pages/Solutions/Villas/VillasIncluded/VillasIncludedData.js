const local = import.meta.glob(
  "../../../../assets/Solutions/Villas/*.{png,jpg,jpeg,webp,avif,svg}",
  { eager: true, query: "?url", import: "default" }
);

const resolveImage = (name) => {
  const stem = (v) => v.split("/").pop().replace(/\.[^.]+$/, "").toLowerCase();
  const key = Object.keys(local).find((k) => stem(k) === stem(name));
  return key ? local[key] : "";
};

// Illustrative preview and fictional example data, not live villa records.
export const includedHeading = {
  title: "What's included",
  description:
    "Direct bookings on a free website, channel sync, payments, housekeeping and mobile portfolio control in one login.",
};

export const panels = [
  {
    id: "booking-channels",
    label: "01 · Bookings & sync",
    title: "Website & channel manager",
    image: resolveImage("VillaIncluded1"),
    steps: [
      {
        number: "01",
        text: "Booking engine and free website — take direct bookings on your own villa website with seasonal rates.",
      },
      {
        number: "02",
        text: "Channel manager — sync Airbnb and Booking.com on one shared calendar without double bookings.",
      },
      {
        number: "03",
        text: "Seasonal Rate Manager — adjust peak and off-peak villa pricing in one rate table.",
      },
    ],
    windows: [
      {
        title: "Free website & booking engine",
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
        title: "Channel manager sync",
        tag: "Example",
        lines: [
          { label: "Airbnb & Booking.com", value: "One shared calendar", tone: "green" },
          { label: "Availability", value: "Auto-updated", tone: "lime" },
        ],
      },
    ],
  },
  {
    id: "payments-housekeeping",
    label: "02 · Stays & turnaround",
    title: "Payments & housekeeping",
    image: resolveImage("VillaIncluded2"),
    steps: [
      {
        number: "01",
        text: "Payments and balances — track deposits and outstanding guest balances per booking.",
      },
      {
        number: "02",
        text: "Housekeeping board — schedule cleaning between stays so every villa is ready before check-in.",
      },
      {
        number: "03",
        text: "Arrival readiness — keep check-in and check-out schedules clear across every stay.",
      },
    ],
    windows: [
      {
        title: "Payments & balances",
        tag: "Example",
        fields: [
          { label: "Deposit", value: "Recorded" },
          { label: "Balance", value: "Tracked per booking" },
        ],
        lines: [
          { label: "Payment status", value: "Up to date", tone: "green" },
        ],
      },
      {
        title: "Housekeeping board",
        tag: "Example",
        lines: [
          { label: "Between-stay clean", value: "Scheduled", tone: "lime" },
          { label: "Villa readiness", value: "Clean & verified", tone: "green" },
        ],
        stages: ["Check-out", "Cleaning", "Ready"],
        active: 2,
      },
    ],
  },
  {
    id: "mobile-switcher",
    label: "03 · Mobile & portfolio",
    title: "Mobile app & switcher",
    image: resolveImage("VillaIncluded3"),
    steps: [
      {
        number: "01",
        text: "Mobile app — manage your villa bookings, stays and daily schedule straight from your phone.",
      },
      {
        number: "02",
        text: "Property switcher — move between one villa or a whole portfolio from a single login.",
      },
      {
        number: "03",
        text: "Unified overview — monitor occupancy, arrivals and balances across every property.",
      },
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