const local = import.meta.glob(
  "../../../../assets/Solutions/GuestHouses/*.{png,jpg,jpeg,webp,avif,svg}",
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
  description: "Everything your guest house needs in one simple platform.",
};

export const panels = [
  {
    id: "calendar-channels",
    label: "01 · Bookings",
    title: "Calendar & channel manager",
    image: resolveImage("GuestHouseIncluded1"),
    steps: [
      { number: "01", text: "Manage all bookings in one calendar." },
      { number: "02", text: "Sync Booking.com and Agoda automatically." },
      { number: "03", text: "Manage room and breakfast rates." },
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
          { label: "Bookings", value: "One calendar", tone: "green" },
        ],
      },
      {
        title: "Channel manager",
        tag: "Example",
        lines: [
          { label: "Booking.com & Agoda", value: "Connected", tone: "green" },
          { label: "Availability", value: "Auto-updated", tone: "lime" },
        ],
      },
    ],
  },
  {
    id: "booking-mobile",
    label: "02 · Direct bookings",
    title: "Website & mobile app",
    image: resolveImage("GuestHouseIncluded2"),
    steps: [
      { number: "01", text: "Get direct bookings through your free website." },
      { number: "02", text: "Manage bookings from your phone." },
      { number: "03", text: "Get setup and training support." },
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
          { label: "Availability", value: "Live sync", tone: "green" },
        ],
      },
      {
        title: "SaaSBeds mobile app",
        tag: "Example",
        lines: [
          { label: "Daily bookings", value: "On your phone", tone: "lime" },
          { label: "iOS & Android", value: "Supported", tone: "green" },
        ],
      },
    ],
  },
  {
    id: "housekeeping-reports",
    label: "03 · Operations",
    title: "Housekeeping & reports",
    image: resolveImage("GuestHouseIncluded3"),
    steps: [
      { number: "01", text: "Track room cleaning and readiness." },
      { number: "02", text: "Monitor occupancy and revenue." },
      { number: "03", text: "Choose pricing based on your rooms." },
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
          { label: "Occupancy & revenue", value: "Ready-made reports", tone: "green" },
          { label: "Export & filters", value: "Included", tone: "lime" },
        ],
        stages: ["Dirty", "Cleaning", "Ready"],
        active: 2,
      },
    ],
  },
];