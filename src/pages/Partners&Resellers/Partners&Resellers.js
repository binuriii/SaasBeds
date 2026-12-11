import partnerHeroImg from '../../assets/Partners&Sellers/Userschecking.webp'

export const seo = {
  url: '/partners/',
  title: 'SaaSBeds Partner Program | Resellers & Agencies',
  description:
    'Become a SaaSBeds partner. Resell hotel software, refer properties or build integrations.'
}

export const hero = {
  firstLine: 'Grow with SaaSBeds',
  secondLine: 'for hospitality partners',
  rotatingLines: [
    'for hospitality partners',
    'as a regional software reseller',
    'as a hotel consultant or agency',
    'through certified tech integrations'
  ],
  description:
    'Become a SaaSBeds partner. Resell cloud hotel management software, refer independent properties, or build integrations across online travel agencies, payment gateways, and hotel phone systems.',
  primaryText: 'Book a demo',
  primaryHref: 'https://saasbeds.com/book-a-demo/'
}

/* ==================================================
   SECTION 2 — PARTNER TRACKS BENTO (RateManagerFeatures Layout)
================================================== */

export const partnerTracksBento = {
  heading: {
    title: 'Four ways to partner with SaaSBeds',
    description:
      'Choose the partnership track that fits your business—from reselling our cloud hotel console to integrating hospitality hardware and payment tools.'
  },

  overviewCard: {
    title: 'Resellers & regional partners',
    description:
      'Offer the full SaaSBeds cloud console—PMS, channel manager, booking engine, and restaurant POS—to hotels, resorts, and villas.',
    tracks: ['Resellers', 'Agencies', 'Tech & Tours'],
    currencies: ['LKR', 'USD'],
    columns: [
      { short: 'SUITE', label: 'Platform scope' },
      { short: 'BILLING', label: 'Currency support' },
      { short: 'SETUP', label: 'Colombo onboarding' }
    ],
    rows: [
      { label: 'Resellers', values: ['Full Cloud', 'LKR & USD', 'Included'] },
      { label: 'Agencies', values: ['Direct Web', '0% OTA Fee', 'Co-Selling'] },
      { label: 'Operators', values: ['Allotments', 'Live Rates', 'Instant'] }
    ]
  },

  agenciesCard: {
    title: 'Hotel consultants & agencies',
    description:
      'Equip hospitality clients with unified front-desk operations and direct booking websites.',
    chips: ['Consultants', 'Agencies'],
    bundle: {
      name: 'Complete Hospitality Stack',
      includes: 'PMS · Channel Manager · Booking Engine · POS'
    },
    highlights: [
      { label: 'Partner Join Fee', value: 'Free', tone: 'blue' },
      { label: 'Commission', value: 'Recurring', tone: 'pink' }
    ]
  },

  techCard: {
    title: 'Technology partners',
    description:
      'Integrate OTAs, payment gateways, accounting tools, or hotel PBX phone systems.',
    rows: [
      { label: 'OTA & Payment APIs', value: 'Connected' },
      { label: 'Hotel PBX & POS', value: 'Synced' }
    ],
    note: 'Certified integration'
  },

  operatorsCard: {
    title: 'Tour operators',
    description:
      'Connect DMCs and tour operators with contracted hotel rates and live allotments.',
    badge: 'B2B Operator Panel',
    items: [
      { name: 'Contracted room rates', status: 'Live' },
      { name: 'Instant allotment sync', status: 'Confirmed' }
    ]
  },

  tracksDirectory: {
    title: 'Choose your partner track',
    description:
      'Select any partnership track below to jump directly to the application form.',
    badge: 'Partner Program',
    rows: [
      {
        id: 'Resellers',
        name: 'Resellers',
        status: 'Apply as reseller'
      },
      {
        id: 'Hotel Consultants & Agencies',
        name: 'Hotel Consultants & Agencies',
        status: 'Apply as agency'
      },
      {
        id: 'Technology Partners',
        name: 'Technology Partners',
        status: 'Apply as tech partner'
      },
      {
        id: 'Tour Operators',
        name: 'Tour Operators',
        status: 'Apply as operator'
      }
    ],
    footer: 'Backed by our Colombo onboarding, training & support team'
  }
}

