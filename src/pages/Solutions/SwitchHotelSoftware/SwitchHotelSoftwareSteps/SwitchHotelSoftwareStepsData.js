const local = import.meta.glob(
  "../../../../assets/Solutions/SwitchHotelSoftware/*.{png,jpg,jpeg,webp,avif,svg}",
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

// Illustrative preview and fictional example data, not live hotel migration records.
export const switchHeading = {
  title: "Five steps to a smooth switch",
  description:
    "How our team moves your rooms, rates, future bookings, tour operators and guest records across while running side by side until go-live.",
};

export const panels = [
  {
    id: "review-configure",
    label: "Steps 01 – 02 · Setup & channels",
    title: "Review setup & configure rooms, rates and channels",
    image: resolveImage("SwitchStep1"),
    steps: [
      {
        number: "01",
        text: "Review your current setup — we audit your room types, rate plans, tour operator contracts and connected OTAs.",
      },
      {
        number: "02",
        text: "Configure rooms, rates and channels — set up rooms in Room Manager, seasonal direct rates in Rate Manager, and connect OTAs without losing your listings.",
      },
    ],
    windows: [
      {
        title: "Step 01 · Current setup review",
        tag: "Example",
        fields: [
          { label: "Room types & rates", value: "Mapped & verified" },
          { label: "OTA listings", value: "Kept active" },
        ],
        lines: [
          {
            label: "Tour operator profiles & discounts",
            value: "Configured",
            tone: "green",
          },
        ],
      },
      {
        title: "Step 02 · Channel & rate sync",
        tag: "Example",
        lines: [
          {
            label: "Booking.com, Agoda & Expedia",
            value: "Moved to SaaSBeds",
            tone: "green",
          },
          {
            label: "Rate Manager & CM Rate",
            value: "Ready in LKR & USD",
            tone: "lime",
          },
        ],
      },
    ],
  },
  {
    id: "import-train",
    label: "Steps 03 – 04 · Data & training",
    title: "Import future bookings and train your team",
    image: resolveImage("SwitchStep2"),
    steps: [
      {
        number: "03",
        text: "Import future bookings and guests — move every upcoming reservation and guest record onto your SaaSBeds calendar before go-live.",
      },
      {
        number: "04",
        text: "Train staff — hands-on training on site or online for front desk, housekeeping, restaurant and accounts.",
      },
    ],
    windows: [
      {
        title: "Step 03 · Future bookings & guest import",
        tag: "Example",
        fields: [
          { label: "Future stays", value: "Imported to calendar" },
          { label: "Guest records", value: "Transferred" },
        ],
        lines: [
          {
            label: "Side-by-side verification",
            value: "Zero bookings lost",
            tone: "green",
          },
        ],
        stages: ["Exported", "Verified", "On calendar"],
        active: 2,
      },
      {
        title: "Step 04 · Staff training",
        tag: "Example",
        lines: [
          {
            label: "Front desk, HK & night audit",
            value: "On site or online",
            tone: "green",
          },
          { label: "Guides, videos & FAQs", value: "Included", tone: "lime" },
        ],
      },
    ],
  },
  {
    id: "golive-support",
    label: "Step 05 · Launch & support",
    title: "Go live with local support on hand",
    image: resolveImage("SwitchStep3"),
    steps: [
      {
        number: "05",
        text: "Go live with support on hand — run both systems side by side until you are ready, then switch over with the SaaSBeds team in Colombo backing you up.",
      },
      {
        number: "06",
        text: "Ongoing Colombo support — reach our local support team anytime on 0112 000 562 after go-live.",
      },
    ],
    windows: [
      {
        title: "Step 05 · Go-live checklist",
        tag: "Example",
        fields: [
          { label: "Transition mode", value: "Side by side" },
          { label: "Local support", value: "Colombo · 0112 000 562" },
        ],
        lines: [
          { label: "Live calendar & OTA sync", value: "Active", tone: "green" },
          {
            label: "Dedicated onboarding team",
            value: "On hand",
            tone: "lime",
          },
        ],
        stages: ["Configured", "Trained", "Live"],
        active: 2,
      },
    ],
  },
];
