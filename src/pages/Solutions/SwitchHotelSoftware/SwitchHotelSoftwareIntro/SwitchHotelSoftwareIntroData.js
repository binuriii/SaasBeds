const local = import.meta.glob(
  "../../../../assets/Solutions/SwitchHotelSoftware/*.{png,jpg,jpeg,webp,avif,svg}",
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
  title: "Run both systems side by side until your team is ready to go live",
  description:
    "Keep existing OTA listings active, import future bookings and guest records, set up tour operator contracts and train staff with our Colombo team on hand.",
  tags: [
    "Setup review",
    "Rooms & rates",
    "OTA migration",
    "Booking import",
    "Tour operators",
    "Staff training",
  ],
};

export const teamImage = {
  src: resolveImage("SwitchIntro1.webp"),
  alt: "SaaSBeds Colombo onboarding specialist training hotel staff",
  label: "Guided migration from Colombo",
  caption: "Zero lost bookings · side-by-side transition until go-live.",
};

export const switchImage = {
  src: resolveImage("SwitchIntro2.webp"),
  alt: "Hotel front desk smoothly switching to SaaSBeds PMS",
};

export const features = {
  title: "Why switching to SaaSBeds is stress-free",
  items: [
    {
      title: "Zero lost bookings & existing OTA listings kept",
      description:
        "Future reservations and guest records come across before go-live while your Booking.com, Agoda and Expedia listings stay intact.",
    },
    {
      title: "Side-by-side transition until go-live",
      description:
        "Run your old system alongside SaaSBeds while rooms, rates and tour operator discounts are verified.",
    },
    {
      title: "On-site or online training & local support",
      description:
        "Our team in Colombo trains every department and stays on hand on 0112 000 562 after launch.",
    },
  ],
};

/* Sample values filling the mock migration progress card */
export const dashboard = {
  metrics: [
    { label: "Migration", value: "05", unit: "steps" },
    { label: "Bookings", value: "100%", unit: "imported" },
    { label: "Downtime", value: "00", unit: "hours" },
  ],
  occupancy: {
    label: "Go-live readiness · Side-by-side check",
    value: "Ready",
    bars: 14,
    activeBars: 14,
  },
  alerts: [
    {
      title: "Future bookings & guest records imported",
      detail: "All upcoming stays verified on front desk calendar",
      time: "Step 3",
    },
    {
      title: "OTA channels & tour operators connected",
      detail: "Staff training completed · ready for go-live",
      time: "Step 5",
    },
  ],
};
