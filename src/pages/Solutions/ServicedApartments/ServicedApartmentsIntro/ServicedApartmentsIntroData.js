const local = import.meta.glob(
  "../../../../assets/Solutions/ServicedApartments/*.{png,jpg,jpeg,webp,avif,svg}",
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
    console.warn(`[ServicedApartmentsIntro] Image not found: "${value}"`);
  }

  return key ? local[key] : "";
};

export const showcase = {
  title: "All apartment stays in one place",

  description: "Manage bookings, payments and housekeeping with ease.",

  tags: [
    "Front desk calendar",
    "Payments",
    "Housekeeping",
    "Guest profiles",
    "Reports",
    "Mobile app",
  ],
};

export const teamImage = {
  src: resolveImage("ServicedAptIntro1.webp"),
  alt: "Serviced apartment operations team",
  label: "Built for serviced apartments",
  caption: "Bookings and operations, simplified.",
};

export const servicedAptImage = {
  src: resolveImage("ServicedAptIntro2.webp"),
  alt: "Modern serviced apartment interior",
};

export const features = {
  title: "Why serviced apartments choose SaaSBeds",

  items: [
    {
      title: "Short & long stays",
      description: "Manage all apartment bookings in one calendar.",
    },
    {
      title: "Payments & balances",
      description: "Track deposits and payments in LKR and USD.",
    },
    {
      title: "Simplified operations",
      description: "Manage housekeeping, guests and multiple buildings.",
    },
  ],
};

export const dashboard = {
  metrics: [
    { label: "In-house", value: "32", unit: "units" },
    { label: "Long stays", value: "19", unit: "active" },
    { label: "Cleanings", value: "08", unit: "today" },
  ],

  occupancy: {
    label: "Apartment occupancy",
    value: "91%",
    bars: 14,
    activeBars: 13,
  },

  alerts: [
    {
      title: "Unit 7A · Payment updated",
      detail: "Extended stay · Balance verified",
      time: "Just now",
    },
    {
      title: "Tower B · Cleaning completed",
      detail: "4 apartments ready",
      time: "5 min ago",
    },
  ],
};