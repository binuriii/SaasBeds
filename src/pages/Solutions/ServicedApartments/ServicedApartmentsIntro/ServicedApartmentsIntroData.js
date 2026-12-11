const local = import.meta.glob(
  "../../../../assets/Solutions/ServicedApartments/*.{png,jpg,jpeg,webp,avif,svg}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const isRemote = (v) => /^(https?:)?\/\//i.test(v) || /^(data|blob):/i.test(v);

const stem = (path) =>
  path
    .split("/")
    .pop()
    .replace(/\.[^.]+$/, "")
    .toLowerCase();

const resolveImage = (value) => {
  if (!value) return "";
  if (isRemote(value)) return value;
  if (value.startsWith("/")) {
    return `${import.meta.env.BASE_URL}${value.slice(1)}`;
  }
  const key = Object.keys(local).find((k) => stem(k) === stem(value));
  if (!key && import.meta.env.DEV) {
    console.warn(
      `[ServicedApartmentsIntro] Image not found: "${value}". Files found:`,
      Object.keys(local),
    );
  }
  return key ? local[key] : "";
};

export const showcase = {
  title: "Nightly guests and longer stays on one shared calendar",

  description:
    "Manage short-stay bookings and extended apartment residents in one place, track outstanding balances per stay, and keep cleaning schedules running smoothly across every building.",

  // Short labels matching the 6 core Serviced Apartment capabilities
  tags: [
    "Front desk calendar",
    "Payments & balances",
    "Housekeeping",
    "Guest profiles",
    "Reports",
    "Mobile app",
  ],
};

export const teamImage = {
  src: resolveImage("ServicedAptIntro1.webp"),

  alt: "Serviced apartment operations team coordinating guest stays and housekeeping",

  label: "Built for short & extended stays",

  caption: "Calendars, balances and apartment cleaning in sync.",
};

export const servicedAptImage = {
  src: resolveImage("ServicedAptIntro2.webp"),

  alt: "Furnished serviced apartment living area managed with SaaSBeds",
};

export const features = {
  title: "Why serviced apartments run on SaaSBeds",

  items: [
    {
      title: "Short and long stays on one calendar",

      description:
        "See nightly bookings and multi-week apartment stays side by side, with OTA listings synced via the channel manager.",
    },

    {
      title: "Payments, deposits & outstanding balances",

      description:
        "Track every deposit, payment and outstanding balance per booking in LKR and USD, with alerts for balances due.",
    },

    {
      title: "Housekeeping, resident profiles & mobile control",

      description:
        "Keep apartment cleaning on schedule, view who is currently in-house and switch between buildings from the mobile app.",
    },
  ],
};

/* Sample values filling the mock serviced apartment overview card */
export const dashboard = {
  metrics: [
    { label: "In-house", value: "32", unit: "units" },
    { label: "Long stays", value: "19", unit: "active" },
    { label: "Cleanings", value: "08", unit: "today" },
  ],

  occupancy: {
    label: "Apartment occupancy",

    value: "91%",

    bars: 14,

    activeBars: 13,
  },

  alerts: [
    {
      title: "Unit 7A · Extended stay balance verified",
      detail: "30-night stay · LKR & USD ledger up to date",
      time: "Just now",
    },

    {
      title: "Tower B · 4 apartments cleaned",
      detail: "Housekeeping schedule · ready for check-in",
      time: "5 min ago",
    },
  ],
};
