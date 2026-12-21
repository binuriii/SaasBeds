const local = import.meta.glob(
  "../../../../assets/Solutions/SwitchHotelSoftware/*.{png,jpg,jpeg,webp,avif,svg}",
  { eager: true, query: "?url", import: "default" },
);

const resolveImage = (name) => {
  const stem = (v) =>
    v.split("/").pop().replace(/\.[^.]+$/, "").toLowerCase();
  const key = Object.keys(local).find((k) => stem(k) === stem(name));
  return key ? local[key] : "";
};

// Illustrative preview and fictional example data, not live migration records.
export const switchHeading = {
  title: "Five Steps to Switch Hotel Systems",
  description:
    "Move rooms, rates, bookings and guest records with guided setup, training and go-live support.",
};

export const panels = [
  {
    id: "review-configure",
    label: "Steps 01 – 02 · Setup",
    title: "Review & Configure Your Property",
    image: resolveImage("SwitchStep1"),
    steps: [
      {
        number: "01",
        text: "Review room types, rates, tour operators and OTA connections.",
      },
      {
        number: "02",
        text: "Set up rooms, seasonal rates and connect your booking channels.",
      },
    ],
    windows: [
      {
        title: "Step 01 · Setup Review",
        tag: "Example",
        fields: [
          { label: "Room types & rates", value: "Mapped & verified" },
          { label: "OTA listings", value: "Kept active" },
        ],
        lines: [
          {
            label: "Tour operators & discounts",
            value: "Configured",
            tone: "green",
          },
        ],
      },
      {
        title: "Step 02 · Channel Sync",
        tag: "Example",
        lines: [
          {
            label: "Booking.com, Agoda & Expedia",
            value: "Connected",
            tone: "green",
          },
          {
            label: "Rate Manager & CM Rate",
            value: "LKR & USD ready",
            tone: "lime",
          },
        ],
      },
    ],
  },
  {
    id: "import-train",
    label: "Steps 03 – 04 · Data & training",
    title: "Import Bookings & Train Staff",
    image: resolveImage("SwitchStep2"),
    steps: [
      {
        number: "03",
        text: "Import upcoming bookings and guest records into your SaaSBeds calendar.",
      },
      {
        number: "04",
        text: "Train front desk, housekeeping, restaurant and accounts teams.",
      },
    ],
    windows: [
      {
        title: "Step 03 · Data Import",
        tag: "Example",
        fields: [
          { label: "Future stays", value: "Imported" },
          { label: "Guest records", value: "Transferred" },
        ],
        lines: [
          {
            label: "Side-by-side verification",
            value: "Verified",
            tone: "green",
          },
        ],
        stages: ["Exported", "Verified", "On calendar"],
        active: 2,
      },
      {
        title: "Step 04 · Staff Training",
        tag: "Example",
        lines: [
          {
            label: "Team training",
            value: "On site or online",
            tone: "green",
          },
          { label: "Guides & FAQs", value: "Included", tone: "lime" },
        ],
      },
    ],
  },
  {
    id: "golive-support",
    label: "Step 05 · Launch & support",
    title: "Go Live with Local Support",
    image: resolveImage("SwitchStep3"),
    steps: [
      {
        number: "05",
        text: "Run both systems side by side, then switch with our Colombo team.",
      },
      {
        number: "06",
        text: "Get ongoing help from our local support team on 0112 000 562.",
      },
    ],
    windows: [
      {
        title: "Step 05 · Go-Live Checklist",
        tag: "Example",
        fields: [
          { label: "Transition", value: "Side by side" },
          { label: "Local support", value: "Colombo · 0112 000 562" },
        ],
        lines: [
          { label: "Calendar & OTA sync", value: "Active", tone: "green" },
          {
            label: "Onboarding team",
            value: "Available",
            tone: "lime",
          },
        ],
        stages: ["Configured", "Trained", "Live"],
        active: 2,
      },
    ],
  },
];