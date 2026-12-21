const local = import.meta.glob(
  '../../../../assets/Solutions/RentalPropertyManagement/*.{png,jpg,jpeg,webp,avif,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  },
)

const resolveImage = (name) => {
  const stem = (value) =>
    value
      .split('/')
      .pop()
      .replace(/\.[^.]+$/, '')
      .toLowerCase()
  const key = Object.keys(local).find((k) => stem(k) === stem(name))
  return key ? local[key] : ''
}

export const rpmIntro = {
  title: 'Manage every rental property from one account',
  description:
    'Manage property listings, accept direct bookings, monitor reservations, update availability, track performance, and keep every rental organised from one central platform with clear insights and streamlined day-to-day operations across your entire property portfolio with greater control.',
  image: resolveImage('RPMIntroMain'),
  alt: 'Rental property portfolio dashboard on SaaSBeds',
  primaryText: 'Book a demo',
  primaryHref: 'https://saasbeds.com/book-a-demo/',
}

export const rpmFeatures = [
  {
    id: '01',
    title: 'Property Switcher & Portfolio View',
    description:
      'Switch between owner properties and manage your growing portfolio.',
    image: resolveImage('RPMIntro1'),
    alt: 'Property switcher and portfolio dashboard',
  },
  {
    id: '02',
    title: 'Channel Manager & Booking Engine',
    description:
      'Sync OTA listings and accept commission-free direct bookings.',
    image: resolveImage('RPMIntro2'),
    alt: 'OTA sync and direct booking management',
  },
  {
    id: '03',
    title: 'Housekeeping, HRM & Reports',
    description:
      'Manage cleaning teams, staff and property revenue in LKR and USD.',
    image: resolveImage('RPMIntro3'),
    alt: 'Housekeeping and property revenue reports',
  },
]