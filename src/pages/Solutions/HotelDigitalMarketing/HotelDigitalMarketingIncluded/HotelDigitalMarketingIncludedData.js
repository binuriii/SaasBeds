const local = import.meta.glob(
  "../../../../assets/HotelDigitalMarketing/*.{png,jpg,jpeg,webp,avif,svg}",
  { eager: true, query: "?url", import: "default" },
);

const resolveImage = (name) => {
  const stem = (v) =>
    v
      .split("/")
      .pop()
      .replace(/\.[^.]+$/, "")
      .toLowerCase();
  const key = Object.keys(local).find((k) => stem(k) === stem(name));
  return key ? local[key] : "";
};

export const includedHeading = {
  title: "What's included",
  description:
    "Hospitality SEO, Google Search and Hotel Ads, social media campaigns, repeat-guest outreach and direct booking source reporting.",
};

export const panels = [
  {
    id: "seo-search",
    label: "01 · Search & SEO",
    title: "Hospitality SEO & Google Search / Hotel Ads",
    image: resolveImage("HDMIncluded1"),
    steps: [
      {
        number: "01",
        text: "Hospitality SEO — rank for destination, boutique hotel, villa and resort searches with optimised room pages and Google Business Profile tuning.",
      },
      {
        number: "02",
        text: "Google Search & Hotel Ads — protect your brand name from OTA bidding and show live direct rates in search results.",
      },
    ],
    windows: [
      {
        title: "Search & Brand Protection",
        tag: "Example",
        fields: [
          { label: "Brand search", value: "Direct site #1" },
          { label: "Commission", value: "0% on direct stays" },
        ],
        lines: [
          {
            label: "Destination & room SEO",
            value: "Optimised",
            tone: "green",
          },
        ],
      },
    ],
  },
  {
    id: "social-seasonal",
    label: "02 · Paid social & offers",
    title: "Social media campaigns & seasonal promotions",
    image: resolveImage("HDMIncluded2"),
    steps: [
      {
        number: "01",
        text: "Meta (Facebook & Instagram) campaigns — showcase rooms, pools, dining and packages to local and international audiences.",
      },
      {
        number: "02",
        text: "Dual-currency targeting — run LKR campaigns for Sri Lankan holiday weekends and USD campaigns for overseas markets.",
      },
    ],
    windows: [
      {
        title: "Seasonal & Package Campaigns",
        tag: "Example",
        fields: [
          { label: "Local market", value: "LKR weekend offers" },
          { label: "Foreign market", value: "USD stay packages" },
        ],
        lines: [
          {
            label: "Booking engine landing links",
            value: "Pre-filtered",
            tone: "lime",
          },
        ],
      },
    ],
  },
  {
    id: "retention-reporting",
    label: "03 · Retention & ROI",
    title: "Repeat-guest outreach & source reporting",
    image: resolveImage("HDMIncluded3"),
    steps: [
      {
        number: "01",
        text: "Repeat-guest campaigns — turn past OTA guests into repeat direct bookers using your SaaSBeds guest profiles and Repeat-Guest report.",
      },
      {
        number: "02",
        text: "Direct attribution reporting — track direct website revenue alongside OTAs inside the Revenue by Booking Source report.",
      },
    ],
    windows: [
      {
        title: "Direct Booking Attribution",
        tag: "Example",
        fields: [
          { label: "Source report", value: "Direct vs OTA share" },
          { label: "Repeat guests", value: "Direct re-engagement" },
        ],
        lines: [
          {
            label: "Revenue by Booking Source",
            value: "Tracked in LKR & USD",
            tone: "green",
          },
        ],
        stages: ["Discovery", "Direct click", "0% booking"],
        active: 2,
      },
    ],
  },
];
