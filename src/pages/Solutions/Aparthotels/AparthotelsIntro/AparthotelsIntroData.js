const local = import.meta.glob(
  "../../../../assets/Solutions/Aparthotels/*.{png,jpg,jpeg,webp,avif,svg}",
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

export const aparthotelIntro = {
  title: "Self-contained apartments with full hotel service",
  image: resolveImage("AparthotelIntroMain"),
  alt: "Modern aparthotel suite and reception operations on SaaSBeds",
  primaryText: "Book a demo",
  primaryHref: "https://saasbeds.com/book-a-demo/",
};

export const aparthotelFeatures = [
  {
    id: "01",
    title: "Room Manager for apartment types",
    description:
      "Set up studio, one-bedroom and multi-bedroom apartment types in the Room Manager with extra bed and child pricing.",
    image: resolveImage("AparthotelIntro1"),
    alt: "Aparthotel unit types configured in Room Manager",
  },
  {
    id: "02",
    title: "Seasonal direct rates & daily OTA pricing",
    description:
      "Keep direct apartment rates steady by season in the Rate Manager while adjusting daily OTA prices in CM Rate.",
    image: resolveImage("AparthotelIntro2"),
    alt: "Aparthotel Rate Manager and daily CM Rate calendar",
  },
  {
    id: "03",
    title: "Hotel housekeeping, night audit & reports",
    description:
      "Schedule apartment cleaning with priorities, track guest profiles and run a guided close of day with occupancy and revenue reports.",
    image: resolveImage("AparthotelIntro3"),
    alt: "Aparthotel housekeeping board, guided night audit and reports",
  },
];
