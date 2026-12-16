const local = import.meta.glob(
  "../../../../assets/HomeRentals/*.{png,jpg,jpeg,webp,avif,svg}",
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
  title: "Run one home or a few from your phone, even from abroad",
  description:
    "Keep OTA listings and direct bookings on one calendar, record payments per stay, coordinate cleaning with caretakers and monitor everything on the SaaSBeds mobile app.",
  tags: [
    "Calendar",
    "Channel manager",
    "Booking engine",
    "Payments",
    "Housekeeping",
    "Mobile app",
  ],
};

export const teamImage = {
  src: resolveImage("HomeRentalIntro1.webp"),
  alt: "Private home owner and caretaker coordinating guest check-in on SaaSBeds",
  label: "Built for private homes & bungalows",
  caption: "Manage from abroad with caretaker permissions & mobile app.",
};

export const homeImage = {
  src: resolveImage("HomeRentalIntro2.webp"),
  alt: "Private holiday bungalow managed with SaaSBeds",
};

export const features = {
  title: "Why private home owners use SaaSBeds",
  items: [
    {
      title: "One calendar across OTAs & your included website",
      description:
        "List on Booking.com and Airbnb while taking commission-free direct bookings on your included website with zero double bookings.",
    },
    {
      title: "Payment & balance tracking in LKR and USD",
      description:
        "Record deposits, payments and outstanding balances per booking so you always know what is paid and owed.",
    },
    {
      title: "Caretaker permissions & cloud mobile access",
      description:
        "Give your caretaker limited user access to update cleaning on the housekeeping board while you check bookings from anywhere.",
    },
  ],
};

export const dashboard = {
  metrics: [
    { label: "Homes", value: "03", unit: "listed" },
    { label: "Direct", value: "52%", unit: "bookings" },
    { label: "Caretakers", value: "02", unit: "active" },
  ],
  occupancy: {
    label: "Bungalow occupancy · LKR & USD",
    value: "82%",
    bars: 14,
    activeBars: 11,
  },
  alerts: [
    {
      title: "Tea Estate Bungalow · Direct website booking",
      detail: "3 nights · deposit recorded in USD",
      time: "Just now",
    },
    {
      title: "Caretaker marked Garden Villa Clean",
      detail: "Housekeeping board · ready for arrival",
      time: "8 min ago",
    },
  ],
};
