import agentImage1 from '../../../assets/AIAgents/AIAgentsOverview/TwoAgents1.jpg'
import agentImage2 from '../../../assets/AIAgents/AIAgentsOverview/TwoAgents2.jpg'

// Showcase content
export const showcase = {
  title: 'Two agents',

  description:
    'One for your staff, one for your guests. Both work from your live hotel data.',

  features: [
    'AI Receptionist',
    'AI Front Desk Manager',
    'Availability & rates',
    'Draft reservations',
    'Management answers',
    'Answers at any hour',
    'Book direct',
  ],

  primaryText: 'Book a demo',
  primaryHref: 'https://saasbeds.com/book-a-demo/',

  secondaryText: 'See pricing',
  secondaryHref: '/pricing'
}


// Small portrait card
export const teamImage = {
  src: agentImage2,

  alt: 'AI Receptionist helping hotel staff',

  label: 'AI Receptionist · For staff',

  caption:
    'On every page of the console. Answers availability and rate questions, drafts reservations and answers management questions.'
}


// Large image on the right
export const hotelImage = {
  src: agentImage1,

  alt: 'Hotel front desk'
}


// Info column
export const platformInfo = {
  title: 'AI Front Desk Manager',

  subtitle: 'For guests',

  highlight: 'On your website and booking engine',

  description:
    'Answers questions at any hour and guides guests to book direct.'
}


// Floating animated dashboard
export const dashboard = {
  label: 'Working from your live hotel data',

  status: 'Live data',

  lanes: [
    {
      id: 'receptionist',
      icon: 'headset',
      name: 'AI Receptionist',
      audience: 'For staff',
      question: 'Availability and rates for next weekend?',
      reply: 'Here is what is open. Want me to draft the reservation?',
      action: 'Draft reservation'
    },
    {
      id: 'front-desk',
      icon: 'chat',
      name: 'AI Front Desk Manager',
      audience: 'For guests',
      question: 'Do you have a room this weekend?',
      reply: 'Yes, I can help. Shall I guide you to book direct?',
      action: 'Book direct'
    }
  ]
}