export const partnerTracksData = {
  eyebrow: 'Partner Program',
  headingLine1: 'Four Ways To Partner',
  headingLine2: 'With SaaSBeds',
  subtitle:
    'Choose the partnership track that fits your business—from reselling our cloud hotel console to integrating hospitality hardware and payment tools.',
  partnerTypes: [
    {
      id: 'Resellers',
      title: 'Resellers',
      description:
        'Offer the full SaaSBeds cloud console—PMS, channel manager, booking engine, and restaurant POS—to hotels, resorts, and villas in your region.',
      ctaText: 'Apply as reseller'
    },
    {
      id: 'Hotel Consultants & Agencies',
      title: 'Hotel Consultants & Agencies',
      description:
        'Equip your hospitality clients with unified front-desk operations, direct booking websites, and live OTA rate sync backed by our Colombo team.',
      ctaText: 'Apply as agency'
    },
    {
      id: 'Technology Partners',
      title: 'Technology Partners',
      description:
        'Integrate online travel agencies, payment gateways, accounting tools, or hotel PBX phone systems directly with the SaaSBeds platform.',
      ctaText: 'Apply as tech partner'
    },
    {
      id: 'Tour Operators',
      title: 'Tour Operators',
      description:
        'Connect destination management companies and tour operators with contracted hotel rates, allotments, and instant digital reservation tracking.',
      ctaText: 'Apply as operator'
    }
  ]
}

/* ==================================================
   SECTION 3 — PARTNER BENEFITS & HOW IT WORKS (FoodOrderingFeatureRows Layout)
================================================== */

export const partnerBenefitsBentoIntro = {
  eyebrow: '+ Partner Benefits',
  title: 'Built To Help Your Hospitality Network Succeed',
  description:
    'Recurring commissions, dedicated product training from our Colombo team, co-marketing kits, and a clear four-step path to launch.'
}

export const partnerBenefitsBentoCards = {
  program: {
    title: 'How The Partner Program Works',
    description:
      'Apply, onboard with our Colombo specialists, introduce SaaSBeds to properties, and grow recurring revenue.',
    image: partnerHeroImg,
    alt: 'Hospitality specialists and partners collaborating on the SaaSBeds cloud console',
    pills: ['01 Apply', '02 Onboard', '03 Sell', '04 Earn'],
    cta: 'Apply now'
  },

  workflow: {
    title: 'Four-Step Partner Path',
    description:
      'From application to recurring revenue while our team handles property setup and support.',
    feed: [
      {
        id: '01 · Apply & 02 · Onboard',
        time: 'Colombo training & sandbox demo access',
        status: 'Free to join',
        tone: 'lime'
      },
      {
        id: '03 · Sell & Launch',
        time: 'Refer hotels, resorts, villas or integrations',
        status: 'Sales kits',
        tone: 'white'
      },
      {
        id: '04 · Earn Recurring Revenue',
        time: 'Setup, data import & 0112 000 562 support included',
        status: 'Active',
        tone: 'green'
      }
    ],
    note: 'Setup & support handled',
    value: '4',
    suffix: 'simple steps'
  },

  commission: {
    title: 'Recurring Commission',
    description:
      'Earn structured referral and reseller commissions across active properties, tailored to your partnership tier and room volume.',
    chip: 'Structured partner tiers',
    listing: {
      initial: '$',
      name: 'Active Property Portfolio',
      meta: 'LKR & USD recurring payout',
      status: 'Tiered'
    },
    footnote: 'Free to join · Tailored to your tier and room volume'
  },

  training: {
    title: 'Dedicated Product Training',
    description:
      'Receive hands-on onboarding sessions, sandbox demo accounts, and step-by-step video guides from our product specialists in Colombo.',
    tickets: [
      {
        channel: 'Colombo Team',
        id: 'Live',
        tone: 'lime',
        lines: ['Live onboarding sessions', 'Sandbox demo accounts']
      },
      {
        channel: 'Self-Paced',
        id: '24/7',
        tone: 'green',
        lines: ['Step-by-step video guides', 'Property setup guides']
      }
    ],
    outputs: [
      { label: 'Sandbox', value: 'Full demo console' },
      { label: 'Specialists', value: 'Colombo product team' },
      { label: 'Cost', value: 'Included free' }
    ]
  },

  marketing: {
    title: 'Co-Marketing & Sales Kits',
    description:
      'Access ready-to-share product decks, brochures, solution briefs, and joint promotional campaigns for your hospitality audience.',
    week: [
      { label: 'Decks', dineIn: 68, online: 34 },
      { label: 'Briefs', dineIn: 76, online: 42 },
      { label: 'Demos', dineIn: 84, online: 48 },
      { label: 'Events', dineIn: 72, online: 44 },
      { label: 'Social', dineIn: 88, online: 56 },
      { label: 'Co-op', dineIn: 94, online: 62 },
      { label: 'Leads', dineIn: 82, online: 52 }
    ],
    legend: ['Sales kits', 'Co-marketing'],
    note: 'Partner enablement',
    headline: 'Ready to share'
  }
}

