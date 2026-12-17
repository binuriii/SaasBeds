const local = import.meta.glob(
  '../../../../assets/Solutions/VacationRentals/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

const resolveImage = (name) => {
  const stem = (v) => v.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()
  const key = Object.keys(local).find((k) => stem(k) === stem(name))
  return key ? local[key] : ''
}

// Illustrative preview and fictional example data, not live vacation rental records.
export const includedHeading = {
  title: "What's included",
  description:
    'Channel manager, booking engine and free website, seasonal Rate Manager, housekeeping, payments and mobile app in one console.'
}

export const panels = [
  {
    id: 'channels-website',
    label: '01 · Distribution & direct',
    title: 'Channel manager, booking engine & free website',
    image: resolveImage('VacationRentalIncluded1'),
    steps: [
      {
        number: '01',
        text: 'Channel manager — keep Airbnb, Booking.com and other OTAs on one calendar to avoid double bookings.'
      },
      {
        number: '02',
        text: 'Booking engine and free website — take commission-free direct bookings on your own included website.'
      },
      {
        number: '03',
        text: 'Property switcher — manage one bungalow or several holiday homes from a single login.'
      }
    ],
    windows: [
      {
        title: 'Channel manager sync',
        tag: 'Example',
        fields: [
          { label: 'Channels', value: 'Airbnb · Booking.com' },
          { label: 'Calendar', value: 'One shared grid' }
        ],
        lines: [
          { label: 'Free website + booking engine', value: '0% commission', tone: 'green' }
        ]
      },
      {
        title: 'Direct holiday home booking',
        tag: 'Example',
        lines: [
          { label: 'Website booking alert', value: 'Instant to phone', tone: 'lime' },
          { label: 'Property switcher', value: 'Multi-home ready', tone: 'green' }
        ]
      }
    ]
  },
  {
    id: 'rates-payments',
    label: '02 · Pricing & balances',
    title: 'Seasonal Rate Manager & payments',
    image: resolveImage('VacationRentalIncluded2'),
    steps: [
      {
        number: '01',
        text: 'Seasonal Rate Manager — set peak and off-peak seasonal direct rates in LKR and USD while adjusting daily OTA prices to demand.'
      },
      {
        number: '02',
        text: 'Payments — track deposits, payments and outstanding balances per booking in both currencies.'
      },
      {
        number: '03',
        text: 'Extras and packages — offer transfers, meals or local experiences at checkout.'
      }
    ],
    windows: [
      {
        title: 'Seasonal Rate Manager',
        tag: 'Example',
        fields: [
          { label: 'Peak season', value: 'USD 240 / night' },
          { label: 'Local rate', value: 'LKR 45,000 / night' }
        ],
        lines: [
          { label: 'Deposits & balances', value: 'Tracked per stay', tone: 'green' },
          { label: 'Daily OTA CM Rate', value: 'Demand-adjusted', tone: 'lime' }
        ]
      }
    ]
  },
  {
    id: 'housekeeping-mobile',
    label: '03 · Turnover & mobile',
    title: 'Housekeeping & mobile app',
    image: resolveImage('VacationRentalIncluded3'),
    steps: [
      {
        number: '01',
        text: 'Housekeeping — schedule cleaning between guests on a live board with Clean, Dirty and In Progress statuses.'
      },
      {
        number: '02',
        text: 'Mobile app — check arrivals, departures, occupancy and new bookings from your phone on iOS and Android.'
      },
      {
        number: '03',
        text: 'Local Colombo support — setup, training and ongoing support from Sri Lanka on 0112 000 562.'
      }
    ],
    windows: [
      {
        title: 'Housekeeping & mobile app',
        tag: 'Example',
        fields: [
          { label: 'Cleaning status', value: 'Clean · Ready' },
          { label: 'SaaSBeds app', value: 'iOS & Android' }
        ],
        lines: [
          { label: 'Between-stay turnaround', value: 'Scheduled', tone: 'green' },
          { label: 'Live booking notifications', value: 'Active', tone: 'lime' }
        ],
        stages: ['Check-out', 'Cleaning', 'Guest ready'],
        active: 2
      }
    ]
  }
]