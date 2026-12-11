import oneCloudConsoleImg from '../../assets/AboutUs/OneCloudConsole.webp'
import posTabImg from '../../assets/AboutUs/POS_Tab.webp'
import hotelExteriorImg from '../../assets/AboutUs/Hotel_Exterior.webp'
import aiReceptionistImg from '../../assets/AIAgents/AIReceptionist/AIReceptionist.webp'

import coverage1Img from '../../assets/HRM/step1.avif'
import coverage2Img from '../../assets/HRM/step2.avif'
import coverage3Img from '../../assets/HRM/step3.avif'

/* ==================================================
   SEO & HERO SECTION (Kept from News&Press.js)
================================================== */

export const seo = {
  url: '/press/',
  title: 'SaaSBeds News & Press | Media Kit',
  description: 'SaaSBeds announcements, press coverage and media kit.'
}

export const hero = {
  firstLine: 'News and press',
  secondLine: 'announcements & media kit',
  rotatingLines: [
    'announcements & media kit',
    'product & AI platform launches',
    'hospitality industry coverage',
    'official brand assets & press contact'
  ],
  description:
    'Read the latest product announcements from SaaSBeds and Sepova, browse hospitality technology coverage, download official logos and screenshots, or connect with our media team.',
  primaryText: 'Download media kit',
  primaryHref: '#media-kit'
}

/* ==================================================
   SECTION 1 — PRESS RELEASES (DATE, HEADLINE, SUMMARY)
================================================== */

export const pressReleasesIntro = {
  eyebrow: '+ Press Releases',
  title: 'Latest Announcements From SaaSBeds',
  description:
    'Official product milestones, platform releases, and company updates from Sepova (Pvt) Ltd in Colombo and Sepova LLC in the United States.',
  note: 'Complimentary data import, on-site or online staff training, and dedicated local support on 0112 000 562.',
  image: oneCloudConsoleImg,
  alt: 'SaaSBeds unified cloud console for regional hospitality'
}

export const pressReleases = [
  {
    id: '01',
    date: 'November 2026',
    category: 'Product Launch',
    title: 'SaaSBeds Introduces Built-In AI Receptionist And AI Front Desk Manager For Hotels',
    summary:
      'Hospitality teams can now query live room availability, seasonal rates, and front-desk operations inside the cloud console while an AI Front Desk Manager guides website visitors toward commission-free direct bookings.',
    highlights: [
      'Live inventory-aware AI Receptionist for front-desk staff',
      '24/7 website and booking engine assistant for direct guests'
    ],
    image: aiReceptionistImg,
    alt: 'SaaSBeds AI Receptionist and AI Front Desk Manager'
  },
  {
    id: '02',
    date: 'September 2026',
    category: 'Platform Release',
    title: 'SaaSBeds Unifies PMS, Channel Manager, Restaurant POS, And HRM In One Dual-Currency Console',
    summary:
      'Built for independent hotels, resorts, villas, and restaurant outlets, the unified cloud platform connects front-desk calendars, OTA rate tables, kitchen display screens, and shift payroll with native LKR and USD tracking.',
    highlights: [
      'Real-time sync with Booking.com, Agoda, Expedia, and Airbnb',
      'Automatic restaurant bill posting straight to guest room folios'
    ],
    image: posTabImg,
    alt: 'SaaSBeds dual-currency PMS and restaurant POS console'
  },
  {
    id: '03',
    date: 'July 2026',
    category: 'Company News',
    title: 'Sepova Expands Hospitality Engineering And Support Operations Across Colombo And Pennsylvania',
    summary:
      'With product engineering, free property onboarding, and local phone support anchored in Colombo 07 alongside Sepova LLC in Bethlehem, Pennsylvania, SaaSBeds accelerates support for regional and international properties.',
    highlights: [
      'Complimentary data import and on-site or online staff training',
      'Dedicated local support line on 0112 000 562'
    ],
    image: hotelExteriorImg,
    alt: 'Independent hospitality property supported by Sepova in Colombo'
  }
]

/* ==================================================
   SECTION 2 — COVERAGE LINKS & INDUSTRY FEATURES
================================================== */

export const coverageHeading = {
  eyebrow: '+ In The News',
  title: 'Press Coverage & Industry Features',
  description:
    'Editorial analyses, regional hospitality coverage, and media links highlighting how independent properties run on SaaSBeds.'
}

