const local = import.meta.glob(
  "../../../../assets/Solutions/VacationRentals/*.{png,jpg,jpeg,webp,avif,svg}",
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
  title: "Listings, direct bookings and cleaning in one mobile-ready console",
  description:
    "Keep Airbnb, Booking.com and your own website on a single live calendar, set seasonal rates, track payments and switch between properties from your phone.",
  tags: [
    "Channel manager",
    "Booking engine",
    "Free website",
    "Seasonal Rate Manager",
    "Housekeeping",
    "Payments",
    "Mobile app",
  ],
};

export const teamImage = {
  src: resolveImage("VacationRentalIntro1.webp"),
  alt: "Holiday home host managing bookings and guest arrivals on SaaSBeds",
  label: "Built for villas & holiday homes",
  caption: "One shared calendar across OTAs and your direct site.",
};

export const rentalImage = {
  src: resolveImage("VacationRentalIntro2.webp"),
  alt: "Scenic vacation rental bungalow managed with SaaSBeds",
};

export const features = {
  title: "Why vacation rentals run on SaaSBeds",
  items: [
    {
      title: "Sync channels & avoid double bookings",
      description:
        "Connect Booking.com, Airbnb and other OTAs to one shared calendar while adjusting daily prices to demand.",
    },
    {
      title: "Commission-free direct bookings on your site",
      description:
        "Use the included website with the booking engine built in and price seasons in LKR and USD.",
    },
    {
      title: "Payments, housekeeping & phone management",
      description:
        "Track deposits per booking, schedule cleaning between stays and switch between rentals on the mobile app.",
    },
  ],
};

/* Sample values filling the mock vacation rental overview card */
export const dashboard = {
  metrics: [
    { label: "Rentals", value: "04", unit: "active" },
    { label: "Direct", value: "58%", unit: "bookings" },
    { label: "Arrivals", value: "03", unit: "today" },
  ],
  occupancy: {
    label: "Holiday home occupancy · LKR & USD",
    value: "84%",
    bars: 14,
    activeBars: 12,
  },
  alerts: [
    {
      title: "Hillside Bungalow · Direct website booking",
      detail: "4 nights · deposit recorded in USD",
      time: "Just now",
    },
    {
      title: "Beach Villa · Housekeeping complete",
      detail: "Cleaned between guests · ready for arrival",
      time: "6 min ago",
    },
  ],
};
