export const heading = {
  title: "What you get with SaaSBeds onboarding",
  description:
    "Setup and data import, staff training on site or online, free guides and videos, and local support in Colombo on 0112 000 562.",
};

export const setupImportBlock = {
  title: "Setup and data import",
  description:
    "We configure your rooms, rates, OTA channels and tour operator profiles, and move your future bookings across before go-live.",
  currencies: ["LKR", "USD"],
  modes: ["Setup & data import", "OTA connections", "Future bookings"],
  plans: [
    { short: "PREP", label: "What you share" },
    { short: "TEAM", label: "Handled by" },
    { short: "STATUS", label: "Go-live state" },
  ],
  rows: [
    {
      label: "Room types & numbers",
      values: ["Room list", "SaaSBeds team", "Configured"],
    },
    {
      label: "Rates & tour operators",
      values: ["Rate sheet", "SaaSBeds team", "Verified"],
    },
    {
      label: "Channels & future stays",
      values: ["OTA logins", "SaaSBeds team", "Imported"],
    },
  ],
};

export const trainingBlock = {
  title: "Staff training on site or online",
  description:
    "Included training sessions tailored for front desk, housekeeping, night audit, restaurant POS and management.",
  bundle: {
    name: "Department-by-Department Training",
    includes:
      "Front desk calendar · Rate Manager · Housekeeping · Night audit & POS",
  },
  prices: [
    { label: "Delivery format", value: "On site or online", tone: "blue" },
    { label: "Training fee", value: "Included", tone: "pink" },
  ],
  chips: ["On site", "Online"],
};

export const materialsBlock = {
  title: "Free support and training materials",
  description:
    "Train new staff anytime after launch using our step-by-step guides, video walkthroughs and FAQs.",
  rows: [
    { label: "Step-by-step guides & FAQs", value: "Every module covered" },
    { label: "Training videos", value: "On-demand for new hires" },
  ],
  note: "Free library included",
};

export const localSupportBlock = {
  title: "Local support on 0112 000 562",
  description:
    "Reach our support team in Colombo directly after go-live whenever your team needs assistance.",
  tag: "Colombo, Sri Lanka",
  items: [
    { name: "Direct support line", status: "0112 000 562" },
    { name: "After go-live help", status: "Included" },
  ],
};

export const summaryBlock = {
  title: "Everything included in onboarding",
  description:
    "Complete setup, data migration, training and post-launch support.",
  badge: "Included Onboarding",
  rows: [
    {
      name: "Setup and data import · Rooms, rates, channels & future bookings",
      status: "Included",
    },
    {
      name: "Staff training on site or online · Hands-on training for every role",
      status: "Included",
    },
    {
      name: "Free training materials · Step-by-step guides, videos and FAQs",
      status: "Included",
    },
    {
      name: "OTA & tour operator setup · Channels & operator discounts ready",
      status: "Included",
    },
    {
      name: "Local support on 0112 000 562 · Colombo team on hand after go-live",
      status: "Included",
    },
  ],
  footer: "Built and supported in Sri Lanka",
};