export const coveragePanels = [
  {
    id: 'hospitality-tech-review',
    label: 'Hospitality Tech Review · October 2026',
    title: 'How Unified Cloud Consoles Are Replacing Fragmented Hotel Software In South Asia',
    ctaText: 'Open coverage link',
    ctaHref:
      'mailto:press@saasbeds.com?subject=Coverage%20Link%20-%20Hospitality%20Tech%20Review',
    image: coverage1Img,
    steps: [
      {
        number: '01',
        text: 'A closer look at how SaaSBeds connects front-desk operations, OTA rate management, and direct booking engines for independent properties.'
      },
      {
        number: '02',
        text: 'Replaces disconnected spreadsheets and separate POS tills with one cloud console built in Colombo.'
      }
    ],
    windows: [
      {
        title: 'Hospitality Tech Review',
        tag: 'October 2026',
        fields: [
          { label: 'Focus', value: 'Unified Console' },
          { label: 'Region', value: 'South Asia' }
        ],
        lines: [
          { label: 'Front desk & OTA rate sync', value: 'Featured', tone: 'green' },
          { label: 'Coverage brief & link', value: 'Available', tone: 'lime' }
        ]
      }
    ]
  },
  {
    id: 'sl-travel-digest',
    label: 'Sri Lanka Travel & Tourism Digest · August 2026',
    title: 'Helping Boutique Hotels And Villas Grow Commission-Free Direct Bookings',
    ctaText: 'Open coverage link',
    ctaHref:
      'mailto:press@saasbeds.com?subject=Coverage%20Link%20-%20Sri%20Lanka%20Travel%20%26%20Tourism%20Digest',
    image: coverage2Img,
    steps: [
      {
        number: '01',
        text: 'Examining themed hotel websites, seasonal rate plans, and multi-currency LKR/USD reporting built in Colombo.'
      },
      {
        number: '02',
        text: 'Helps independent resorts and villas convert direct guests without paying third-party OTA commissions.'
      }
    ],
    windows: [
      {
        title: 'Sri Lanka Travel & Tourism Digest',
        tag: 'August 2026',
        fields: [
          { label: 'Segment', value: 'Hotels & Villas' },
          { label: 'Currencies', value: 'LKR & USD' }
        ],
        lines: [
          { label: 'Commission-free direct booking', value: 'Highlighted', tone: 'lime' }
        ]
      },
      {
        title: 'Editorial Coverage',
        tag: 'Media Link',
        lines: [
          { label: 'Themed websites & seasonal rates', value: 'Covered', tone: 'green' },
          { label: 'Press inquiry', value: 'press@saasbeds.com' }
        ]
      }
    ]
  },
  {
    id: 'cloud-software-weekly',
    label: 'Cloud Software Weekly · June 2026',
    title: 'Bringing Practical AI Assistants To Hotel Front Desks And Reservation Teams',
    ctaText: 'Open coverage link',
    ctaHref:
      'mailto:press@saasbeds.com?subject=Coverage%20Link%20-%20Cloud%20Software%20Weekly',
    image: coverage3Img,
    steps: [
      {
        number: '01',
        text: 'How staff-facing reservation drafting and round-the-clock guest Q&A streamline daily hospitality workflows.'
      },
      {
        number: '02',
        text: 'Every AI response draws from verified PMS inventory and requires staff confirmation before finalizing bookings.'
      }
    ],
    windows: [
      {
        title: 'Cloud Software Weekly',
        tag: 'June 2026',
        lines: [
          { label: 'AI Receptionist (Staff)', value: 'Verified PMS data', tone: 'green' },
          { label: 'AI Front Desk Manager', value: '24/7 Guest Q&A', tone: 'lime' }
        ],
        stages: ['Live Inventory', 'Staff Drafts', 'Direct Checkout'],
        active: 1
      },
      {
        title: 'Press & Media Desk',
        tag: 'Coverage',
        lines: [
          { label: 'Article brief & link', value: 'Ready to share' },
          { label: 'Colombo & US Press Office', value: 'Sepova' }
        ]
      }
    ]
  }
]

/* ==================================================
   SECTION 3 — MEDIA KIT & PRESS CONTACT
================================================== */

export const mediaKitHeading = {
  eyebrow: '+ Media Resources',
  title: 'Media Kit & Press Contact',
  description:
    'Download official brand marks, high-resolution product screenshots, company boilerplate copy, or reach our communications team directly.'
}

