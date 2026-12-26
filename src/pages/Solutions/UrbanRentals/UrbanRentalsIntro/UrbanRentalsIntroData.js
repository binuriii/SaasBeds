const local = import.meta.glob(
  '../../../../assets/Solutions/UrbanRentals/*.{png,jpg,jpeg,webp,avif,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  },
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
  title: 'Manage city rentals with ease',
  description:
    'Adjust daily rates, update date ranges and manage same-day turnovers from one place.',
  tags: [
    'Daily CM rates',
    'Bulk updates',
    'OTA bookings',
    'Booking alerts',
    'Booking engine',
    'Housekeeping',
    'Reports',
  ],
}

export const teamImage = {
  src: resolveImage('UrbanRentalIntro1.webp'),
  alt: 'City apartment host managing bookings and rates with SaaSBeds',
  label: 'Built for city rentals',
  caption: 'Manage daily rates, bulk updates and booking alerts.',
}

export const urbanImage = {
  src: resolveImage('UrbanRentalIntro2.webp'),
  alt: 'Modern city apartment managed with SaaSBeds',
}

export const features = {
  title: 'Why choose SaaSBeds?',
  items: [
    {
      title: 'Daily Rates & Bulk Updates',
      description:
        'Adjust daily prices and update date ranges to match demand and events.',
    },
    {
      title: 'OTA Bookings & Alerts',
      description:
        'Manage OTA and direct reservations from one shared calendar.',
    },
    {
      title: 'Housekeeping & Reports',
      description:
        'Track urgent turnovers, occupancy and revenue from one dashboard.',
    },
  ],
}

/* Sample values for the mock urban rental overview card */
export const dashboard = {
  metrics: [
    { label: 'City units', value: '14', unit: 'active' },
    { label: 'Arrivals', value: '06', unit: 'today' },
    { label: 'Turnovers', value: '05', unit: 'same-day' },
  ],
  occupancy: {
    label: 'City apartment occupancy · LKR & USD',
    value: '89%',
    bars: 14,
    activeBars: 13,
  },
  alerts: [
    {
      title: 'City Studio 4B · New Booking.com stay',
      detail: '3 nights · arriving today',
      time: 'Just now',
    },
    {
      title: 'Weekend rate update applied',
      detail: '14 units updated for 30 days',
      time: '2 min ago',
    },
  ],
}