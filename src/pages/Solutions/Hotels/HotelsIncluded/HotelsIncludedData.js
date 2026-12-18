import frontDeskImage from "../../../../assets/Solutions/Hotels/front-desk.webp";
import distributionImage from "../../../../assets/Solutions/Hotels/distribution.webp";
import revenueImage from "../../../../assets/Solutions/Hotels/revenue.webp";
import operationsImage from "../../../../assets/Solutions/Hotels/operations.webp";

export const includedHeading = {
  title: "What's included",
  description: "Everything your hotel needs in one platform.",
};

export const panels = [
  {
    id: "front-desk",
    label: "01 · Core module",
    title: "Front desk",
    image: frontDeskImage,
    steps: [
      { number: "01", text: "Manage room bookings with a live calendar." },
      { number: "02", text: "Track reservations from every channel." },
      { number: "03", text: "Manage guest profiles and stay history." },
    ],
    windows: [
      {
        title: "Tape chart calendar",
        tag: "Example",
        fields: [
          { label: "Room", value: "Deluxe 204" },
          { label: "Source", value: "Direct website" },
        ],
        lines: [
          { label: "Guest profile", value: "Repeat guest", tone: "green" },
          { label: "Balance", value: "Tracked live", tone: "lime" },
        ],
      },
    ],
  },
  {
    id: "distribution",
    label: "02 · Core module",
    title: "Distribution",
    image: distributionImage,
    steps: [
      { number: "01", text: "Sync OTA rates and availability." },
      { number: "02", text: "Accept commission-free direct bookings." },
      { number: "03", text: "Manage your hotel website in one place." },
    ],
    windows: [
      {
        title: "Channel manager",
        tag: "Example",
        fields: [
          { label: "OTA rates", value: "Daily CM Rate" },
          { label: "Inventory", value: "Live sync" },
        ],
        lines: [
          { label: "OTA booking register", value: "Connected", tone: "green" },
        ],
      },
      {
        title: "Booking engine & website",
        tag: "Example",
        lines: [
          { label: "Direct bookings", value: "0% commission", tone: "green" },
          { label: "Hotel website", value: "Included", tone: "lime" },
        ],
      },
    ],
  },
  {
    id: "revenue",
    label: "03 · Core module",
    title: "Revenue",
    image: revenueImage,
    steps: [
      { number: "01", text: "Set seasonal rates in LKR and USD." },
      { number: "02", text: "Manage tour operators and agent bookings." },
      { number: "03", text: "Create packages and special offers." },
    ],
    windows: [
      {
        title: "Rate Manager & B2B",
        tag: "Example",
        fields: [
          { label: "Direct rates", value: "LKR & USD" },
          { label: "Tour operators", value: "Panel active" },
        ],
        lines: [
          { label: "Seasonal rates", value: "Published", tone: "green" },
          { label: "Packages", value: "Local & foreign", tone: "lime" },
        ],
        stages: ["Season", "Meal plan", "Published"],
        active: 2,
      },
    ],
  },
  {
    id: "operations",
    label: "04 · Core module",
    title: "Operations",
    image: operationsImage,
    steps: [
      { number: "01", text: "Track live housekeeping statuses." },
      { number: "02", text: "Simplify daily night audits." },
      { number: "03", text: "Manage restaurant orders and guest bills." },
    ],
    windows: [
      {
        title: "Housekeeping board",
        tag: "Example",
        lines: [
          { label: "Room 204", value: "Clean", tone: "green" },
          { label: "Room 309", value: "In progress", tone: "lime" },
        ],
        stages: ["Dirty", "In progress", "Clean"],
        active: 1,
      },
      {
        title: "Night audit & POS",
        tag: "Example",
        lines: [
          { label: "Restaurant POS", value: "Posted to folio" },
          { label: "Night audit", value: "Ready to close", tone: "green" },
        ],
      },
    ],
  },
];