export const mediaKitAssets = [
  {
    id: 'logos',
    badge: 'Brand Identity',
    title: 'Logo files',
    description:
      'Official SaaSBeds and Sepova primary wordmarks, monochrome lockups, and app icons in vector SVG and transparent PNG formats.',
    formats: ['SVG Vector', 'PNG (Light & Dark)', 'Brand Guidelines'],
    ctaText: 'Request logo pack',
    ctaHref: 'mailto:press@saasbeds.com?subject=Media%20Kit%20-%20Logo%20Files'
  },
  {
    id: 'screenshots',
    badge: 'Product UI',
    title: 'Product screenshots',
    description:
      'High-resolution desktop and tablet captures of the Front Desk Tape Chart, Channel Manager, Restaurant POS, HRM, and AI Receptionist.',
    formats: ['WebP / PNG 2x', 'Console Views', 'Mobile & Tablet'],
    ctaText: 'Request screenshots',
    ctaHref:
      'mailto:press@saasbeds.com?subject=Media%20Kit%20-%20Product%20Screenshots'
  }
]

export const boilerplateInfo = {
  badge: 'Company Overview',
  title: 'Boilerplate',
  text: 'SaaSBeds is a unified cloud hospitality platform built by Sepova (Pvt) Ltd in Colombo, Sri Lanka, and Sepova LLC in Bethlehem, Pennsylvania. Designed for independent hotels, resorts, villas, and restaurant outlets, SaaSBeds brings front-desk PMS, OTA channel management, commission-free booking engines, restaurant POS, housekeeping, HRM, and built-in AI assistants into a single dual-currency (LKR and USD) console.'
}

export const pressContact = {
  badge: 'Media Inquiries',
  title: 'Press contact',
  description:
    'For interviews, product briefings, high-resolution asset packages, or commentary on regional hospitality technology:',
  details: [
    { label: 'Press & Media Email', value: 'press@saasbeds.com', href: 'mailto:press@saasbeds.com' },
    { label: 'Colombo Office', value: 'Sepova (Pvt) Ltd, 207/09 Dharmapala Mawatha, Colombo 07, Sri Lanka' },
    { label: 'US Office', value: 'Sepova LLC, Bethlehem, Pennsylvania' },
    { label: 'Local Support & Desk', value: '0112 000 562', href: 'tel:+94112000562' }
  ],
  ctaText: 'Email press team',
  ctaHref: 'mailto:press@saasbeds.com?subject=Press%20Inquiry%20-%20SaaSBeds'
}

/* ==================================================
   PRESS & MEDIA FAQ (Kept from News&Press.js)
================================================== */

export const pressFaq = {
  title: 'Frequently Asked Questions',
  description:
    'Quick answers for journalists, editors, event organizers, and partners.',
  items: [
    {
      id: 'press-1',
      question: 'Where can I find SaaSBeds news?',
      answer: 'On this page.'
    },
    {
      id: 'press-2',
      question: 'Who do I contact for media?',
      answer:
        'Contact our press team at press@saasbeds.com or call our Colombo office on 0112 000 562.'
    },
    {
      id: 'press-3',
      question: 'Can I use the SaaSBeds logo?',
      answer: 'Yes, from the media kit, following the brand rules.'
    },
    {
      id: 'press-4',
      question: 'Is there a company boilerplate?',
      answer: 'Yes, in the media kit.'
    },
    {
      id: 'press-5',
      question: 'Can I interview your founder?',
      answer: 'Contact the press team.'
    },
    {
      id: 'press-6',
      question: 'Are there product screenshots?',
      answer: 'Yes, in the media kit.'
    },
    {
      id: 'press-7',
      question: "What are SaaSBeds' latest announcements?",
      answer: 'See press releases.'
    },
    {
      id: 'press-8',
      question: 'Has SaaSBeds won awards?',
      answer:
        'Follow our press releases on this page for company milestones, recognition, and product awards.'
    },
    {
      id: 'press-9',
      question: 'Is SaaSBeds speaking at events?',
      answer:
        'Yes, our team participates in hospitality technology and tourism forums. Contact the press team for speaking requests.'
    },
    {
      id: 'press-10',
      question: 'How do I get press releases by email?',
      answer:
        'Email press@saasbeds.com to join our media distribution list for upcoming announcements.'
    }
  ]
}