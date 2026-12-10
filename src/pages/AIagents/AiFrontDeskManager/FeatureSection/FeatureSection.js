export const featureSectionHeader = {
  eyebrow: '24/7 AI BOOKING ASSISTANT',
  titleLine1: 'Smart AI solutions for',
  titleLine2: 'direct hotel bookings',
  ctaText: 'Book a demo',
  ctaHref: 'https://saasbeds.com/book-a-demo/'
}

export const topChatCard = {
  eyebrow: 'Knows your property.',
  headline: 'Answers from your rooms, facilities and policies.',
  botName: 'AI Front Desk Manager',
  messages: [
    {
      sender: 'guest',
      text: 'What time is check-in and do you have family rooms?'
    },
    {
      sender: 'bot',
      text: 'Check-in is 2:00 PM. Yes—our Family Garden Suite sleeps 4 with breakfast!'
    },
    {
      sender: 'guest',
      text: 'Can I book with airport pickup?'
    },
    {
      sender: 'bot',
      text: 'Yes, private airport transfers can be added right in the booking engine.'
    },
    {
      sender: 'guest',
      text: 'Great, show me rates for this Friday.'
    }
  ]
}

export const topWorkflowCard = {
  eyebrow: 'Guides guests to book.',
  headline: 'Hands over to the booking engine.',
  startNode: 'Guest asks about dates',
  agentNode: {
    label: 'Live Rate & Room Check',
    badge: 'AI Agent'
  },
  routerNode: 'Direct Booking Handover',
  leftBranch: {
    label: 'Booking Engine',
    tag: '0% Commission'
  },
  rightBranch: {
    label: 'Front Desk',
    tag: 'Staff Handover'
  }
}

export const bottomFeatureCards = [
  {
    id: 'live-availability-prices',
    icon: 'rates',
    title: 'Live availability and prices.',
    description: 'Reads rates from SaaSBeds.'
  },
  {
    id: 'suggests-extras',
    icon: 'extras',
    title: 'Suggests extras.',
    description: 'Packages, meal plans and transfers.'
  },
  {
    id: 'passes-complex-requests',
    icon: 'handover',
    title: 'Passes complex requests to staff.',
    description: 'Routes custom enquiries directly to your hotel team.'
  }
]