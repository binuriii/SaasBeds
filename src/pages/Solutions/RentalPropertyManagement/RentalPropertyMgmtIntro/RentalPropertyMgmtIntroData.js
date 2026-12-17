const local = import.meta.glob(
  "../../../../assets/RentalPropertyManagement/*.{png,jpg,jpeg,webp,avif,svg}",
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

export const rpmIntro = {
  title:
    "Switch between owners’ properties, sync OTAs and report on every listing",
  image: resolveImage("RPMIntroMain"),
  alt: "Rental property management company portfolio dashboard on SaaSBeds",
  primaryText: "Book a demo",
  primaryHref: "https://saasbeds.com/book-a-demo/",
};

export const rpmFeatures = [
  {
    id: "01",
    title: "Property switcher & Super Admin portfolio view",
    description:
      "Move between every owner’s property without logging out and add new properties to the same login anytime as your portfolio grows.",
    image: resolveImage("RPMIntro1"),
    alt: "Header property switcher and Super Admin view for rental managers",
  },
  {
    id: "02",
    title: "Channel manager & direct booking engine",
    description:
      "List all portfolio properties on OTAs through the channel manager and capture commission-free direct bookings via the booking engine.",
    image: resolveImage("RPMIntro2"),
    alt: "Multi-listing OTA sync and booking engine for rental agencies",
  },
  {
    id: "03",
    title: "Housekeeping teams, HRM & per-property reports",
    description:
      "Manage cleaners across properties, run staff payroll in SaaSBeds HRM and track revenue per property in LKR and USD.",
    image: resolveImage("RPMIntro3"),
    alt: "Portfolio housekeeping, cleaner management and revenue reports",
  },
];
