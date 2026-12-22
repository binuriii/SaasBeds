
export const faqSeo = {
  title: "SaaSBeds FAQs: Pricing, Setup, Features & Support",
  description:
    "Answers to common questions about SaaSBeds hotel software: pricing, setup time, features, OTAs, data and support.",
};

export const faqGroups = [
  "General",
  "Pricing & billing",
  "Setup & switching",
  "Features",
  "Integrations",
  "Security & data",
  "Support",
];

export const faqContent = {
  faq: {
    title: "Frequently asked questions",
    description:
      "Quick answers about SaaSBeds pricing, setup, features and support.",

    items: [
      {
        id: "what-is-saasbeds",
        group: "General",
        question: "What is SaaSBeds?",
        answer:
          "SaaSBeds is a cloud hotel management platform with a Property Management System (PMS), channel manager, booking engine, POS, HRM and AI agents, built in Sri Lanka.",
      },
      {
        id: "mobile",
        group: "General",
        question: "Does SaaSBeds work on mobile?",
        answer:
          "Yes. You can access SaaSBeds through a mobile browser and the mobile app.",
      },
      {
        id: "install",
        group: "General",
        question: "Do I need to install anything?",
        answer:
          "No. SaaSBeds runs in your web browser, so you can access the platform without installing desktop software.",
      },
      {
        id: "currencies",
        group: "General",
        question: "Which currencies are supported?",
        answer: "SaaSBeds supports LKR and USD.",
      },

      {
        id: "pricing",
        group: "Pricing & billing",
        question: "How much does SaaSBeds cost?",
        answer:
          "Pricing depends on the number of rooms and the package you choose. Visit our Pricing page for more information.",
        link: {
          label: "View Pricing",
          href: "/pricing/",
        },
      },
      {
        id: "trial",
        group: "Pricing & billing",
        question: "Is there a free trial?",
        answer:
          "Free-trial availability needs to be confirmed with the SaaSBeds team. Contact us for the latest information.",
        link: {
          label: "Contact us",
          href: "/contact/",
        },
      },
      {
        id: "cancel",
        group: "Pricing & billing",
        question: "Can I cancel anytime?",
        answer:
          "Cancellation terms depend on your agreement. Contact the SaaSBeds team to confirm the terms that apply to your package.",
        link: {
          label: "Contact us",
          href: "/contact/",
        },
      },

      {
        id: "setup-time",
        group: "Setup & switching",
        question: "How long does setup take?",
        answer:
          "The typical setup timeline should be confirmed with the SaaSBeds team based on your property and setup requirements.",
        link: {
          label: "Book a demo",
          href: "/book-a-demo/",
        },
      },
      {
        id: "switch-pms",
        group: "Setup & switching",
        question: "Can I switch from my current PMS?",
        answer:
          "Yes. We help move your rooms, rates and future bookings from your current property management system.",
        link: {
          label: "Explore the Property Management System",
          href: "/features/hotel-property-management-system/",
        },
      },
      {
        id: "getting-started",
        group: "Setup & switching",
        question: "How can I get started with SaaSBeds?",
        answer:
          "Book a demo with our team to explore SaaSBeds and discuss the setup requirements for your property.",
        link: {
          label: "Book a demo",
          href: "/book-a-demo/",
        },
      },

      {
        id: "features",
        group: "Features",
        question: "What features are included in SaaSBeds?",
        answer:
          "SaaSBeds brings hotel operations together with a PMS, channel manager, booking engine, POS, HRM and AI agents. Available features depend on your selected package.",
        link: {
          label: "Explore all features",
          href: "/features/",
        },
      },
      {
        id: "pms",
        group: "Features",
        question: "What can I manage with the Property Management System?",
        answer:
          "The Property Management System helps manage your property's day-to-day hotel operations.",
        link: {
          label: "Property Management System",
          href: "/features/hotel-property-management-system/",
        },
      },
      {
        id: "channel-manager",
        group: "Features",
        question: "How does the channel manager help my property?",
        answer:
          "The channel manager helps you manage room rates and availability across connected booking channels.",
        link: {
          label: "Hotel Channel Manager",
          href: "/features/hotel-channel-manager/",
        },
      },
      {
        id: "booking-engine",
        group: "Features",
        question: "Can guests book directly through my website?",
        answer:
          "SaaSBeds includes a booking engine that supports direct bookings through your website.",
        link: {
          label: "Hotel Booking Engine",
          href: "/features/hotel-booking-engine/",
        },
      },

      {
        id: "ota",
        group: "Integrations",
        question: "Can SaaSBeds connect to OTAs?",
        answer:
          "Yes. SaaSBeds provides a channel manager for managing rates and availability across connected online travel agency channels.",
        link: {
          label: "Explore the Channel Manager",
          href: "/features/hotel-channel-manager/",
        },
      },
      {
        id: "integrations",
        group: "Integrations",
        question: "Where can I find information about integrations?",
        answer:
          "Visit the Integrations page to explore available connections and integration information.",
        link: {
          label: "View integrations",
          href: "/integrations/",
        },
      },

      {
        id: "data-safe",
        group: "Security & data",
        question: "Is my data safe?",
        answer:
          "SaaSBeds stores data in the cloud and uses role-based access to help control who can access information. Visit the Security page for more details.",
        link: {
          label: "Security",
          href: "/security/",
        },
      },
      {
        id: "user-access",
        group: "Security & data",
        question: "Can I manage access for different team members?",
        answer:
          "Yes. SaaSBeds uses role-based access to help manage which platform information team members can access.",
      },

      {
        id: "support-contact",
        group: "Support",
        question: "How do I contact SaaSBeds support?",
        answer:
          "Call 0112 000 562 or use the contact form on the Contact page. The support team is based in Colombo.",
        link: {
          label: "Contact us",
          href: "/contact/",
        },
      },
      {
        id: "support-hours",
        group: "Support",
        question: "What are SaaSBeds support hours?",
        answer:
          "Please contact the SaaSBeds team to confirm the current support hours.",
        link: {
          label: "Contact support",
          href: "/contact/",
        },
      },
    ],
  },
};

export const getFaqContent = (pageKey = "faq") =>
  faqContent[pageKey] || faqContent.faq;
