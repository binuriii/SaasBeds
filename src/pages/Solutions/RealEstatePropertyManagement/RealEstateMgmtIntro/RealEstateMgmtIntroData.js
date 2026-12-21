const local = import.meta.glob(
  "../../../../assets/Solutions/RealEstatePropertyManagement/*.{png,jpg,jpeg,webp,avif,svg}",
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
  return key ? local[key] : "";
};

export const showcase = {
  title: "Manage apartments and villas in one console",
  description:
    "Set up rental units, sync OTA listings, track payments and monitor vacancies and maintenance.",
  tags: [
    "Unit setup",
    "Channel manager",
    "Booking engine",
    "Payments",
    "Housekeeping",
    "Reports",
  ],
};

export const teamImage = {
  src: resolveImage("REPMIntro1.webp"),
  alt: "Real estate agency team managing apartment buildings and villas on SaaSBeds",
  label: "Built for developers & agencies",
  caption: "Manage buildings, payments and vacancies.",
};

export const realEstateImage = {
  src: resolveImage("REPMIntro2.webp"),
  alt: "Modern residential apartment tower and rental villas managed with SaaSBeds",
};

export const features = {
  title: "Why developers & agencies choose SaaSBeds",
  items: [
    {
      title: "Multi-building Unit Setup",
      description:
        "Organise apartments and villas and switch between buildings easily.",
    },
    {
      title: "OTA & Direct Bookings",
      description:
        "List units on Booking.com and Airbnb, and accept direct website bookings.",
    },
    {
      title: "Payments & Maintenance",
      description:
        "Track balances, vacant units and maintenance across your properties.",
    },
  ],
};

export const dashboard = {
  metrics: [
    { label: "Buildings", value: "04", unit: "active" },
    { label: "Units", value: "48", unit: "managed" },
    { label: "Vacant", value: "05", unit: "ready" },
  ],
  occupancy: {
    label: "Portfolio occupancy · LKR & USD",
    value: "90%",
    bars: 14,
    activeBars: 13,
  },
  alerts: [
    {
      title: "Tower A · Unit 12B payment recorded",
      detail: "Balances tracked in LKR & USD",
      time: "Just now",
    },
    {
      title: "Unit 04A · Maintenance resolved",
      detail: "Housekeeping & Maintenance updated",
      time: "6 min ago",
    },
  ],
};