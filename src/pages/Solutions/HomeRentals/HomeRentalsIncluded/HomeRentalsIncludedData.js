const local = import.meta.glob(
  '../../../../assets/Solutions/HomeRentals/*.{png,jpg,jpeg,webp,avif,svg}',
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

export const includedHeading = {
  title: "What's included",
  description:
    'Manage bookings, payments, cleaning and caretakers in one system.',
}

export const panels = [
  {
    id: 'calendar-channels',
    label: '01 · Calendar & OTAs',
    title: 'Calendar & Channel Manager',
    image: resolveImage('HomeRentalIncluded1'),
    steps: [
      {
        number: '01',
        text: 'Calendar — manage OTA, website and direct bookings in one place.',
      },
      {
        number: '02',
        text: 'Channel manager — sync rates and availability across booking sites.',
      },
    ],
    windows: [
      {
        title: 'Shared Home Calendar',
        tag: 'Example',
        fields: [
          { label: 'Property', value: 'Hillside Bungalow' },
          { label: 'Sync', value: 'OTAs + Direct site' },
        ],
        lines: [
          {
            label: 'Double-booking protection',
            value: 'Active',
            tone: 'green',
          },
        ],
      },
    ],
  },
  {
    id: 'booking-payments',
    label: '02 · Bookings & payments',
    title: 'Booking Engine & Payments',
    image: resolveImage('HomeRentalIncluded2'),
    steps: [
      {
        number: '01',
        text: 'Booking engine — accept direct bookings through your website in LKR and USD.',
      },
      {
        number: '02',
        text: 'Payments — track deposits, payments and balances per booking.',
      },
    ],
    windows: [
      {
        title: 'Booking Engine & Payments',
        tag: 'Example',
        fields: [
          { label: 'Website', value: 'Included free' },
          { label: 'Balances', value: 'Tracked per stay' },
        ],
        lines: [
          {
            label: 'Direct website booking',
            value: '0% commission',
            tone: 'green',
          },
          { label: 'LKR & USD ledger', value: 'Up to date', tone: 'lime' },
        ],
      },
    ],
  },
  {
    id: 'housekeeping-mobile',
    label: '03 · Cleaning & mobile',
    title: 'Housekeeping & Mobile App',
    image: resolveImage('HomeRentalIncluded3'),
    steps: [
      {
        number: '01',
        text: 'Housekeeping — schedule cleaning and give caretakers limited access.',
      },
      {
        number: '02',
        text: 'Mobile app — manage your rental from anywhere on iOS and Android.',
      },
    ],
    windows: [
      {
        title: 'Housekeeping & Mobile App',
        tag: 'Example',
        fields: [
          { label: 'Caretaker access', value: 'Role-limited' },
          { label: 'Cloud access', value: 'iOS, Android & Web' },
        ],
        lines: [
          {
            label: 'Cleaning status',
            value: 'Updated by caretaker',
            tone: 'green',
          },
          { label: 'Owner alerts', value: 'Instant', tone: 'lime' },
        ],
        stages: ['Check-out', 'Cleaning', 'Guest ready'],
        active: 2,
      },
    ],
  },
]