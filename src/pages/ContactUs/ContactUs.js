export const seo = {
  url: '/contact/',
  title: 'Contact SaaSBeds | Sales & Support',
  description:
    'Call 0112 000 562 or send a message to SaaSBeds sales and support in Colombo.'
}

export const contactHeroData = {
  eyebrow: 'Contact SaaSBeds',
  title: 'Talk to us',
  subtitle:
    'Have a question, want to book a demo, or need support? Our team in Colombo is available to help your property.',
  phone: '0112 000 562',
  email: 'info@saasbeds.com',
  hours: 'Mon – Fri, 9:00 AM – 6:00 PM (SLST)',
  cards: [
    {
      id: 'Sales',
      icon: 'sales',
      title: 'Sales',
      badge: 'Book a demo',
      line1: 'See SaaSBeds with your own rooms & rates',
      line2: 'Free 30-minute online or Colombo demo',
      actionText: 'Select Sales inquiry'
    },
    {
      id: 'Support',
      icon: 'support',
      title: 'Support',
      badge: 'Existing customers',
      line1: 'Phone: 0112 000 562',
      line2: 'Setup, training & daily console support',
      actionText: 'Select Support inquiry'
    },
    {
      id: 'Partners',
      icon: 'partners',
      title: 'Partners',
      badge: 'Resellers & integrations',
      line1: 'Resell SaaSBeds or refer properties',
      line2: 'OTA, payment & PBX integrations',
      actionText: 'Select Partners inquiry'
    }
  ],
  offices: [
    {
      id: 'colombo',
      label: 'Sri Lanka Headquarters',
      company: 'Sepova (Pvt) Ltd',
      address: '207/09 Dharmapala Mawatha, Colombo 07, Sri Lanka',
      note: 'Office visits available by appointment',
      mapHref: 'https://maps.app.goo.gl/6ayCMpsBi7SaasHc7',
      mapLabel: 'Open in Google Maps'
    },
    {
      id: 'usa',
      label: 'United States Office',
      company: 'Sepova LLC',
      address: 'Bethlehem, Pennsylvania, USA',
      note: 'International operations & partnerships'
    }
  ],
  formSection: {
    title: 'Send Us a Message',
    subtitle:
      'Share your property details below and our team in Colombo will reply within one business day.'
  }
}

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'SaaSBeds — Sepova (Pvt) Ltd',
  url: 'https://saasbeds.com/contact/',
  telephone: '+94 11 200 0562',
  email: 'info@saasbeds.com',
  openingHours: 'Mo-Fr 09:00-18:00',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '207/09 Dharmapala Mawatha',
    addressLocality: 'Colombo 07',
    addressCountry: 'LK'
  }
}

export const contactUsFaq = {
  title: 'Frequently Asked Questions',
  description:
    'Quick answers on reaching SaaSBeds sales, customer support, and our offices.',
  items: [
    {
      id: 'contact-1',
      question: 'What is the SaaSBeds phone number?',
      answer: '0112 000 562.'
    },
    {
      id: 'contact-2',
      question: 'What is the SaaSBeds email?',
      answer:
        'You can reach our team at info@saasbeds.com or call 0112 000 562 directly.'
    },
    {
      id: 'contact-3',
      question: 'Where is the SaaSBeds office?',
      answer: '207/09 Dharmapala Mawatha, Colombo 07.'
    },
    {
      id: 'contact-4',
      question: 'Can I email SaaSBeds support?',
      answer:
        'Yes. You can email info@saasbeds.com, call support on 0112 000 562, or send a message using the form above.'
    },
    {
      id: 'contact-5',
      question: 'How fast will you reply?',
      answer: 'Our team in Colombo typically replies within one business day.'
    },
    {
      id: 'contact-6',
      question: 'How do I book a demo?',
      answer:
        'Choose Sales in the form above, use Book a demo, or call sales on 0112 000 562.'
    },
    {
      id: 'contact-7',
      question: 'How do I get support as a customer?',
      answer:
        'Call support on 0112 000 562, select Support in the form above, or use the help centre.'
    },
    {
      id: 'contact-8',
      question: 'Can I visit the office?',
      answer: 'Yes, by appointment.'
    },
    {
      id: 'contact-9',
      question: 'Do you have a US office?',
      answer: 'Yes, Sepova LLC in Bethlehem, Pennsylvania.'
    },
    {
      id: 'contact-10',
      question: 'Can I contact you about partnerships?',
      answer: 'Yes, choose Partners on the form.'
    }
  ]
}