const local = import.meta.glob(
  "../../../../assets/Solutions/UrbanRentals/*.{png,jpg,jpeg,webp,avif,svg}",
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
  title: "Dynamic daily OTA pricing and instant alerts for city apartments",
  description:
    "Adjust weekday, weekend and event rates day by day in CM Rate, bulk-update whole date ranges in one click, and handle same-day turnovers smoothly.",
  tags: [
    "CM Rate daily pricing",
    "Bulk updates",
    "OTA booking register",
    "Booking alerts",
    "Booking engine",
    "Housekeeping",
    "Reports",
  ],
};

export const teamImage = {
  src: resolveImage("UrbanRentalIntro1.webp"),
  alt: "City apartment host managing same-day check-ins and OTA rates on SaaSBeds",
  label: "Built for fast city markets",
  caption: "Daily CM Rate adjustments, bulk updates & instant alerts.",
};

export const urbanImage = {
  src: resolveImage("UrbanRentalIntro2.webp"),
  alt: "Modern city apartment interior managed with SaaSBeds",
};

export const features = {
  title: "Why urban rentals run on SaaSBeds",
  items: [
    {
      title: "Day-by-day CM Rate & bulk updates",
      description:
        "React to city events, weekday business demand and weekends by editing single dates or bulk-updating entire date ranges.",
    },
    {
      title: "OTA booking register & instant alerts",
      description:
        "See every OTA and direct website reservation arrive on one calendar without logging into separate extranets.",
    },
    {
      title: "Same-day housekeeping priorities & monthly occupancy",
      description:
        "Flag urgent turnovers on the housekeeping board and track monthly occupancy and revenue on the dashboard.",
    },
  ],
};

/* Sample values filling the mock urban rental overview card */
export const dashboard = {
  metrics: [
    { label: "City units", value: "14", unit: "active" },
    { label: "Arrivals", value: "06", unit: "today" },
    { label: "Turnovers", value: "05", unit: "same-day" },
  ],
  occupancy: {
    label: "City apartment occupancy · LKR & USD",
    value: "89%",
    bars: 14,
    activeBars: 13,
  },
  alerts: [
    {
      title: "City Studio 4B · New Booking.com stay",
      detail: "3 nights · arriving today · alert sent",
      time: "Just now",
    },
    {
      title: "Weekend CM Rate bulk update applied",
      detail: "14 units updated across next 30 days",
      time: "2 min ago",
    },
  ],
};
