const local = import.meta.glob(
  '../../../../assets/Solutions/HomeRentals/*.{png,jpg,jpeg,webp,avif,svg}',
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
  title: 'Manage your home from anywhere',
  description:
    'Manage bookings, payments and cleaning from one calendar and mobile app.',
  tags: [
    'Calendar',
    'Channel manager',
    'Booking engine',
    'Payments',
    'Housekeeping',
    'Mobile app',
  ],
}

export const teamImage = {
  src: resolveImage('HomeRentalIntro1.webp'),
  alt: 'Home owner and caretaker managing guest check-ins with SaaSBeds',
  label: 'Built for private homes',
  caption: 'Manage bookings and caretakers from anywhere.',
}

export const homeImage = {
  src: resolveImage('HomeRentalIntro2.webp'),
  alt: 'Private holiday bungalow managed with SaaSBeds',
}

export const features = {
  title: 'Why choose SaaSBeds?',
  items: [
    {
      title: 'Bookings in One Calendar',
      description:
        'Manage OTA and direct bookings through one shared calendar.',
    },
    {
      title: 'Payment Tracking',
      description:
        'Track deposits, payments and balances in LKR and USD.',
    },
    {
      title: 'Caretaker & Mobile Access',
      description:
        'Give caretakers limited access and manage cleaning remotely.',
    },
  ],
}

export const dashboard = {
  metrics: [
    { label: 'Homes', value: '03', unit: 'listed' },
    { label: 'Direct', value: '52%', unit: 'bookings' },
    { label: 'Caretakers', value: '02', unit: 'active' },
  ],
  occupancy: {
    label: 'Bungalow occupancy · LKR & USD',
    value: '82%',
    bars: 14,
    activeBars: 11,
  },
  alerts: [
    {
      title: 'Tea Estate Bungalow · New booking',
      detail: '3 nights · USD deposit recorded',
      time: 'Just now',
    },
    {
      title: 'Garden Villa · Cleaning complete',
      detail: 'Ready for guest arrival',
      time: '8 min ago',
    },
  ],
}