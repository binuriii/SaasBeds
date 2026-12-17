const local = import.meta.glob(
  "../../../../assets/Solutions/UrbanRentals/*.{png,jpg,jpeg,webp,avif,svg}",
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

// Illustrative preview and fictional example data, not live urban rental records.
export const includedHeading = {
  title: "What's included",
  description:
    "CM Rate daily pricing, bulk updates, OTA booking register and alerts, booking engine, housekeeping and reports in one console.",
};

export const panels = [
  {
    id: "cmrate-bulk",
    label: "01 · Dynamic city pricing",
    title: "CM Rate daily pricing & bulk updates",
    image: resolveImage("UrbanRentalIncluded1"),
    steps: [
      {
        number: "01",
        text: "CM Rate daily pricing — adjust apartment prices day by day for city events, weekday demand and weekends.",
      },
      {
        number: "02",
        text: "Bulk updates — select any date range in the rate calendar and update multiple dates in one action.",
      },
      {
        number: "03",
        text: "Rate Change Report — keep a complete history of every price adjustment across your apartments.",
      },
    ],
    windows: [
      {
        title: "CM Rate daily calendar",
        tag: "Example",
        fields: [
          { label: "Weekday rate", value: "USD 85 / night" },
          { label: "Weekend / Event", value: "USD 115 / night" },
        ],
        lines: [
          {
            label: "Bulk date-range update",
            value: "Applied in 1 click",
            tone: "green",
          },
        ],
      },
      {
        title: "Multi-unit apartment setup",
        tag: "Example",
        lines: [
          {
            label: "Studio & 1-Bed units",
            value: "Managed in one building",
            tone: "lime",
          },
          { label: "OTA extranet sync", value: "Automatic", tone: "green" },
        ],
      },
    ],
  },
  {
    id: "alerts-booking",
    label: "02 · Instant bookings",
    title: "OTA booking register, alerts & booking engine",
    image: resolveImage("UrbanRentalIncluded2"),
    steps: [
      {
        number: "01",
        text: "OTA booking register and alerts — see every OTA booking by channel the moment it arrives without extra logins.",
      },
      {
        number: "02",
        text: "Booking engine — take commission-free direct bookings on your own website with live availability.",
      },
      {
        number: "03",
        text: "Split stays — track bookings split across apartment units or rate plans cleanly.",
      },
    ],
    windows: [
      {
        title: "OTA booking register & alerts",
        tag: "Example",
        fields: [
          { label: "Channel", value: "Booking.com · Agoda" },
          { label: "Booking alert", value: "Instant notification" },
        ],
        lines: [
          {
            label: "Direct website booking engine",
            value: "0% commission",
            tone: "green",
          },
          { label: "Front desk calendar", value: "Updated live", tone: "lime" },
        ],
      },
    ],
  },
  {
    id: "housekeeping-reports",
    label: "03 · Same-day turnovers",
    title: "Housekeeping & monthly reports",
    image: resolveImage("UrbanRentalIncluded3"),
    steps: [
      {
        number: "01",
        text: "Housekeeping — use the live board with priorities so same-day check-in apartments are cleaned first.",
      },
      {
        number: "02",
        text: "Reports — check monthly occupancy, revenue by booking source and OTA performance with filters and export.",
      },
      {
        number: "03",
        text: "Mobile app — stay on top of short-stay arrivals and apartment readiness from your phone.",
      },
    ],
    windows: [
      {
        title: "Housekeeping & reports",
        tag: "Example",
        fields: [
          { label: "Unit 4B priority", value: "Same-day arrival" },
          { label: "Monthly view", value: "Occupancy & ADR" },
        ],
        lines: [
          {
            label: "Revenue by Booking Source",
            value: "Ready-made",
            tone: "green",
          },
          {
            label: "OTA Performance report",
            value: "Exportable",
            tone: "lime",
          },
        ],
        stages: ["Check-out", "Priority clean", "Ready"],
        active: 2,
      },
    ],
  },
];
