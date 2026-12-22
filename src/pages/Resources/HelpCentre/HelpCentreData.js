/* =========================================
   SEO
========================================= */

export const demoHref = 'https://saasbeds.com/book-a-demo/'

export const seo = {
  title: 'SaaSBeds Help Centre | Guides & Support',

  description:
    'Step-by-step help for SaaSBeds PMS, channel manager, booking engine, POS and HRM, plus how to contact support.'
}

/* =========================================
   HERO
========================================= */

export const hero = {
  firstLine: 'How can we',

  rotatingLines: [
    'help?',
    'support you?',
    'get you started?'
  ],

  description:
    'Search our guides, start with the basics, or ask the SaaSBeds support team .'
}

/* =========================================
   SEARCH
========================================= */

export const search = {
  label: 'Search the help centre',

  placeholder: 'Search the help centre',

  popularLabel: 'Popular searches:',

  callText: 'Need a person?'
}

export const popular = [
  'Reset password',
  'Change room rates',
  'Run night audit',
  'Connect OTA'
]

/* =========================================
   CONTACT (used in the empty search state)
========================================= */

export const contact = {
  phone: '0112 000 562',
  phoneHref: 'tel:0112000562'
}

/* =========================================
   CATEGORIES
========================================= */

export const categories = [
  {
    slug: 'getting-started',
    title: 'Getting started',
    description: 'Log in, reset your password and get your team up to speed.',
    icon: 'M12 3l2.5 6H21l-5 4 2 7-6-4-6 4 2-7-5-4h6.5z'
  },
  {
    slug: 'front-desk-pms',
    title: 'Front desk & PMS',
    description: 'Rooms, room types and daily front desk tasks.',
    icon: 'M3 21h18 M5 21V8l7-5 7 5v13 M9 21v-6h6v6'
  },
  {
    slug: 'rates-channels',
    title: 'Rates & channel manager',
    description: 'Change room rates and connect your OTAs.',
    icon: 'M3 17l6-6 4 4 8-10 M15 5h6v6'
  },
  {
    slug: 'booking-engine-website',
    title: 'Booking engine & website',
    description: 'Take direct bookings and manage your hotel website.',
    icon: 'M3 4h18v16H3z M3 9h18 M7 6.5h.01 M11 6.5h.01'
  },
  {
    slug: 'night-audit-reports',
    title: 'Night audit & reports',
    description: 'Close the day and review your reports.',
    icon: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z'
  },
  {
    slug: 'housekeeping-inventory',
    title: 'Housekeeping & inventory',
    description: 'Room status, tasks and stock.',
    icon: 'M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10'
  },
  {
    slug: 'restaurant-pos',
    title: 'Restaurant POS',
    description: 'Orders, billing and room charges from the restaurant.',
    icon: 'M4 3v6a3 3 0 0 0 6 0V3 M7 3v18 M17 3c-2 3-3 6-3 9h5 M19 3v18'
  },
  {
    slug: 'hrm',
    title: 'HRM',
    description: 'Staff records, attendance and payroll.',
    icon: 'M16 20v-1.5a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4V20 M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M20 20v-1.5a4 4 0 0 0-3-3.9 M16 4.2a3.5 3.5 0 0 1 0 6.6'
  },
  {
    slug: 'ai-receptionist',
    title: 'AI Receptionist',
    description: 'Ask questions in plain language inside the console.',
    icon: 'M12 3v3 M5 8h14v10H5z M9 13h.01 M15 13h.01 M3 12v3 M21 12v3'
  },
  {
    slug: 'account-billing',
    title: 'Account & billing',
    description: 'Users, access rights and your plan.',
    icon: 'M3 5h18v14H3z M3 10h18 M7 15h4'
  }
]

/* =========================================
   QUICK ANSWERS
   start: true  → shown in "Start here"
========================================= */

