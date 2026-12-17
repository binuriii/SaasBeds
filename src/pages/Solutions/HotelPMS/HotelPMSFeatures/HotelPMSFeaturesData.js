const local = import.meta.glob(
  '../../../../assets/Solutions/HotelPMS/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

const resolveImage = (name) => {
  const stem = (v) => v.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()
  const key = Object.keys(local).find((k) => stem(k) === stem(name))
  return key ? local[key] : ''
}

// Illustrative preview and fictional example data, not live hotel records.
export const pmsHeading = {
  title: 'Every front desk tool in one screen',
  description:
    'Tape chart calendar, bookings by source, group reservations, fast search, guest profiles and Room Manager setup in LKR and USD.'
}

export const panels = [
  {
    id: 'tape-chart-sources',
    label: '01 · Calendar & sources',
    title: 'Tape chart & bookings by source',
    image: resolveImage('HotelPMS1'),
    steps: [
      {
        number: '01',
        text: 'Front desk tape chart — a room-by-room calendar with week, month and range views. Hold rooms and add bookings straight from the grid.'
      },
      {
        number: '02',
        text: 'Bookings by source — filter upcoming, past and cancelled bookings, or today’s check-ins and check-outs, with the source shown for each: front desk, OTA or tour operator.'
      },
      {
        number: '03',
        text: 'How it works · Step 1 — set up rooms and rates in the Room Manager and Rate Manager.'
      }
    ],
    windows: [
      {
        title: 'Front desk tape chart',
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
          { label: 'Front desk & website', value: 'On one calendar', tone: 'green' },
          { label: 'OTA & tour operator', value: 'Source labelled', tone: 'lime' }
        ]
      }
    ]
  },
  {
    id: 'groups-search',
    label: '02 · Groups & lookup',
    title: 'Multi-room bookings & fast search',
    image: resolveImage('HotelPMS2'),
    steps: [
      {
        number: '01',
        text: 'Multi-room bookings — handle families and groups in one booking with unified room assignments and balances.'
      },
      {
        number: '02',
        text: 'Fast search — find any booking by guest name, room or booking ID straight from the front desk calendar.'
      },
      {
        number: '03',
        text: 'How it works · Step 2 — connect your website and OTAs so every booking arrives automatically.'
      }
    ],
    windows: [
      {
        title: 'Multi-room group booking',
        tag: 'Example',
        fields: [
          { label: 'Rooms', value: 'Rooms 301 – 304' },
          { label: 'Currency', value: 'LKR & USD folio' }
        ],
        lines: [
          { label: 'Search by guest, room or ID', value: 'Instant match', tone: 'green' }
        ],
        stages: ['Held', 'Confirmed', 'Checked in'],
        active: 2
      }
    ]
  },
  {
    id: 'guests-rooms',
    label: '03 · Guests & room setup',
    title: 'Guest profiles & Room Manager',
    image: resolveImage('HotelPMS3'),
    steps: [
      {
        number: '01',
        text: 'Guest profiles — contacts and full booking history for every guest across repeat stays.'
      },
      {
        number: '02',
        text: 'Rooms, extras and amenities — set up room types and numbers, priced extras and amenities from the Room Manager.'
      },
      {
        number: '03',
        text: 'How it works · Step 3 — run arrivals, stays and departures from one screen.'
      }
    ],
    windows: [
      {
        title: 'Guest profiles & Room Manager',
        tag: 'Example',
        fields: [
          { label: 'Guest profile', value: 'Contacts & history' },
          { label: 'Room Manager', value: 'Types, extras & amenities' }
        ],
        lines: [
          { label: 'Arrivals, stays & departures', value: 'One screen', tone: 'green' },
          { label: 'Revenue, ADR & RevPAR', value: 'LKR & USD live', tone: 'lime' }
        ],
        stages: ['Arrival', 'In-house', 'Departure'],
        active: 1
      }
    ]
  }
]