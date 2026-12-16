const local = import.meta.glob(
  "../../../../assets/RealEstatePropertyManagement/*.{png,jpg,jpeg,webp,avif,svg}",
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
  title: "Apartments and villas across buildings, managed in one console",
  description:
    "Configure rental units in the Room Manager, list short-term units on OTAs, track rent and outstanding balances per stay, and monitor vacant units and maintenance.",
  tags: [
    "Unit setup in Room Manager",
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
  caption: "Multi-building switcher, payment tracking & vacancy reports.",
};

export const realEstateImage = {
  src: resolveImage("REPMIntro2.webp"),
  alt: "Modern residential apartment tower and rental villas managed with SaaSBeds",
};

export const features = {
  title: "Why developers & agencies choose SaaSBeds",
  items: [
    {
      title: "Unit setup across several buildings",
      description:
        "Organise apartments and villas in the Room Manager and switch between buildings effortlessly using the header property switcher.",
    },
    {
      title: "OTA distribution & direct website bookings",
      description:
        "Rent units short-term on Booking.com and Airbnb through the channel manager while taking direct bookings via the booking engine.",
    },
    {
      title: "Payments, vacant unit visibility & maintenance",
      description:
        "Track outstanding balances per booking, check the Vacant Room report and log out-of-order units in the Maintenance report.",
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
    label: "Portfolio unit occupancy · LKR & USD",
    value: "90%",
    bars: 14,
    activeBars: 13,
  },
  alerts: [
    {
      title: "Tower A · Unit 12B payment recorded",
      detail: "Monthly & nightly balances tracked in LKR & USD",
      time: "Just now",
    },
    {
      title: "Unit 04A · Maintenance resolved & back on sale",
      detail: "Housekeeping & Maintenance report updated",
      time: "6 min ago",
    },
  ],
};
