import staffImg from '../../../../assets/PlatformOverview/staff.avif'
import hotelImg from '../../../../assets/PlatformOverview/hotel.avif'

export const showcase = {
  title: 'One system, Seven areas',

  description:
    'Every department works from the same live data, with bookings, rates, guests, back-office operations and reporting connected in one admin console.',

  features: [
    'Overview',
    'Daily operations',
    'Rooms & rates',
    'Guests & sales',
    'Add-on modules',
    'Insights',
    'Administration'
  ],

  primaryText: 'Book a demo',
  primaryHref: 'https://saasbeds.com/book-a-demo/',

  secondaryText: 'See pricing',
  secondaryHref: '/pricing'
}

export const teamImage = {
  src: staffImg,
  alt: 'Hotel management staff',
  label: 'One login for your group',
  caption: 'Every property, connected.'
}

export const hotelImage = {
  src: hotelImg,
  alt: 'Hotel exterior and swimming pool'
}

export const platformInfo = {
  title: 'A command centre for every property',

  subtitle: 'Built around your daily operations',

  highlight: 'One property switcher',

  description:
    'See arrivals, departures, revenue and occupancy in one dashboard. Manage seasonal direct rates and daily OTA prices separately, while keeping your entire group connected.'
}

export const dashboard = {
  metrics: [
    {
      label: 'Platform areas',
      value: '07',
      unit: 'Areas'
    },
    {
      label: 'Ready-made reports',
      value: '27',
      unit: 'Reports'
    }
  ],

  label: 'One connected console',

  status: 'LKR / USD',

  bars: 14,

  activeBars: 9
}