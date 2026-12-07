export const libraryHeading = {
  title: 'Report library',
  description:
    '27 reports across 10 categories. Each one opens with filters, results and export.',
}

// Put images in assets/Platform/Reports/ (path is relative to THIS file).
// Names (any extension, any case): ReportLibrary1 ... ReportLibrary10
const local = import.meta.glob(
  '../../../../assets/Platform/Reports/*.{png,jpg,jpeg,webp,avif,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
)

// Supports local images, external URLs and public paths
const isRemote = (v) =>
  /^(https?:)?\/\//i.test(v) || /^(data|blob):/i.test(v)

// Matches by file name only, ignoring extension and letter case
const stem = (path) =>
  path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()

const resolveImage = (value) => {
  if (!value) return ''

  if (isRemote(value)) return value

  if (value.startsWith('/')) {
    return `${import.meta.env.BASE_URL}${value.slice(1)}`
  }

  const key = Object.keys(local).find((k) => stem(k) === stem(value))

  if (!key && import.meta.env.DEV) {
    console.warn(
      `[ReportLibrary] Image not found: "${value}". Files found:`,
      Object.keys(local)
    )
  }

  return key ? local[key] : ''
}

// text: short line shown inside the card
// description: longer copy shown under the 01/10 counter
// reports: the report names, shown at the bottom of the card

const list = [
  {
    id: 'booking',
    title: 'Booking',
    text: 'Every booking, cancellation and no show',
    description:
      'See booking details, cancelled bookings and no shows in one place. Each report opens with filters, results and export.',
    reports: ['Booking Details', 'Cancelled Booking', 'No Show'],
    image: 'ReportLibrary1',
    alt: 'Hotel booking report',
  },
  {
    id: 'front-desk',
    title: 'Front desk',
    text: 'Arrivals, departures and in-house guests',
    description:
      'Know who is arriving, who is leaving and who is staying in the hotel right now. Each report opens with filters, results and export.',
    reports: ['Arrival', 'Departure', 'In-House Guest'],
    image: 'ReportLibrary2',
    alt: 'Hotel front desk',
  },
  {
    id: 'guest',
    title: 'Guest',
    text: 'Guest history and repeat guests',
    description:
      'Look back at each guest\u2019s history and see who comes back. Each report opens with filters, results and export.',
    reports: ['Guest History', 'Repeat Guest'],
    image: 'ReportLibrary3',
    alt: 'Hotel guests at check-in',
  },
  {
    id: 'revenue',
    title: 'Revenue',
    text: 'Revenue by room type and booking source',
    description:
      'Track revenue overall, by room type and by booking source. Each report opens with filters, results and export.',
    reports: ['Revenue', 'Revenue by Room Type', 'Revenue by Booking Source'],
    image: 'ReportLibrary4',
    alt: 'Revenue report',
  },
  {
    id: 'payment',
    title: 'Payment',
    text: 'Collections, balances and refunds',
    description:
      'See what was collected, what is still owed and what was refunded. Each report opens with filters, results and export.',
    reports: ['Payment Collection', 'Outstanding Payment', 'Refund'],
    image: 'ReportLibrary5',
    alt: 'Payment report',
  },
  {
    id: 'room',
    title: 'Room',
    text: 'Room status, vacant and blocked rooms',
    description:
      'Check the status of every room, find vacant rooms and see which ones are blocked. Each report opens with filters, results and export.',
    reports: ['Room Status', 'Vacant Room', 'Blocked Rooms'],
    image: 'ReportLibrary6',
    alt: 'Hotel room',
  },
  {
    id: 'housekeeping',
    title: 'Housekeeping',
    text: 'Maintenance and housekeeping',
    description:
      'Follow maintenance and housekeeping work across the property. Each report opens with filters, results and export.',
    reports: ['Maintenance', 'Housekeeping'],
    image: 'ReportLibrary7',
    alt: 'Housekeeping team',
  },
  {
    id: 'pos',
    title: 'POS',
    text: 'POS sales and top selling items',
    description:
      'See restaurant sales and which items sell the most. Each report opens with filters, results and export.',
    reports: ['POS Sales', 'Top Selling Items'],
    image: 'ReportLibrary8',
    alt: 'Restaurant point of sale',
  },
  {
    id: 'rate',
    title: 'Rate',
    text: 'Rate changes and packages',
    description:
      'Review rate changes and how packages perform. Each report opens with filters, results and export.',
    reports: ['Rate Change', 'Packages'],
    image: 'ReportLibrary9',
    alt: 'Rate management',
  },
  {
    id: 'channels',
    title: 'OTA, operators and audit',
    text: 'OTA, tour operator, customer and night audit',
    description:
      'Compare OTA performance, tour operators and customers, and check the night audit. Each report opens with filters, results and export.',
    reports: [
      'OTA Performance',
      'Tour Operator Report',
      'Customer Report',
      'Night Audit Report',
    ],
    image: 'ReportLibrary10',
    alt: 'Channel and night audit reports',
  },
]

// Shape used by ReportLibraryCarousel.vue
export const cards = list.map((s) => ({
  id: s.id,
  title: s.title,
  text: s.text,
  description: s.description,
  note: s.reports.join(' \u00b7 '),
  image: resolveImage(s.image),
  alt: s.alt,
}))