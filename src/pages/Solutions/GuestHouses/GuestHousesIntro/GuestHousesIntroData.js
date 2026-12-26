const local = import.meta.glob(
  "../../../../assets/Solutions/GuestHouses/*.{png,jpg,jpeg,webp,avif,svg}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const isRemote = (v) => /^(https?:)?\/\//i.test(v) || /^(data|blob):/i.test(v);

const stem = (path) =>
  path.split("/").pop().replace(/\.[^.]+$/, "").toLowerCase();

const resolveImage = (value) => {
  if (!value) return "";
  if (isRemote(value)) return value;

  if (value.startsWith("/")) {
    return `${import.meta.env.BASE_URL}${value.slice(1)}`;
  }

  const key = Object.keys(local).find((k) => stem(k) === stem(value));

  if (!key && import.meta.env.DEV) {
    console.warn(`[GuestHousesIntro] Image not found: "${value}"`);
  }

  return key ? local[key] : "";
};

export const showcase = {
  title: "Every booking in one place",

  description: "Manage bookings, guests and daily operations with ease.",

  tags: [
    "Front desk calendar",
    "Channel manager",
    "Booking engine",
    "Free website",
    "Mobile app",
    "Housekeeping",
    "Reports",
  ],
};

export const teamImage = {
  src: resolveImage("GuestHouseIntro1.webp"),
  alt: "Guest house host welcoming guests",
  label: "Built for guest houses",
  caption: "Bookings and stays, simplified.",
};

export const guestHouseImage = {
  src: resolveImage("GuestHouseIntro2.webp"),
  alt: "Guest house managed with SaaSBeds",
};

export const features = {
  title: "Why guest houses choose SaaSBeds",

  items: [
    {
      title: "One booking calendar",
      description: "Manage OTA, website and walk-in bookings together.",
    },
    {
      title: "Free website & direct bookings",
      description: "Accept direct bookings and manage breakfast rates.",
    },
    {
      title: "Simplified daily operations",
      description: "Manage housekeeping, reports and bookings from your phone.",
    },
  ],
};

export const dashboard = {
  metrics: [
    { label: "Check-ins", value: "05", unit: "today" },
    { label: "Breakfasts", value: "12", unit: "guests" },
    { label: "Occupied", value: "08", unit: "rooms" },
  ],

  occupancy: {
    label: "Guest house occupancy",
    value: "80%",
    bars: 14,
    activeBars: 11,
  },

  alerts: [
    {
      title: "Channels synced",
      detail: "10 rooms · one calendar",
      time: "Just now",
    },
    {
      title: "Room 04 ready",
      detail: "Housekeeping completed",
      time: "3 min ago",
    },
  ],
};