const local = import.meta.glob(
  "../../../../assets/Solutions/Villas/*.{png,jpg,jpeg,webp,avif,svg}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const isRemote = (v) => /^(https?:)?\/\//i.test(v) || /^(data|blob):/i.test(v);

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
    console.warn(`[VillasIntro] Image not found: "${value}"`);
  }

  return key ? local[key] : "";
};

export const showcase = {
  title: "Everything your villa needs in one place",

  description: "Manage bookings, guests and daily operations with ease.",

  tags: [
    "Booking engine",
    "Free website",
    "Channel manager",
    "Payments",
    "Housekeeping",
    "Mobile app",
    "Property switcher",
  ],
};

export const teamImage = {
  src: resolveImage("VillaIntro1.webp"),
  alt: "Villa host managing bookings",
  label: "Built for villa hosts",
  caption: "Bookings and operations, simplified.",
};

export const villaImage = {
  src: resolveImage("VillaIntro2.webp"),
  alt: "Private villa managed with SaaSBeds",
};

export const features = {
  title: "Why villas choose SaaSBeds",

  items: [
    {
      title: "Direct bookings",
      description: "Get commission-free bookings through your own website.",
    },
    {
      title: "OTA synchronisation",
      description: "Sync Airbnb and Booking.com in real time.",
    },
    {
      title: "Simplified operations",
      description: "Manage payments, cleaning and multiple villas easily.",
    },
  ],
};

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
      title: "Channels synced",
      detail: "6 villas · one calendar",
      time: "Just now",
    },
    {
      title: "Villa ready",
      detail: "Housekeeping completed",
      time: "4 min ago",
    },
  ],
};