export const partnerBenefitsData = {
  eyebrow: 'Partner Benefits',
  heading: 'Built To Help Your Hospitality Network Succeed',
  benefits: [
    {
      id: 'commission',
      icon: 'commission',
      title: 'Recurring Commission',
      description:
        'Earn structured referral and reseller commissions across active properties, tailored to your partnership tier and room volume.'
    },
    {
      id: 'training',
      icon: 'training',
      title: 'Dedicated Product Training',
      description:
        'Receive hands-on onboarding sessions, sandbox demo accounts, and step-by-step video guides from our product specialists in Colombo.'
    },
    {
      id: 'co-marketing',
      icon: 'marketing',
      title: 'Co-Marketing & Sales Kits',
      description:
        'Access ready-to-share product decks, brochures, solution briefs, and joint promotional campaigns for your hospitality audience.'
    }
  ],
  stepsHeading: 'How The Partner Program Works',
  steps: [
    {
      number: '01',
      title: 'Apply',
      description:
        'Submit your company details and choose your partner track using the application form on this page.'
    },
    {
      number: '02',
      title: 'Onboard',
      description:
        'Meet our Colombo partnership team for product training, demo console access, and sales material.'
    },
    {
      number: '03',
      title: 'Sell',
      description:
        'Introduce SaaSBeds to hotels, resorts, and villas—or launch your certified technology integration.'
    },
    {
      number: '04',
      title: 'Earn',
      description:
        'Grow recurring partner revenue while our team handles property setup, data import, and technical support.'
    }
  ]
}

export const partnerApplicationData = {
  eyebrow: 'Partner Application',
  heading: 'Apply To Become A SaaSBeds Partner',
  subtitle:
    'Complete the form below and our partnership team in Colombo will review your application and respond within two business days.',
  contactPrompt: 'Have a specific integration or regional proposal first?',
  contactLinkText: 'Contact Us',
  contactLinkHref: '/contact'
}

export const partnersFaq = {
  title: 'Frequently Asked Questions',
  description:
    'Answers on joining the SaaSBeds Partner Program, training, commissions, and customer support.',
  items: [
    {
      id: 'partner-1',
      question: 'How do I become a SaaSBeds partner?',
      answer: 'Apply using the form on this page.'
    },
    {
      id: 'partner-2',
      question: 'Who can be a partner?',
      answer: 'Resellers, consultants, agencies and technology companies.'
    },
    {
      id: 'partner-3',
      question: 'How much commission do partners earn?',
      answer:
        'Commission tiers depend on your partnership track and property volume. Apply on this page to receive our partner commission schedule.'
    },
    {
      id: 'partner-4',
      question: 'Is there a fee to join?',
      answer: 'No, applying to join the SaaSBeds Partner Program is free.'
    },
    {
      id: 'partner-5',
      question: 'Do partners get training?',
      answer:
        'Yes. Partners receive live online product training with our Colombo team, sandbox demo access, and step-by-step video guides.'
    },
    {
      id: 'partner-6',
      question: 'Can I resell SaaSBeds outside Sri Lanka?',
      answer:
        'Yes. SaaSBeds supports multi-currency pricing in LKR and USD and works with partners in Sri Lanka and internationally.'
    },
    {
      id: 'partner-7',
      question: 'Can I integrate my product with SaaSBeds?',
      answer: 'Yes, apply as a technology partner.'
    },
    {
      id: 'partner-8',
      question: 'Do partners get sales material?',
      answer:
        'Yes. Approved partners receive presentation decks, product brochures, demo environments, and co-marketing material.'
    },
    {
      id: 'partner-9',
      question: 'How are partner customers supported?',
      answer:
        'Our Colombo team handles property setup, data import, staff training, and ongoing support on 0112 000 562 alongside your partner relationship.'
    },
    {
      id: 'partner-10',
      question: 'How long does approval take?',
      answer:
        'Our partnership team reviews applications promptly and typically responds within two business days.'
    }
  ]
}