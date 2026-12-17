const local = import.meta.glob(
  "../../../../assets/Solutions/GuestHouses/*.{png,jpg,jpeg,webp,avif,svg}",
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

// Illustrative preview and fictional example data, not live guest house records.
export const includedHeading = {
  title: "What's included",
  description:
    "Front desk calendar, channel manager, booking engine with a free website, mobile app, housekeeping and reports in one simple system.",
};

export const panels = [
  {
    id: "calendar-channels",
    label: "01 · Calendar & OTAs",
    title: "Front desk calendar & channel manager",
    image: resolveImage("GuestHouseIncluded1"),
    steps: [
      {
        number: "01",
        text: "Front desk calendar — put every booking from OTAs, your website and walk-ins on one calendar.",
      },
      {
        number: "02",
        text: "Channel manager — list your guest house on Booking.com and Agoda with automatic availability sync.",
      },
      {
        number: "03",
        text: "Bed & breakfast meal plans — set room-only and breakfast rates easily in the Rate Manager.",
      },
    ],
    windows: [
      {
        title: "Front desk calendar",
        tag: "Example",
        fields: [
          { label: "Room 02", value: "Garden Double" },
          { label: "Meal plan", value: "Bed & Breakfast" },
        ],
        lines: [
          {
            label: "Walk-in & website stays",
            value: "On one grid",
            tone: "green",
          },
        ],
      },
      {
        title: "Channel manager sync",
        tag: "Example",
        lines: [
          { label: "Booking.com & Agoda", value: "Connected", tone: "green" },
          { label: "Room availability", value: "Auto-updated", tone: "lime" },
        ],
      },
    ],
  },
  {
    id: "booking-mobile",
    label: "02 · Direct & mobile",
    title: "Free website, booking engine & mobile app",
    image: resolveImage("GuestHouseIncluded2"),
    steps: [
      {
        number: "01",
        text: "Booking engine and free website — get a website with the booking engine built in for direct bookings.",
      },
      {
        number: "02",
        text: "Mobile app — check bookings, arrivals and daily performance from your phone on iOS and Android.",
      },
      {
        number: "03",
        text: "Setup and training included — get started quickly with no technical skills required.",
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
          {
            label: "Online availability",
            value: "Live from calendar",
            tone: "green",
          },
        ],
      },
      {
        title: "SaaSBeds mobile app",
        tag: "Example",
        lines: [
          {
            label: "Today's arrivals & stays",
            value: "On your phone",
            tone: "lime",
          },
          { label: "iOS & Android", value: "Synced live", tone: "green" },
        ],
      },
    ],
  },
  {
    id: "housekeeping-reports",
    label: "03 · Daily operations",
    title: "Housekeeping & reports",
    image: resolveImage("GuestHouseIncluded3"),
    steps: [
      {
        number: "01",
        text: "Housekeeping — keep room cleaning on schedule between check-outs and arriving guests.",
      },
      {
        number: "02",
        text: "Reports — check occupancy, arrivals, payments and revenue in ready-made reports.",
      },
      {
        number: "03",
        text: "Room-based pricing — priced affordably for small properties with room to grow later.",
      },
    ],
    windows: [
      {
        title: "Housekeeping & reports",
        tag: "Example",
        fields: [
          { label: "Room status", value: "Clean · Ready" },
          { label: "Pricing", value: "By number of rooms" },
        ],
        lines: [
          {
            label: "Occupancy & revenue reports",
            value: "Ready-made",
            tone: "green",
          },
          { label: "Export & filters", value: "Included", tone: "lime" },
        ],
        stages: ["Dirty", "Cleaning", "Ready"],
        active: 2,
      },
    ],
  },
];
