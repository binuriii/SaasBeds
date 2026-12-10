import frontDeskImage from "../../../../assets/Solutions/Hotels/front-desk.webp";
import distributionImage from "../../../../assets/Solutions/Hotels/distribution.webp";
import revenueImage from "../../../../assets/Solutions/Hotels/revenue.webp";
import operationsImage from "../../../../assets/Solutions/Hotels/operations.webp";

// Illustrative preview and fictional example data, not live hotel records.
export const includedHeading = {
  title: "What's included",
  description:
    "Front desk, distribution, revenue and daily operations in one console, with every figure in LKR and USD.",
};

export const panels = [
  {
    id: "front-desk",
    label: "01 · Core module",
    title: "Front desk",
    image: frontDeskImage,
    steps: [
      {
        number: "01",
        text: "Tape chart calendar — room-by-room week, month and date-range views.",
      },
      {
        number: "02",
        text: "Bookings by source — track front desk, website, OTA and tour operator reservations.",
      },
      {
        number: "03",
        text: "Guest profiles — keep contact details and full stay history in one place.",
      },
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
          { label: "Balance (LKR / USD)", value: "Tracked live", tone: "lime" },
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
      {
        number: "01",
        text: "Channel manager with daily CM Rate — adjust OTA prices day by day without disturbing direct rates.",
      },
      {
        number: "02",
        text: "Booking engine — take commission-free direct bookings straight onto your front desk calendar.",
      },
      {
        number: "03",
        text: "Free website — manage themes, FAQs, reviews and live availability from the same console.",
      },
    ],
    windows: [
      {
        title: "Channel manager · CM Rate",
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
          { label: "Free hotel website", value: "Included", tone: "lime" },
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
      {
        number: "01",
        text: "Seasonal Rate Manager — set single, double and triple rates by meal plan in LKR and USD.",
      },
      {
        number: "02",
        text: "Tour operator panel — track agent profiles, agreed discounts, bookings and outstanding balances.",
      },
      {
        number: "03",
        text: "Packages and offers — sell bundled stays with separate local and foreign pricing.",
      },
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
          { label: "Seasonal rate table", value: "Published", tone: "green" },
          {
            label: "Packages & offers",
            value: "Local & foreign",
            tone: "lime",
          },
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
      {
        number: "01",
        text: "Housekeeping board — live Clean, Dirty and In Progress statuses shared with reception.",
      },
      {
        number: "02",
        text: "Guided night audit — close check-outs, check-ins, outlet bills and rate checks step by step.",
      },
      {
        number: "03",
        text: "Restaurant POS — send orders to the kitchen and post in-house dining bills straight to the guest folio.",
      },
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
          { label: "Restaurant POS bill", value: "Posted to folio" },
          {
            label: "Guided night audit",
            value: "Ready to close",
            tone: "green",
          },
        ],
      },
    ],
  },
];
