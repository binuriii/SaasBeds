import bookingLogo from '../../../../assets/logos/booking.png'
import agodaLogo from '../../../../assets/logos/airbnb.png'
import expediaLogo from '../../../../assets/logos/expedia.jpg'

// Local feature images
const local = import.meta.glob(
  '../../../../assets/Platform/ChannelManager/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

const isRemote = (v) =>
  /^(https?:)?\/\//i.test(v) || /^(data|blob):/i.test(v)

const stem = (path) =>
  path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()

const resolveImage = (value) => {
  if (!value) return ''

  if (isRemote(value)) return value

  if (value.startsWith('/')) {
    return `${import.meta.env.BASE_URL}${value.slice(1)}`
  }

  const key = Object.keys(local).find(
    (k) => stem(k) === stem(value)
  )

  return key ? local[key] : ''
}

export const channelFeatureRowsIntro = {
  title: 'Rates and bookings, managed in one place',
  description:
    'Set prices, watch every OTA booking arrive and keep a record of each change.'
}

export const channelFeatureRowsCards = [
  {
    eyebrow: '01',
    title: 'Rate calendar',
    description:
      'Click a price to change it, or bulk-update a range in one action.',
    image: resolveImage('FeatureRates1.jpg'),
    alt: 'Hotel revenue manager updating room rates',
    note: 'Bulk update',
    value: '3',
    suffix: 'days in range'
  },
  {
    eyebrow: '02',
    title: 'CM Rate table',
    description:
      'Daily prices per mapped room and rate group, with price rows p1 to p4 under a rate group such as Standard.',
    badge: 'Flexible views',
    meta: 'Any date range, with 7-day, 14-day, 30-day and 3-month views.'
  },
  {
    title: 'OTA booking register',
    description:
      'Every OTA booking by channel, with status and the time it was received, including split stays.'
  },
  {
    title: 'Booking alerts',
    description:
      'Website and OTA booking alerts so nothing is missed.',
    value: '3',
    note: 'New bookings today'
  },
  {
    title: 'Change history',
    description:
      'Every rate edit is logged in the Rate Change Report.',
    heading: 'Rate Change Report',
    note: 'Recent edits'
  }
]

// Rate table

export const rateTableDemo = {
  group: 'Standard',

  days: [
    { label: 'Wed', peak: false },
    { label: 'Thu', peak: false },
    { label: 'Fri', peak: true },
    { label: 'Sat', peak: true },
    { label: 'Sun', peak: false }
  ],

  rows: [
    {
      label: 'p1',
      prices: ['18,500', '18,500', '22,000', '24,500', '20,000']
    },
    {
      label: 'p2',
      prices: ['17,000', '17,000', '20,500', '22,500', '18,500']
    },
    {
      label: 'p3',
      prices: ['15,500', '15,500', '19,000', '21,000', '17,000']
    },
    {
      label: 'p4',
      prices: ['14,000', '14,000', '17,500', '19,500', '15,500']
    }
  ]
}

export const viewsDemo = {
  options: ['7-day', '14-day', '30-day', '3-month'],
  active: 1
}

// OTA booking register — updated channel images

export const registerDemo = {
  channels: [
    {
      initial: 'B',
      name: 'Booking.com',
      image: bookingLogo
    },
    {
      initial: 'A',
      name: 'Agoda',
      image: agodaLogo
    },
    {
      initial: 'E',
      name: 'Expedia',
      image: expediaLogo
    }
  ],

  rows: [
    {
      channel: 'Booking.com',
      status: 'Confirmed',
      time: '09:42'
    },
    {
      channel: 'Agoda',
      status: 'Confirmed',
      time: '09:15'
    },
    {
      channel: 'Expedia',
      status: 'Confirmed',
      time: '08:50',
      split: 'Split stay'
    }
  ]
}

// Booking alerts

export const alertsDemo = {
  stats: [
    { label: 'Website', value: '1' },
    { label: 'OTA', value: '2' },
    { label: 'Missed', value: '0' }
  ]
}

// Change history

export const historyDemo = {
  rows: [
    {
      name: 'Deluxe Double · p1',
      from: '18,500',
      to: '19,200',
      time: '14:20'
    },
    {
      name: 'Standard Twin · p2',
      from: '17,000',
      to: '17,500',
      time: '13:05'
    },
    {
      name: 'Deluxe Double · p3',
      from: '15,500',
      to: '16,000',
      time: '11:48'
    }
  ]
}