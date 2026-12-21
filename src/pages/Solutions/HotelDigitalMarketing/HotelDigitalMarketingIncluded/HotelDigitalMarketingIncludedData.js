const local = import.meta.glob(
  "../../../../assets/Solutions/HotelDigitalMarketing/*.{png,jpg,jpeg,webp,avif,svg}",
  { eager: true, query: "?url", import: "default" },
);

const resolveImage = (name) => {
  const stem = (v) =>
    v.split("/").pop().replace(/\.[^.]+$/, "").toLowerCase();
  const key = Object.keys(local).find((k) => stem(k) === stem(name));
  return key ? local[key] : "";
};

export const includedHeading = {
  title: "What's included",
  description:
    "SEO, Google Ads, social campaigns, guest outreach and booking reports.",
};

export const panels = [
  {
    id: "seo-search",
    label: "01 · Search & SEO",
    title: "Hotel SEO & Google Ads",
    image: resolveImage("HDMIncluded1"),
    steps: [
      {
        number: "01",
        text: "Improve search rankings with optimised room pages and Google Business Profile.",
      },
      {
        number: "02",
        text: "Protect your hotel brand and promote direct rates on Google.",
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
    label: "02 · Social & offers",
    title: "Social Campaigns & Seasonal Offers",
    image: resolveImage("HDMIncluded2"),
    steps: [
      {
        number: "01",
        text: "Promote rooms, dining and packages through Facebook and Instagram.",
      },
      {
        number: "02",
        text: "Target local guests with LKR offers and international travellers with USD campaigns.",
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
            label: "Booking engine links",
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
    title: "Guest Retention & Booking Reports",
    image: resolveImage("HDMIncluded3"),
    steps: [
      {
        number: "01",
        text: "Reach past guests with targeted campaigns to encourage direct repeat bookings.",
      },
      {
        number: "02",
        text: "Compare direct website revenue with OTA bookings in source reports.",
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