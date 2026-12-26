const local = import.meta.glob(
  '../../../../assets/Solutions/VacationRentals/*.{png,jpg,jpeg,webp,avif,svg}',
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
  title: 'Manage rentals from one mobile-ready console',
  description:
    'Sync channels, accept direct bookings, manage rates and track payments from one calendar.',
  tags: [
    'Channel manager',
    'Booking engine',
    'Free website',
    'Seasonal rates',
    'Housekeeping',
    'Payments',
    'Mobile app'
  ]
}

export const teamImage = {
  src: resolveImage('VacationRentalIntro1.webp'),
  alt: 'Holiday home host managing bookings with SaaSBeds',
  label: 'Built for holiday homes',
  caption: 'Manage OTA and direct bookings in one calendar.'
}

export const rentalImage = {
  src: resolveImage('VacationRentalIntro2.webp'),
  alt: 'Vacation rental bungalow managed with SaaSBeds'
}

export const features = {
  title: 'Why choose SaaSBeds?',
  items: [
    {
      title: 'Channel Sync',
      description:
        'Connect OTAs and manage bookings and daily prices from one calendar.'
    },
    {
      title: 'Direct Bookings',
      description:
        'Accept commission-free bookings through your website in LKR and USD.'
    },
    {
      title: 'Complete Management',
      description:
        'Track payments, schedule cleaning and manage rentals from your phone.'
    }
  ]
}

/* Sample values for the vacation rental dashboard */
export const dashboard = {
  metrics: [
    { label: 'Rentals', value: '04', unit: 'active' },
    { label: 'Direct', value: '58%', unit: 'bookings' },
    { label: 'Arrivals', value: '03', unit: 'today' }
  ],
  occupancy: {
    label: 'Rental occupancy · LKR & USD',
    value: '84%',
    bars: 14,
    activeBars: 12
  },
  alerts: [
    {
      title: 'Hillside Bungalow · Direct booking',
      detail: '4 nights · USD deposit recorded',
      time: 'Just now'
    },
    {
      title: 'Beach Villa · Cleaning complete',
      detail: 'Ready for guest arrival',
      time: '6 min ago'
    }
  ]
}