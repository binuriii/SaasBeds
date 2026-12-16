const local = import.meta.glob(
  "../../../../assets/HomeRentals/*.{png,jpg,jpeg,webp,avif,svg}",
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
    "Calendar, channel manager, booking engine, payments, housekeeping and mobile app for private homes and bungalows.",
};

export const panels = [
  {
    id: "calendar-channels",
    label: "01 · Calendar & OTAs",
    title: "Calendar & channel manager",
    image: resolveImage("HomeRentalIncluded1"),
    steps: [
      {
        number: "01",
        text: "Calendar — keep all bookings from OTAs, your own website and direct enquiries on one shared calendar.",
      },
      {
        number: "02",
        text: "Channel manager — sync availability and daily rates across Booking.com, Airbnb and other sites to prevent double bookings.",
      },
    ],
    windows: [
      {
        title: "Shared home calendar",
        tag: "Example",
        fields: [
          { label: "Property", value: "Hillside Bungalow" },
          { label: "Sync", value: "OTAs + Direct site" },
        ],
        lines: [
          {
            label: "Double-booking protection",
            value: "Active",
            tone: "green",
          },
        ],
      },
    ],
  },
  {
    id: "booking-payments",
    label: "02 · Direct bookings & payments",
    title: "Booking engine & payments",
    image: resolveImage("HomeRentalIncluded2"),
    steps: [
      {
        number: "01",
        text: "Booking engine — take commission-free direct bookings on your included website with LKR and USD rates.",
      },
      {
        number: "02",
        text: "Payments — record deposits, payments and outstanding balances per booking in both currencies.",
      },
    ],
    windows: [
      {
        title: "Booking engine & payments",
        tag: "Example",
        fields: [
          { label: "Website", value: "Included free" },
          { label: "Balances", value: "Tracked per stay" },
        ],
        lines: [
          {
            label: "Direct website booking",
            value: "0% commission",
            tone: "green",
          },
          { label: "LKR & USD ledger", value: "Up to date", tone: "lime" },
        ],
      },
    ],
  },
  {
    id: "housekeeping-mobile",
    label: "03 · Cleaning & remote control",
    title: "Housekeeping & mobile app",
    image: resolveImage("HomeRentalIncluded3"),
    steps: [
      {
        number: "01",
        text: "Housekeeping — arrange cleaning between stays on the housekeeping board and give your caretaker limited user permissions.",
      },
      {
        number: "02",
        text: "Mobile app — manage your rental home from anywhere on iOS and Android, even while abroad.",
      },
    ],
    windows: [
      {
        title: "Housekeeping & mobile app",
        tag: "Example",
        fields: [
          { label: "Caretaker access", value: "Role-limited" },
          { label: "Cloud access", value: "iOS, Android & Web" },
        ],
        lines: [
          {
            label: "Cleaning status",
            value: "Updated by caretaker",
            tone: "green",
          },
          { label: "Remote owner alerts", value: "Instant", tone: "lime" },
        ],
        stages: ["Check-out", "Cleaning", "Guest ready"],
        active: 2,
      },
    ],
  },
];
