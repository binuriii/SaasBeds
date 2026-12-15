import { demoHref } from '../Integrations.js'
import { channels } from '../IntegrationDirectory/IntegrationDirectoryData.js'

const channelContent = {
  'booking-com': {
    intro: 'Explore how Booking.com room inventory, daily rates and reservations can fit into your SaaSBeds workflow.',
    tips: [
      'Keep room names and occupancy settings aligned with your Booking.com listings.',
      'Review cancellation policies and rate plans before mapping rooms.',
      'Check availability in the extranet after setup.'
    ],
    question: 'Can I manage Booking.com rate plans?',
    answer: 'Confirm which Booking.com rate plans can be mapped with the SaaSBeds team.'
  },
  agoda: {
    intro: 'Explore how Agoda distribution can work alongside direct reservations in one hotel management platform.',
    tips: [
      'Make sure your Agoda room types match the rooms in SaaSBeds.',
      'Review currency and rate settings before mapping.',
      'Check your Agoda promotions separately from standard room rates.'
    ],
    question: 'Will Agoda promotions sync?',
    answer: 'Confirm promotion and rate-plan support before enabling the connection. Some settings may need to remain in the OTA extranet.'
  },
  expedia: {
    intro: 'Explore how Expedia rates, inventory and reservations can be managed with your property operations.',
    tips: [
      'Check room and rate-plan identifiers in Expedia Partner Central.',
      'Review occupancy and tax settings before connecting.',
      'Verify prices, inventory and test bookings after mapping.'
    ],
    question: 'Can I manage Expedia rate plans?',
    answer: 'Ask the SaaSBeds team which Expedia rate plans and pricing options are supported.'
  },
  airbnb: {
    intro: 'Explore how Airbnb listings can fit into your property inventory and reservation workflow.',
    tips: [
      'Check that each Airbnb listing corresponds to the intended rentable unit.',
      'Review minimum-stay, house rules and cancellation settings.',
      'Confirm availability and booking behaviour before going live.'
    ],
    question: 'Can I connect multiple Airbnb listings?',
    answer: 'The team can confirm listing eligibility, unit mapping and the supported connection options for your property.'
  }
}

export const setupSteps = [
  { title: 'Confirm the connection', description: 'Contact the SaaSBeds team to verify channel support, requirements and account eligibility.' },
  { title: 'Map your inventory', description: 'Once support is confirmed, match rooms or listings and rate plans with the help of the team.' },
  { title: 'Review and go live', description: 'Verify rates, availability and booking delivery before activating the connection.' }
]

export const syncItems = [
  {
    title: 'Rates',
    description: 'Room prices',
    direction: 'To channel',
    icon: 'M4 17l5-5 4 4 7-8 M15 8h5v5'
  },
  {
    title: 'Availability',
    description: 'Room inventory',
    direction: 'To channel',
    icon: 'M3 5h18v16H3z M7 3v4 M17 3v4 M3 10h18'
  },
  {
    title: 'Bookings',
    description: 'Guest reservations',
    direction: 'To SaaSBeds',
    icon: 'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5'
  }
]

export const integrationDetails = Object.fromEntries(channels.map(channel => {
  const content = channelContent[channel.slug]
  const name = channel.name
  return [channel.slug, {
    ...channel,
    ...content,
    seo: {
      title: `${name} Channel Manager Integration | SaaSBeds`,
      description: `Explore ${name} connectivity with SaaSBeds, rates and availability, booking sync, setup requirements and channel tips.`
    },
    hero: {
      firstLine: `${name} and SaaSBeds`,
      secondLine: 'working together',
      rotatingLines: ['working together', 'connected workflows', 'simpler distribution'],
      description: content.intro,
      primaryText: 'Book a demo',
      primaryHref: demoHref
    },
    faq: {
      title: 'Frequently Asked Questions',
      description: `Your questions about ${name} connectivity.`,
      items: [
        [`Does SaaSBeds connect to ${name}?`, 'Contact the SaaSBeds team to confirm current connection availability and eligibility for your property.'],
        [`What information can sync with ${name}?`, 'With supported OTA connections, rates and availability go out and bookings return to the OTA register. Exact capabilities depend on the channel and setup.'],
        [`How do I connect ${name}?`, 'Contact the SaaSBeds team to verify support and review account, room and rate mapping requirements.'],
        [content.question, content.answer]
      ].map(([question, answer], index) => ({ id: `${channel.slug}-${index + 1}`, question, answer }))
    }
  }]
}))