// Images for this section: src/assets/Platform/TourOperatorPanel/
// The folder name is case sensitive on GitHub and Linux builds.
const local = import.meta.glob(
  '../../../../assets/Platform/TourOperatorPanel/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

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
      `[TourOperatorPanel] Image not found: "${value}". Files found:`,
      Object.keys(local)
    )
  }

  return key ? local[key] : ''
}

export const tourOperatorFeatureRowsIntro = {
  title: 'Everything for your tour operators',

  description:
    'Profiles, bookings, balances and production reports for each operator.'
}

/* Card text comes from the feature list. Names, numbers and amounts
   below only fill the mock screens. Edit freely. */
export const tourOperatorFeatureRowsCards = {
  profiles: {
    eyebrow: '01',

    title: 'Operator profiles',

    description:
      'Name, email and phone, a discount as a fixed amount or percentage, and active or inactive status.',

    image: resolveImage('Feature1.jpg'),

    alt: 'Hotel front desk working with a tour operator',

    badge: 'Fixed or percentage',

    meta: 'Discount per operator',

    profile: {
      initials: 'IT',
      name: 'Island Tours',
      email: 'bookings@islandtours.example',
      phone: '+94 77 123 4567',
      discount: '10%',
      discountType: 'Percentage',
      status: 'Active'
    }
  },

  bookings: {
    eyebrow: '02',

    title: 'Booking view',

    description:
      'Every booking an operator sent, with total bookings, revenue and outstanding balance, and a click-through to full booking details.',

    list: [
      { id: '#1042', guest: 'M. Silva', amount: '86,000' },
      { id: '#1039', guest: 'A. Perera', amount: '54,500' },
      { id: '#1033', guest: 'K. Fernando', amount: '120,000' }
    ],

    totals: [
      { label: 'Revenue', value: 'LKR 1.8M' },
      { label: 'Outstanding', value: 'LKR 240,000' }
    ],

    note: 'Click through to details',

    value: '24',

    suffix: 'bookings'
  },

  report: {
    title: 'Tour Operator Report',

    description:
      'Production per operator: guests, commissions, revenue and outstanding balances, with filters and export.',

    filters: ['This month', 'All operators'],

    exportLabel: 'Export',

    columns: ['Guests', 'Commission', 'Revenue', 'Balance'],

    rows: [
      { name: 'Island Tours', values: ['142', '41,000', '410,000', '62,000'] },
      { name: 'Lanka Escapes', values: ['96', '28,500', '285,000', '0'] },
      { name: 'Ceylon Trails', values: ['58', '16,200', '162,000', '38,000'] }
    ],

    caption: 'Amounts in LKR'
  },

  source: {
    title: 'Bookings by source',

    description:
      'Operator bookings are labelled on the front desk calendar.',

    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],

    /* start is the day number (1 to 7), span is the number of nights */
    rows: [
      {
        room: '101',
        bars: [
          { start: 1, span: 3, type: 'tour', label: 'Island Tours' },
          { start: 5, span: 3, type: 'direct', label: 'Direct' }
        ]
      },
      {
        room: '102',
        bars: [
          { start: 2, span: 2, type: 'ota', label: 'OTA' },
          { start: 4, span: 4, type: 'tour', label: 'Lanka Escapes' }
        ]
      },
      {
        room: '103',
        bars: [
          { start: 1, span: 2, type: 'direct', label: 'Direct' },
          { start: 3, span: 3, type: 'tour', label: 'Ceylon Trails' }
        ]
      }
    ],

    legend: [
      { type: 'direct', label: 'Direct' },
      { type: 'ota', label: 'OTA' },
      { type: 'tour', label: 'Tour operator' }
    ]
  }
}