const local = import.meta.glob(
  "../../../../assets/Solutions/HolidayLets/*.{png,jpg,jpeg,webp,avif,svg}",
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

export const holidayLetIntro = {
  title: "Seasonal rates, synced channels and clean turnovers for holiday lets",
  image: resolveImage("HolidayLetIntroMain"),
  alt: "Furnished holiday let property managed with SaaSBeds",
  primaryText: "Book a demo",
  primaryHref: "https://saasbeds.com/book-a-demo/",
};

export const holidayLetFeatures = [
  {
    id: "01",
    title: "Peak & off-peak pricing in the Rate Manager",
    description:
      "Add seasons in the Rate Manager and set rates in LKR and USD, while keeping daily OTA prices responsive in CM Rate.",
    image: resolveImage("HolidayLetIntro1"),
    alt: "Seasonal Rate Manager for holiday lets",
  },
  {
    id: "02",
    title: "Channel sync & direct website bookings",
    description:
      "Keep every booking from Booking.com, Airbnb and your own booking engine on one calendar without double bookings.",
    image: resolveImage("HolidayLetIntro2"),
    alt: "Channel manager and booking engine for holiday lets",
  },
  {
    id: "03",
    title: "Payments, cleaning schedules & source reports",
    description:
      "Track payments and balances per stay, assign cleaning on the housekeeping board and check the Revenue by Booking Source report.",
    image: resolveImage("HolidayLetIntro3"),
    alt: "Holiday let payment tracking, housekeeping and reports",
  },
];
