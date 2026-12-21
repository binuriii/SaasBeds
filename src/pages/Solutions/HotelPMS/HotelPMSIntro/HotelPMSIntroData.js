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
  path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()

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
  title: 'Your front desk, made simple',
  description:
    'Manage arrivals, departures, rooms and guest balances in one connected system.',
  tags: [
    'Front desk calendar',
    'Booking sources',
    'Multi-room bookings',
    'Quick search',
    'Guest profiles',
    'Room Manager'
  ]
}

export const teamImage = {
  src: resolveImage('HotelPMSIntro1.webp'),
  alt: 'Hotel receptionist using SaaSBeds PMS',
  label: 'Built for front desk speed',
  caption: 'Manage room holds, check-ins and guest balances live.'
}

export const pmsImage = {
  src: resolveImage('HotelPMSIntro2.webp'),
  alt: 'Hotel front desk managed with SaaSBeds PMS'
}

export const features = {
  title: 'Simplify daily hotel operations',
  items: [
    {
      title: 'Live Overview',
      description:
        "Track today's arrivals, departures, payments and pending tasks."
    },
    {
      title: 'Fewer Errors',
      description:
        'Manage website, OTA, tour operator and direct bookings in one calendar.'
    },
    {
      title: 'Clear Reports',
      description:
        'Track revenue, occupancy, ADR and RevPAR in LKR and USD.'
    }
  ]
}

/* Sample values for the PMS dashboard */
export const dashboard = {
  metrics: [
    { label: 'Arrivals', value: '16', unit: 'today' },
    { label: 'Departures', value: '12', unit: 'today' },
    { label: 'In-house', value: '38', unit: 'rooms' }
  ],
  occupancy: {
    label: 'Today’s Occupancy · LKR & USD',
    value: '85%',
    bars: 14,
    activeBars: 12
  },
  alerts: [
    {
      title: 'Booking #SB-4092 · Direct Website',
      detail: 'Deluxe 204 · LKR & USD balance',
      time: 'Just now'
    },
    {
      title: 'Tour Operator · 4-room check-in',
      detail: 'Assigned on the front desk calendar',
      time: '4 min ago'
    }
  ]
}