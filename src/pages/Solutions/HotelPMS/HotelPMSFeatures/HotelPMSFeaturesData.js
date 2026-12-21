const local = import.meta.glob(
  '../../../../assets/Solutions/HotelPMS/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

const resolveImage = (name) => {
  const stem = (v) => v.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()
  const key = Object.keys(local).find((k) => stem(k) === stem(name))
  return key ? local[key] : ''
}

// Illustrative preview data, not live hotel records.
export const pmsHeading = {
  title: 'Every front desk tool in one place',
  description:
    'Manage bookings, rooms, guests and rates in LKR and USD.'
}

export const panels = [
  {
    id: 'tape-chart-sources',
    label: '01 · Calendar & sources',
    title: 'Calendar & Booking Sources',
    image: resolveImage('HotelPMS1'),
    steps: [
      {
        number: '01',
        text: 'Tape chart — view rooms, manage bookings and hold rooms from one calendar.'
      },
      {
        number: '02',
        text: 'Booking sources — track direct, OTA and tour operator reservations.'
      },
      {
        number: '03',
        text: 'Step 1 — set up rooms and rates.'
      }
    ],
    windows: [
      {
        title: 'Front desk calendar',
        tag: 'Example',
        fields: [
          { label: 'View', value: 'Week · Month · Range' },
          { label: 'Room hold', value: 'Placed on grid' }
        ],
        lines: [
          { label: 'Room 204 · Deluxe', value: 'Direct website', tone: 'green' }
        ]
      },
      {
        title: 'Bookings by source',
        tag: 'Example',
        lines: [
          { label: 'Front desk & website', value: 'One calendar', tone: 'green' },
          { label: 'OTA & tour operator', value: 'Source labelled', tone: 'lime' }
        ]
      }
    ]
  },
  {
    id: 'groups-search',
    label: '02 · Groups & lookup',
    title: 'Group Bookings & Quick Search',
    image: resolveImage('HotelPMS2'),
    steps: [
      {
        number: '01',
        text: 'Group bookings — manage multiple rooms and shared balances together.'
      },
      {
        number: '02',
        text: 'Quick search — find bookings by guest, room or ID.'
      },
      {
        number: '03',
        text: 'Step 2 — connect your website and OTAs.'
      }
    ],
    windows: [
      {
        title: 'Group booking',
        tag: 'Example',
        fields: [
          { label: 'Rooms', value: 'Rooms 301 – 304' },
          { label: 'Currency', value: 'LKR & USD folio' }
        ],
        lines: [
          { label: 'Guest, room or ID search', value: 'Instant match', tone: 'green' }
        ],
        stages: ['Held', 'Confirmed', 'Checked in'],
        active: 2
      }
    ]
  },
  {
    id: 'guests-rooms',
    label: '03 · Guests & room setup',
    title: 'Guest Profiles & Room Manager',
    image: resolveImage('HotelPMS3'),
    steps: [
      {
        number: '01',
        text: 'Guest profiles — keep contact details and booking history.'
      },
      {
        number: '02',
        text: 'Room Manager — manage room types, extras and amenities.'
      },
      {
        number: '03',
        text: 'Step 3 — manage arrivals, stays and departures.'
      }
    ],
    windows: [
      {
        title: 'Guests & rooms',
        tag: 'Example',
        fields: [
          { label: 'Guest profile', value: 'Contacts & history' },
          { label: 'Room Manager', value: 'Types, extras & amenities' }
        ],
        lines: [
          { label: 'Daily operations', value: 'One screen', tone: 'green' },
          { label: 'Revenue & performance', value: 'LKR & USD live', tone: 'lime' }
        ],
        stages: ['Arrival', 'In-house', 'Departure'],
        active: 1
      }
    ]
  }
]