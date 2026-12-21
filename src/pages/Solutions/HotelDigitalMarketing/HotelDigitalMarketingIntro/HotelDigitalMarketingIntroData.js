const local = import.meta.glob(
  "../../../../assets/Solutions/HotelDigitalMarketing/*.{png,jpg,jpeg,webp,avif,svg}",
  { eager: true, query: "?url", import: "default" }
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
  title: "Grow direct bookings and reduce OTA commissions",
  description:
    "Connect SEO, Google Ads and social campaigns to your booking engine and track results.",
  tags: [
    "Hotel SEO",
    "Google Ads",
    "Meta Campaigns",
    "LKR & USD Targeting",
    "Guest Outreach",
    "Booking Reports",
  ],
};

export const teamImage = {
  src: resolveImage("HDMIntro1.webp"),
  alt: "SaaSBeds team reviewing hotel marketing performance",
  label: "Built for hotel growth",
  caption: "Reach local and international guests directly.",
};

export const marketingImage = {
  src: resolveImage("HDMIntro2.webp"),
  alt: "Resort promoted through direct booking campaigns",
};

export const features = {
  title: "Why hotels grow direct with SaaSBeds",
  items: [
    {
      title: "Capture Google Brand Searches",
      description:
        "Send hotel name searches to your direct booking engine with 0% commission.",
    },
    {
      title: "Target Local & Global Guests",
      description:
        "Promote local LKR offers and reach international travellers with USD campaigns.",
    },
    {
      title: "Track Campaign Bookings",
      description:
        "Measure direct revenue alongside OTA bookings in your source report.",
    },
  ],
};

/* Sample values for the direct-booking growth card */
export const dashboard = {
  metrics: [
    { label: "Direct share", value: "+34%", unit: "growth" },
    { label: "Commission", value: "0%", unit: "direct" },
    { label: "Markets", value: "LKR/USD", unit: "active" },
  ],
  occupancy: {
    label: "Direct booking share · Monthly",
    value: "48% Direct",
    bars: 14,
    activeBars: 12,
  },
  alerts: [
    {
      title: "Google Search · Direct booking",
      detail: "5 nights in USD · 0% OTA commission",
      time: "Just now",
    },
    {
      title: "Resident Offer · Meta Campaign",
      detail: "14 direct LKR bookings tracked",
      time: "10 min ago",
    },
  ],
};