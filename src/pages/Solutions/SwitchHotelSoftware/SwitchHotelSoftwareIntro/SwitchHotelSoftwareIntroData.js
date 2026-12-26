const local = import.meta.glob(
  "../../../../assets/Solutions/SwitchHotelSoftware/*.{png,jpg,jpeg,webp,avif,svg}",
  { eager: true, query: "?url", import: "default" },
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
  return key ? local[key] : "";
};

export const showcase = {
  title: "Switch to SaaSBeds with confidence",
  description:
    "Keep OTA listings active, import bookings and guest records, and train staff with guided support.",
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
  caption: "Protect bookings with a smooth transition.",
};

export const switchImage = {
  src: resolveImage("SwitchIntro2.webp"),
  alt: "Hotel front desk switching to SaaSBeds PMS",
};

export const features = {
  title: "Why switch to SaaSBeds?",
  items: [
    {
      title: "Protect bookings & OTA listings",
      description:
        "Import future reservations and guest records while keeping Booking.com, Agoda and Expedia listings active.",
    },
    {
      title: "Transition at your own pace",
      description:
        "Run both systems while rooms, rates and tour operator discounts are checked.",
    },
    {
      title: "Training & local support",
      description:
        "Get department training and ongoing support from our Colombo team on 0112 000 562.",
    },
  ],
};

// Sample values for the mock migration progress card.
export const dashboard = {
  metrics: [
    { label: "Migration", value: "05", unit: "steps" },
    { label: "Bookings", value: "100%", unit: "imported" },
    { label: "Downtime", value: "00", unit: "hours" },
  ],
  occupancy: {
    label: "Go-live readiness",
    value: "Ready",
    bars: 14,
    activeBars: 14,
  },
  alerts: [
    {
      title: "Bookings & guest records imported",
      detail: "Upcoming stays verified on the calendar",
      time: "Step 3",
    },
    {
      title: "Channels & tour operators connected",
      detail: "Staff trained and ready for launch",
      time: "Step 5",
    },
  ],
};