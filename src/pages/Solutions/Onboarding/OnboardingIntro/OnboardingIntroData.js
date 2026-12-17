const local = import.meta.glob(
  "../../../../assets/Solutions/Onboarding/*.{png,jpg,jpeg,webp,avif,svg}",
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

export const onboardingIntro = {
  title:
    "From first call to go-live and beyond, our Colombo team stays with you",
  image: resolveImage("OnboardingIntroMain"),
  alt: "SaaSBeds onboarding specialist configuring property rooms and training hotel staff",
  primaryText: "Book a demo",
  primaryHref: "https://saasbeds.com/book-a-demo/",
};

export const onboardingFeatures = [
  {
    id: "01",
    title: "Setup, data import & OTA connections",
    description:
      "We configure your room types, seasonal and daily rates, tour operator profiles and OTA connections, and import your future bookings before go-live.",
    image: resolveImage("OnboardingIntro1"),
    alt: "Room types, rates and OTA channel setup during onboarding",
  },
  {
    id: "02",
    title: "Staff training on site or online",
    description:
      "Hands-on training is included for every department—front desk, housekeeping, night audit, restaurant POS and management—on site or online.",
    image: resolveImage("OnboardingIntro2"),
    alt: "On-site and online staff training session for hotel teams",
  },
  {
    id: "03",
    title: "Free guides, videos & local Colombo support",
    description:
      "Train new hires anytime with our library of guides, videos and FAQs, and reach our Colombo support team on 0112 000 562 after go-live.",
    image: resolveImage("OnboardingIntro3"),
    alt: "SaaSBeds help centre guides, training videos and Colombo support",
  },
];
