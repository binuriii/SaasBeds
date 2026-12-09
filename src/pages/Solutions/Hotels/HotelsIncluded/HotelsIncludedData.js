import frontDeskImage from "../../../../assets/Solutions/front-desk.webp";
import distributionImage from "../../../../assets/Solutions/distribution.webp";
import revenueImage from "../../../../assets/Solutions/revenue.webp";
import operationsImage from "../../../../assets/Solutions/operations.webp";

// Illustrative preview and fictional example data, not live hotel records.
// TODO: Replace the 3 step texts under each block with the exact copy from your Hotels document.
export const includedHeading = {
  title: "What's included",
  description:
    "Four core modules connecting front desk, distribution, revenue and daily hotel operations.",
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
        text: "Manage reservations, room assignments and group bookings from one view.",
      },
      {
        number: "02",
        text: "Speed up check-ins, check-outs and guest profile management at reception.",
      },
      {
        number: "03",
        text: "Handle folios, split bills and multi-currency payments without switching screens.",
      },
    ],
    windows: [
      {
        title: "Front desk",
        tag: "Example",
        fields: [
          { label: "Room", value: "Deluxe 204" },
          { label: "Guest", value: "Sample guest" },
        ],
        lines: [
          { label: "Check-in status", value: "Checked in", tone: "green" },
          { label: "Guest folio", value: "Open balance", tone: "lime" },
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
        text: "Sync rooms, rates and availability in real time across connected OTAs.",
      },
      {
        number: "02",
        text: "Capture commission-free reservations through a direct booking engine.",
      },
      {
        number: "03",
        text: "Prevent overbookings with automatic inventory updates on every channel.",
      },
    ],
    windows: [
      {
        title: "Channel manager",
        tag: "Example",
        fields: [
          { label: "Connected OTAs", value: "2-way sync" },
          { label: "Availability", value: "Live" },
        ],
        lines: [{ label: "Rate parity", value: "Synced", tone: "green" }],
      },
      {
        title: "Direct booking",
        tag: "Example",
        lines: [
          { label: "Booking engine", value: "Active", tone: "green" },
          { label: "Inventory update", value: "Instant", tone: "lime" },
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
        text: "Set up flexible rate plans, seasonal pricing and promotional packages.",
      },
      {
        number: "02",
        text: "Adjust room rates based on occupancy, demand and booking lead time.",
      },
      {
        number: "03",
        text: "Track ADR, RevPAR and daily pickup from live revenue dashboards.",
      },
    ],
    windows: [
      {
        title: "Rate & revenue",
        tag: "Example",
        fields: [
          { label: "Rate plan", value: "Best available" },
          { label: "Occupancy", value: "82%" },
        ],
        lines: [
          { label: "Dynamic rule", value: "Applied", tone: "green" },
          { label: "Weekend pricing", value: "Active", tone: "lime" },
        ],
        stages: ["Base rate", "Demand rule", "Published"],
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
        text: "Coordinate housekeeping room statuses in real time with reception.",
      },
      {
        number: "02",
        text: "Log maintenance requests and track room readiness before arrival.",
      },
      {
        number: "03",
        text: "Run daily night audits and shift handovers across hotel departments.",
      },
    ],
    windows: [
      {
        title: "Housekeeping",
        tag: "Example",
        lines: [
          { label: "Room 204", value: "Inspected", tone: "green" },
          { label: "Room 309", value: "In progress", tone: "lime" },
        ],
        stages: ["Dirty", "Cleaning", "Inspected"],
        active: 1,
      },
      {
        title: "Maintenance & audit",
        tag: "Example",
        lines: [
          { label: "Maintenance log", value: "Assigned" },
          { label: "Night audit", value: "Ready", tone: "green" },
        ],
      },
    ],
  },
];
