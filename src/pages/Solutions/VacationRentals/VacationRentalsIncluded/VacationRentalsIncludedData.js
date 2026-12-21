const local = import.meta.glob(
  '../../../../assets/Solutions/VacationRentals/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

const resolveImage = (name) => {
  const stem = (v) => v.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()
  const key = Object.keys(local).find((k) => stem(k) === stem(name))
  return key ? local[key] : ''
}

// Illustrative preview data, not live rental records.
export const includedHeading = {
  title: "What's included",
  description:
    'Channel sync, direct bookings, seasonal rates, housekeeping and mobile access.'
}

export const panels = [
  {
    id: 'channels-website',
    label: '01 · Distribution & direct',
    title: 'Channel Manager & Direct Bookings',
    image: resolveImage('VacationRentalIncluded1'),
    steps: [
      {
        number: '01',
        text: 'Channel manager — sync Airbnb, Booking.com and other OTAs.'
      },
      {
        number: '02',
        text: 'Booking engine — accept direct bookings through your free website.'
      },
      {
        number: '03',
        text: 'Property switcher — manage multiple rentals from one login.'
      }
    ],
    windows: [
      {
        title: 'Channel manager',
        tag: 'Example',
        fields: [
          { label: 'Channels', value: 'Airbnb · Booking.com' },
          { label: 'Calendar', value: 'One shared grid' }
        ],
        lines: [
          { label: 'Website bookings', value: '0% commission', tone: 'green' }
        ]
      },
      {
        title: 'Direct bookings',
        tag: 'Example',
        lines: [
          { label: 'Booking alerts', value: 'Instant to phone', tone: 'lime' },
          { label: 'Property switcher', value: 'Multi-home ready', tone: 'green' }
        ]
      }
    ]
  },
  {
    id: 'rates-payments',
    label: '02 · Pricing & balances',
    title: 'Seasonal Rates & Payments',
    image: resolveImage('VacationRentalIncluded2'),
    steps: [
      {
        number: '01',
        text: 'Rate Manager — set seasonal rates and adjust daily OTA prices in LKR and USD.'
      },
      {
        number: '02',
        text: 'Payments — track deposits, payments and balances per booking.'
      },
      {
        number: '03',
        text: 'Extras — offer transfers, meals and experiences.'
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
          { label: 'Payments', value: 'Tracked per stay', tone: 'green' },
          { label: 'OTA pricing', value: 'Demand-adjusted', tone: 'lime' }
        ]
      }
    ]
  },
  {
    id: 'housekeeping-mobile',
    label: '03 · Turnover & mobile',
    title: 'Housekeeping & Mobile App',
    image: resolveImage('VacationRentalIncluded3'),
    steps: [
      {
        number: '01',
        text: 'Housekeeping — schedule cleaning and track room status.'
      },
      {
        number: '02',
        text: 'Mobile app — manage bookings, arrivals and occupancy on iOS and Android.'
      },
      {
        number: '03',
        text: 'Local support — get setup and assistance from Sri Lanka on 0112 000 562.'
      }
    ],
    windows: [
      {
        title: 'Housekeeping & mobile',
        tag: 'Example',
        fields: [
          { label: 'Cleaning status', value: 'Clean · Ready' },
          { label: 'Mobile app', value: 'iOS & Android' }
        ],
        lines: [
          { label: 'Cleaning schedule', value: 'Active', tone: 'green' },
          { label: 'Booking notifications', value: 'Active', tone: 'lime' }
        ],
        stages: ['Check-out', 'Cleaning', 'Guest ready'],
        active: 2
      }
    ]
  }
]