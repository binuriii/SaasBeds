const local = import.meta.glob(
  "../../../../assets/Solutions/OutdoorStays/*.{png,jpg,jpeg,webp,avif,svg}",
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

export const outdoorIntro = {
  title: "Tents, cabins and treehouses sold with meals and safari experiences",
  image: resolveImage("OutdoorIntroMain"),
  alt: "Luxury safari tent and eco-lodge camp managed with SaaSBeds",
  primaryText: "Book a demo",
  primaryHref: "https://saasbeds.com/book-a-demo/",
};

export const outdoorFeatures = [
  {
    id: "01",
    title: "Room types for tents, cabins & treehouses",
    description:
      "Configure any unit style in the Room Manager, set seasonal rates in LKR and USD, and take bookings from guests abroad at any hour.",
    image: resolveImage("OutdoorIntro1"),
    alt: "Safari tents, cabins and treehouses configured in Room Manager",
  },
  {
    id: "02",
    title: "Safari & activity packages with dual pricing",
    description:
      "Bundle accommodation with meals, game drives and guided excursions, priced separately for local and foreign guests.",
    image: resolveImage("OutdoorIntro2"),
    alt: "Safari and eco-lodge activity packages in USD and LKR",
  },
  {
    id: "03",
    title: "Dining room charges, OTAs & tent housekeeping",
    description:
      "Post restaurant and bush-dinner bills straight to the guest folio, sync Booking.com and manage tent turnovers on the housekeeping board.",
    image: resolveImage("OutdoorIntro3"),
    alt: "Eco-lodge dining POS, channel manager and housekeeping board",
  },
];
