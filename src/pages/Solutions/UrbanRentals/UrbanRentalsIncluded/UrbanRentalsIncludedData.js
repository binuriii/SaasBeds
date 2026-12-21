const local = import.meta.glob(
  '../../../../assets/Solutions/UrbanRentals/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' },
)

const resolveImage = (name) => {
  const stem = (v) =>
    v
      .split('/')
      .pop()
      .replace(/\.[^.]+$/, '')
      .toLowerCase()
  const key = Object.keys(local).find((k) => stem(k) === stem(name))
  return key ? local[key] : ''
}

// Illustrative preview and fictional example data, not live urban rental records.
export const includedHeading = {
  title: "What's included",
  description:
    'Daily pricing, bulk updates, OTA bookings, alerts, housekeeping and reports in one console.',
}

export const panels = [
  {
    id: 'cmrate-bulk',
    label: '01 · City pricing',
    title: 'Daily Rates & Bulk Updates',
    image: resolveImage('UrbanRentalIncluded1'),
    steps: [
      {
        number: '01',
        text: 'Daily pricing — adjust rates for weekdays, weekends and events.',
      },
      {
        number: '02',
        text: 'Bulk updates — change rates across selected dates in one action.',
      },
      {
        number: '03',
        text: 'Rate Change Report — track apartment price adjustments.',
      },
    ],
    windows: [
      {
        title: 'Daily Rate Calendar',
        tag: 'Example',
        fields: [
          { label: 'Weekday rate', value: 'USD 85 / night' },
          { label: 'Weekend / Event', value: 'USD 115 / night' },
        ],
        lines: [
          {
            label: 'Bulk date update',
            value: 'Applied in 1 click',
            tone: 'green',
          },
        ],
      },
      {
        title: 'Multi-Unit Setup',
        tag: 'Example',
        lines: [
          {
            label: 'Studio & 1-Bed units',
            value: 'One building',
            tone: 'lime',
          },
          { label: 'OTA sync', value: 'Automatic', tone: 'green' },
        ],
      },
    ],
  },
  {
    id: 'alerts-booking',
    label: '02 · Booking management',
    title: 'OTA Bookings, Alerts & Direct Bookings',
    image: resolveImage('UrbanRentalIncluded2'),
    steps: [
      {
        number: '01',
        text: 'OTA register — view bookings by channel as they arrive.',
      },
      {
        number: '02',
        text: 'Booking engine — accept direct website bookings with live availability.',
      },
      {
        number: '03',
        text: 'Split stays — manage bookings across units and rate plans.',
      },
    ],
    windows: [
      {
        title: 'OTA Bookings & Alerts',
        tag: 'Example',
        fields: [
          { label: 'Channel', value: 'Booking.com · Agoda' },
          { label: 'Booking alert', value: 'Instant notification' },
        ],
        lines: [
          {
            label: 'Direct booking engine',
            value: '0% commission',
            tone: 'green',
          },
          { label: 'Front desk calendar', value: 'Live updates', tone: 'lime' },
        ],
      },
    ],
  },
  {
    id: 'housekeeping-reports',
    label: '03 · Daily operations',
    title: 'Housekeeping & Reports',
    image: resolveImage('UrbanRentalIncluded3'),
    steps: [
      {
        number: '01',
        text: 'Housekeeping — prioritise apartments with same-day arrivals.',
      },
      {
        number: '02',
        text: 'Reports — track occupancy, revenue and OTA performance.',
      },
      {
        number: '03',
        text: 'Mobile app — manage arrivals and apartment readiness on the go.',
      },
    ],
    windows: [
      {
        title: 'Housekeeping & Reports',
        tag: 'Example',
        fields: [
          { label: 'Unit 4B priority', value: 'Same-day arrival' },
          { label: 'Monthly view', value: 'Occupancy & ADR' },
        ],
        lines: [
          {
            label: 'Revenue by Booking Source',
            value: 'Ready-made',
            tone: 'green',
          },
          {
            label: 'OTA Performance',
            value: 'Exportable',
            tone: 'lime',
          },
        ],
        stages: ['Check-out', 'Priority clean', 'Ready'],
        active: 2,
      },
    ],
  },
]