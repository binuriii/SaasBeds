const local = import.meta.glob(
  "../../../../assets/Solutions/HotelWebsiteDesign/*.{png,jpg,jpeg,webp,avif,svg}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const resolveImage = (name) => {
  const stem = (value) =>
    value
      .split("/")
      .pop()
      .replace(/\.[^.]+$/, "")
      .toLowerCase();
  const key = Object.keys(local).find((k) => stem(k) === stem(name));
  return key ? local[key] : "";
};

export const hwdIntro = {
  title: "A branded hotel website built for direct bookings.",
  // Paragraph shown at the bottom right. Set to "" to hide it.
  description:
    "A website that reflects your brand, attracts guests, drives direct bookings, and helps reduce OTA commissions while giving you full control over your online presence and guest experience.",
  image: resolveImage("HWDIntroMain"),
  alt: "Custom luxury hotel website design integrated with SaaSBeds booking engine",
  primaryText: "Book a demo",
  primaryHref: "https://saasbeds.com/book-a-demo/",
};

export const hwdFeatures = [
  {
    id: "01",
    title: "Bespoke brand design & mobile-first storytelling",
    description:
      "Custom layouts tailored to your hotel, resort or villa—showcasing rooms, dining, experiences and local surroundings on every screen size.",
    image: resolveImage("HWDIntro1"),
    alt: "Mobile-first responsive hotel website layout",
  },
  {
    id: "02",
    title: "0% commission booking engine & LKR/USD rates built in",
    description:
      "Connected directly to your SaaSBeds Room Manager and Rate Manager so guests check live availability and book direct without OTA commissions.",
    image: resolveImage("HWDIntro2"),
    alt: "Direct hotel booking engine with LKR and USD rates",
  },
  {
    id: "03",
    title: "Fast SEO architecture & 24/7 AI Front Desk Manager",
    description:
      "Built for fast Google indexing and high conversion, with optional 24/7 AI Front Desk Manager chat guiding international visitors into direct stays.",
    image: resolveImage("HWDIntro3"),
    alt: "SEO-ready hotel website with AI Front Desk Manager",
  },
];