export const answers = [
  {
    id: 'qa-login',
    category: 'getting-started',
    start: true,
    question: 'How do I log in to SaaSBeds?',
    answer: 'Go to partners.saasbeds.com/console and sign in with your user account.',
    link: {
      label: 'Open the console',
      href: 'https://partners.saasbeds.com/console'
    }
  },
  {
    id: 'qa-password',
    category: 'getting-started',
    start: true,
    question: 'How do I reset my SaaSBeds password?',
    answer: 'Use the “Forgot password” link on the login page.'
  },
  {
    id: 'qa-contact',
    category: 'getting-started',
    start: true,
    question: 'How do I contact SaaSBeds support?',
    answer: 'Call 0112 000 562 or use the contact form on the Contact page.',
    link: { label: 'Open contact page', to: '/contact' }
  },
  {
    id: 'qa-training',
    category: 'getting-started',
    start: true,
    question: 'Is there training for new staff?',
    answer:
      'Yes. Use the help centre guides, and ask the team about onboarding sessions.',
    link: { label: 'See onboarding', to: '/solutions/onboarding' }
  },
  {
    id: 'qa-user',
    category: 'account-billing',
    start: true,
    question: 'How do I add a new user?',
    answer:
      'Add users in the admin panel. You need Super Admin or admin rights.'
  },
  {
    id: 'qa-hours',
    category: 'getting-started',
    question: 'What are SaaSBeds support hours?',
    answer: 'Call 0112 000 562 to confirm the current support hours for your plan.'
  },
  {
    id: 'qa-room-type',
    category: 'front-desk-pms',
    question: 'How do I add a new room type?',
    answer: 'Open the admin panel and go to rooms and room types.'
  },
  {
    id: 'qa-rates',
    category: 'rates-channels',
    question: 'How do I change room rates?',
    answer:
      'Use the Rate Manager table, where rates are set by date and rate plan.'
  },
  {
    id: 'qa-ota',
    category: 'rates-channels',
    question: 'How do I connect a new OTA?',
    answer: 'Contact support and the team will map the channel with you.',
    link: { label: 'See integrations', to: '/integrations' }
  },
  {
    id: 'qa-night-audit',
    category: 'night-audit-reports',
    question: 'How do I run the night audit?',
    answer: 'Open Night Audit and follow the guided steps.'
  }
]

/* =========================================
   ARTICLE TEMPLATE
========================================= */

export const steps = [
  {
    title: 'One task per article',
    description: 'Each help article covers a single task, so you find the answer fast.'
  },
  {
    title: 'Numbered steps with screenshots',
    description: 'Follow along on screen while you work in the console.'
  },
  {
    title: 'Was this helpful?',
    description: 'Tell us if an article worked, and jump to related articles.'
  }
]

/* =========================================
   FAQ (bottom of page)
========================================= */

export const helpCentreFaq = {
  title: 'Frequently Asked Questions',

  description: 'Quick answers about using SaaSBeds and reaching support.',

  items: [
    {
      id: 'help-1',
      question: 'How do I contact SaaSBeds support?',
      answer:
        'Call 0112 000 562 or use the contact form on the Contact page. The support team is based in Colombo.'
    },
    {
      id: 'help-2',
      question: 'What are SaaSBeds support hours?',
      answer:
        'Call 0112 000 562 to confirm the current support hours for your plan.'
    },
    {
      id: 'help-3',
      question: 'How do I log in to SaaSBeds?',
      answer: 'Go to partners.saasbeds.com/console and sign in with your user account.'
    },
    {
      id: 'help-4',
      question: 'How do I reset my SaaSBeds password?',
      answer: 'Use the “Forgot password” link on the login page.'
    },
    {
      id: 'help-5',
      question: 'How do I add a new room type?',
      answer: 'Open the admin panel and go to rooms and room types.'
    },
    {
      id: 'help-6',
      question: 'How do I change room rates?',
      answer: 'Use the Rate Manager table, where rates are set by date and rate plan.'
    },
    {
      id: 'help-7',
      question: 'How do I run the night audit?',
      answer: 'Open Night Audit and follow the guided steps.'
    },
    {
      id: 'help-8',
      question: 'How do I add a new user?',
      answer:
        'Add users in the admin panel. You need Super Admin or admin rights to do this.'
    },
    {
      id: 'help-9',
      question: 'How do I connect a new OTA?',
      answer: 'Contact support and the team will map the channel with you.'
    },
    {
      id: 'help-10',
      question: 'Is there training for new staff?',
      answer:
        'Yes. New staff can use the help centre guides, and onboarding sessions are available with the team.'
    }
  ]
}
