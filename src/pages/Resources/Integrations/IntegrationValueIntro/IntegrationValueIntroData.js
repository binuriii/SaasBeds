import integrationImage from '../../../../assets/Resources/Intergrations/intergration1.jpg'

/* =========================================
   ORIGINAL IMAGE IMPORTS
========================================= */

const local = import.meta.glob(
  '../../../../assets/Platform/HouseKeeping/*.{png,jpg,jpeg,webp,avif,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default'
  }
)

/* =========================================
   IMAGE RESOLVER
========================================= */

const isRemote = (v) =>
  /^(https?:)?\/\//i.test(v) ||
  /^(data|blob):/i.test(v)

const resolveImage = (value) => {
  if (!value) return ''

  if (isRemote(value)) return value

  if (value.startsWith('/')) {
    return `${import.meta.env.BASE_URL}${value.slice(1)}`
  }

  const name = value.split('/').pop()

  return local[
    `../../../../assets/Platform/HouseKeeping/${name}`
  ] || ''
}

/* =========================================
   LEFT CONTENT
========================================= */

export const valueIntro = {
  title: 'Bring your channels and tools together',

  description:
    'Connect booking channels, payments and everyday tools with one hotel platform.',

  tags: [
    'Booking channels',
    'Reach more travellers',
    'Keep everything in sync'
  ],

  primaryText: 'Book a demo',

  primaryHref: 'https://saasbeds.com/book-a-demo/'
}

/* =========================================
   FIRST CARD
========================================= */

export const portrait = {
  title: 'Reach more travellers',

  description:
    'Expand your reach through online booking channels and manage reservations in one place.',

  image: integrationImage,

  alt: 'Hotel beside a river at sunset',

  pills: [
    'Online bookings',
    'More visibility'
  ]
}

/* =========================================
   SECOND CARD
========================================= */

export const card = {
  title: 'Keep everything in sync',

  description:
    'Send rates and availability to supported channels, and receive bookings in the OTA register.',

  image: resolveImage('ValueIntro1.jpeg'),

  alt: 'Luxury hotel public areas',

  pills: [
    'Rates',
    'Availability',
    'Bookings',
    'OTA register'
  ]
}