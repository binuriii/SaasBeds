const local = import.meta.glob(
  "../../../../assets/Hotels/*.{png,jpg,jpeg,webp,avif,svg}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

// Supports local images, external URLs and public paths
const isRemote = (v) => /^(https?:)?\/\//i.test(v) || /^(data|blob):/i.test(v);

// Matches by file name only, ignoring extension and letter case
const stem = (path) =>
  path
    .split("/")
    .pop()
    .replace(/\.[^.]+$/, "")
    .toLowerCase();

const resolveImage = (value) => {
  if (!value) return "";

  if (isRemote(value)) return value;

  if (value.startsWith("/")) {
    return `${import.meta.env.BASE_URL}${value.slice(1)}`;
  }

  const key = Object.keys(local).find((k) => stem(k) === stem(value));

  if (!key && import.meta.env.DEV) {
    console.warn(
      `[HotelsIntro] Image not found: "${value}". Files found:`,
      Object.keys(local),
    );
  }

  return key ? local[key] : "";
};

export const showcase = {
  title: "One workspace for every hotel department",

  description:
    "Connect front desk, OTA channels, revenue control and daily operations in a single platform built for busy hotel teams.",

  // Short labels matching the core hotel capabilities
  tags: [
    "Front desk",
    "Distribution",
    "Revenue",
    "Operations",
    "27 Reports",
    "AI Receptionist",
  ],
};

export const teamImage = {
  src: resolveImage("HotelIntro1.webp"),

  alt: "Hotel front desk staff managing check-ins",

  label: "Built for everyday hotel teams",

  caption: "Reception, housekeeping and management in sync.",
};

export const hotelImage = {
  src: resolveImage("HotelIntro2.webp"),

  alt: "Modern hotel property managed with SaaSBeds",
};

export const features = {
  title: "Why hotels run on SaaSBeds",

  items: [
    {
      title: "Front desk & housekeeping in sync",

      description:
        "Keep check-ins, guest folios and live room statuses connected without calling across departments.",
    },

    {
      title: "Live OTA & direct channel control",

      description:
        "Update rooms and rates across booking channels in real time to prevent overbookings.",
    },

    {
      title: "Clear numbers every day",

      description:
        "Track occupancy, daily revenue and 27 built-in reports from one place instead of spreadsheets.",
    },
  ],
};

/* Sample values that only fill the mock hotel overview card. Edit freely. */
export const dashboard = {
  metrics: [
    { label: "Arrivals", value: "18", unit: "today" },
    { label: "Departures", value: "14", unit: "today" },
    { label: "In-house", value: "42", unit: "rooms" },
  ],

  occupancy: {
    label: "Occupancy today",

    value: "84%",

    bars: 14,

    activeBars: 12,
  },

  alerts: [
    {
      title: "OTA & direct rates synced",
      detail: "12 room types · zero overbookings",
      time: "Just now",
    },

    {
      title: "Room 204 marked inspected",
      detail: "Housekeeping · ready for check-in",
      time: "2 min ago",
    },
  ],
};
