const local = import.meta.glob(
  "../../../../assets/Solutions/Resorts/*.{png,jpg,jpeg,webp,avif,svg}",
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

export const resortsIntro = {
  title: "Rooms, dining and activities on one guest bill",
  image: resolveImage("ResortIntroMain"),
  alt: "Resort property operations running on SaaSBeds",
  primaryText: "Book a demo",
  primaryHref: "https://saasbeds.com/book-a-demo/",
};

export const resortsFeatures = [
  {
    id: "01",
    title: "Packages & meal plans",
    description:
      "Bundle rooms with meals and activities at one price, with separate local and foreign package pricing and meal plans in the Rate Manager.",
    image: resolveImage("ResortIntro1"),
    alt: "Resort packages with local and foreign pricing",
  },
  {
    id: "02",
    title: "Restaurant & bar POS",
    description:
      "Run multiple outlets, branches and registers with kitchen screens, and post restaurant and bar charges straight to the guest's folio.",
    image: resolveImage("ResortIntro2"),
    alt: "Resort restaurant and bar POS room charges",
  },
  {
    id: "03",
    title: "Resort ops & tour operators",
    description:
      "Manage room, pool and public area cleaning, night audit, stores and procurement alongside tour operator discounts and reporting.",
    image: resolveImage("ResortIntro3"),
    alt: "Resort housekeeping, procurement and tour operator management",
  },
];
