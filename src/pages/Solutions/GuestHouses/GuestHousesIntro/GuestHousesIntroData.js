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
      `[GuestHousesIntro] Image not found: "${value}". Files found:`,
      Object.keys(local),
    );
  }
  return key ? local[key] : "";
};

export const showcase = {
  title: "Every booking on one calendar, built for owner-run stays",

  description:
    "Stop juggling notebooks, spreadsheets and separate OTA apps. See every booking on one calendar, sync your OTAs and take direct bookings, priced for small properties.",

  // Short labels matching the 6 core Guest House & B&B capabilities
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

  alt: "Guest house host welcoming guests at check-in",

  label: "Built for guest houses & B&Bs",

  caption: "Walk-ins, OTAs and breakfast stays on one calendar.",
};

export const guestHouseImage = {
  src: resolveImage("GuestHouseIntro2.webp"),

  alt: "Cozy guest house and bed and breakfast managed with SaaSBeds",
};

export const features = {
  title: "Why guest houses run on SaaSBeds",

  items: [
    {
      title: "One front desk calendar for every source",

      description:
        "Put every booking from Booking.com, Agoda, your website and walk-ins onto a single live calendar.",
    },

    {
      title: "Free website & B&B direct bookings",

      description:
        "Get a free website with the booking engine built in, and offer Bed & Breakfast meal plans in the Rate Manager.",
    },

    {
      title: "Phone access, cleaning & ready reports",

      description:
        "Manage stays from the SaaSBeds mobile app, track room housekeeping and view clear reports—with setup and training included.",
    },
  ],
};

/* Sample values filling the mock guest house overview card */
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
      title: "Booking.com & Agoda synced",
      detail: "10 rooms · zero double bookings",
      time: "Just now",
    },

    {
      title: "Room 04 · Bed & Breakfast ready",
      detail: "Housekeeping · clean for check-in",
      time: "3 min ago",
    },
  ],
};