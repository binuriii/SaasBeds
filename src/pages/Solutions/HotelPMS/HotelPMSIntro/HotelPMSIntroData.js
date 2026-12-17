const local = import.meta.glob(
  '../../../../assets/Solutions/HotelPMS/*.{png,jpg,jpeg,webp,avif,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default'
  }
)

const isRemote = (v) => /^(https?:)?\/\//i.test(v) || /^(data|blob):/i.test(v)

const stem = (path) =>
  path
    .split('/')
    .pop()
    .replace(/\.[^.]+$/, '')
    .toLowerCase()

const resolveImage = (value) => {
  if (!value) return ''
  if (isRemote(value)) return value
  if (value.startsWith('/')) {
    return `${import.meta.env.BASE_URL}${value.slice(1)}`
  }
  const key = Object.keys(local).find((k) => stem(k) === stem(value))
  return key ? local[key] : ''
}

export const showcase = {
  title: 'Your front desk, without the paperwork',
  description:
    'Every arrival, departure, room status and guest balance in one cloud console—sharing live data with your channel manager, POS, housekeeping and night audit.',
  tags: [
    'Front desk tape chart',
    'Bookings by source',
    'Multi-room bookings',
    'Fast search',
    'Guest profiles',
    'Room Manager'
  ]
}

export const teamImage = {
  src: resolveImage('HotelPMSIntro1.webp'),
  alt: 'Hotel front desk receptionist using SaaSBeds cloud PMS',
  label: 'Built for front desk speed',
  caption: 'Hold rooms, check guests in and track LKR & USD balances live.'
}

export const pmsImage = {
  src: resolveImage('HotelPMSIntro2.webp'),
  alt: 'Hotel lobby and front desk managed with SaaSBeds PMS'
}

export const features = {
  title: 'Your front desk, without the paperwork',
  items: [
    {
      title: 'One live picture',
      description:
        "The property dashboard shows today's arrivals and departures, pending reviews and payments needing attention."
    },
    {
      title: 'Fewer mistakes',
      description:
        'Every booking from the front desk, website, OTAs and tour operators lands on the same calendar.'
    },
    {
      title: 'Numbers you trust',
      description:
        'Revenue, occupancy, ADR and RevPAR from today to five years, in both currencies.'
    }
  ]
}

/* Sample values filling the mock PMS dashboard card */
export const dashboard = {
  metrics: [
    { label: 'Arrivals', value: '16', unit: 'today' },
    { label: 'Departures', value: '12', unit: 'today' },
    { label: 'In-house', value: '38', unit: 'rooms' }
  ],
  occupancy: {
    label: 'Occupancy today · LKR & USD',
    value: '85%',
    bars: 14,
    activeBars: 12
  },
  alerts: [
    {
      title: 'Booking #SB-4092 · Direct Website',
      detail: 'Deluxe 204 · balance tracked in LKR & USD',
      time: 'Just now'
    },
    {
      title: 'Tour Operator · 4-room group check-in',
      detail: 'Assigned on front desk tape chart',
      time: '4 min ago'
    }
  ]
}