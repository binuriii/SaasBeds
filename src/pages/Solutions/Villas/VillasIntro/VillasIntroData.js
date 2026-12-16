const local = import.meta.glob(
  "../../../../assets/Solutions/Villas/*.{png,jpg,jpeg,webp,avif,svg}",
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
      `[VillasIntro] Image not found: "${value}". Files found:`,
      Object.keys(local),
    );
  }

  return key ? local[key] : "";
};

export const showcase = {
  title: "One login for a single villa or a whole portfolio",

  description:
    "Take direct bookings on a free website, sync Airbnb and Booking.com, track payments and keep housekeeping on schedule.",

  // Short labels matching the 6 core villa capabilities
  tags: [
    "Booking engine",
    "Free website",
    "Channel manager",
    "Payments & balances",
    "Housekeeping",
    "Mobile app",
    "Property switcher",
  ],
};

export const teamImage = {
  src: resolveImage("VillaIntro1.webp"),

  alt: "Villa host managing direct bookings and guest stays",

  label: "Built for villa hosts & portfolios",

  caption: "Direct bookings, OTA sync and housekeeping in sync.",
};

export const villaImage = {
  src: resolveImage("VillaIntro2.webp"),

  alt: "Private villa property managed with SaaSBeds",
};

export const features = {
  title: "Why villas run on SaaSBeds",

  items: [
    {
      title: "Direct bookings & free website",

      description:
        "Sell your villa commission-free on your own included website with seasonal rates set in the Rate Manager.",
    },

    {
      title: "Airbnb & Booking.com on one calendar",

      description:
        "Sync availability and bookings across channels in real time so every stay lands on a single calendar.",
    },

    {
      title: "Deposits, cleaning & mobile control",

      description:
        "Track deposits and balances per booking, schedule cleaning between stays and switch villas from your phone.",
    },
  ],
};

/* Sample values that only fill the mock villa overview card. Edit freely. */
export const dashboard = {
  metrics: [
    { label: "Check-ins", value: "04", unit: "today" },
    { label: "Check-outs", value: "03", unit: "today" },
    { label: "Active villas", value: "06", unit: "portfolio" },
  ],

  occupancy: {
    label: "Portfolio occupancy",

    value: "88%",

    bars: 14,

    activeBars: 12,
  },

  alerts: [
    {
      title: "Airbnb & Booking.com synced",
      detail: "6 villas · one shared calendar",
      time: "Just now",
    },

    {
      title: "Oceanfront Villa marked ready",
      detail: "Housekeeping · deposit verified",
      time: "4 min ago",
    },
  ],
};