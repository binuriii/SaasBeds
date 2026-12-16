/* =========================================
   IMAGE IMPORTS
========================================= */

const images = import.meta.glob(
  [
    '/src/assets/Resources/Intergrations/**/*.{png,webp,jpg,jpeg,avif,svg,PNG,WEBP,JPG,JPEG,AVIF,SVG}',

    '/src/assets/Resources/Integrations/**/*.{png,webp,jpg,jpeg,avif,svg,PNG,WEBP,JPG,JPEG,AVIF,SVG}',

    '/src/assets/Platform/ChannelManager/**/*.{png,webp,jpg,jpeg,avif,svg,PNG,WEBP,JPG,JPEG,AVIF,SVG}'
  ],
  {
    eager: true,
    query: '?url',
    import: 'default'
  }
)

export function resolveImage(...filenames) {
  for (const filename of filenames) {
    const match = Object.entries(images).find(
      ([path]) =>
        path.split('/').pop().toLowerCase() ===
        filename.toLowerCase()
    )

    if (match) return match[1]
  }

  return ''
}

/* =========================================
   TRANSPARENT LOGO BACKGROUNDS
========================================= */

const logoCache = new Map()

const cropBounds = {
  'booking-com': [400, 400, 6, 162, 388, 77],

  agoda: [400, 200, 60, 40, 280, 120],

  expedia: [554, 554, 63, 227, 427, 99],

  airbnb: [800, 800, 0, 266, 800, 268]
}

export function prepareLogo(src, slug) {
  if (!src) return Promise.resolve('')

  const key = slug + ':' + src

  if (logoCache.has(key)) {
    return logoCache.get(key)
  }

  const promise = new Promise(resolve => {

    const image = new Image()

    image.onload = () => {
      try {
        const bounds = cropBounds[slug]

        if (
          !bounds ||
          image.naturalWidth !== bounds[0] ||
          image.naturalHeight !== bounds[1]
        ) {
          return resolve(src)
        }

        const crop = bounds.slice(2)

        const canvas = document.createElement('canvas')

        canvas.width = crop[2]
        canvas.height = crop[3]

        const ctx = canvas.getContext(
          '2d',
          { willReadFrequently: true }
        )

        if (!ctx) return resolve(src)

        ctx.drawImage(
          image,
          ...crop,
          0,
          0,
          canvas.width,
          canvas.height
        )

        const data = ctx.getImageData(
          0,
          0,
          canvas.width,
          canvas.height
        )

        const pixels = data.data

        for (
          let i = 0;
          i < pixels.length;
          i += 4
        ) {
          const min = Math.min(
            pixels[i],
            pixels[i + 1],
            pixels[i + 2]
          )

          const max = Math.max(
            pixels[i],
            pixels[i + 1],
            pixels[i + 2]
          )

          if (
            min >= 198 &&
            max - min <= 30
          ) {
            pixels[i + 3] = 0
          }
        }

        ctx.putImageData(data, 0, 0)

        resolve(canvas.toDataURL('image/png'))

      } catch {
        resolve(src)
      }
    }

    image.onerror = () => resolve('')

    image.src = src
  })

  logoCache.set(key, promise)

  return promise
}

/* =========================================
   SECTION INTRODUCTION
========================================= */

export const directory = {
  title: 'The channels and tools you use',

  description:
    'Connect your property with booking channels, payment services and everyday hospitality tools.'
}

/* =========================================
   OTA PHOTO CARD
========================================= */

export const otaCard = {
  title: 'Reach more travellers.',

  description:
    'Explore online booking channels and manage reservations from one platform.',

  image: resolveImage(
    'Integration.jpg',
    'Integration1.jpg',
    'ValueIntroMain.jpg'
  ),

  cta: 'View integration'
}

/* =========================================
   ONLINE TRAVEL AGENCIES
========================================= */

export const channels = [
  {
    slug: 'booking-com',

    name: 'Booking.com',

    logo: resolveImage(
      'Booking.com.webp',
      'Booking.com.png',
      'booking.png'
    ),

    color: '#003580',

    label: 'Online travel agency',

    description:
      'Explore room distribution and reservation connectivity with Booking.com.',

    href: '/integrations/booking-com'
  },

  {
    slug: 'agoda',

    name: 'Agoda',

    logo: resolveImage(
      'Agoda.webp',
      'Agoda.png.webp',
      'Agoda.png'
    ),

    color: '#666666',

    label: 'Online travel agency',

    description:
      'Explore room rates, inventory and reservation connectivity with Agoda.',

    href: '/integrations/agoda'
  },

  {
    slug: 'expedia',

    name: 'Expedia',

    logo: resolveImage(
      'Expedia(1).webp',
      'Expedia (1).webp',
      'Expedia.webp',
      'Expedia.png',
      'Expedia.jpg'
    ),

    color: '#191e3b',

    label: 'Online travel agency',

    description:
      'Explore online distribution and booking connectivity with Expedia.',

    href: '/integrations/expedia'
  },

  {
    slug: 'airbnb',

    name: 'Airbnb',

    logo: resolveImage(
      'Airbnb(1).webp',
      'Airbnb (1).webp',
      'Airbnb.webp',
      'Airbnb.png'
    ),

    color: '#ff5a5f',

    label: 'Accommodation marketplace',

    description:
      'Explore listing availability and reservation connectivity with Airbnb.',

    href: '/integrations/airbnb'
  }
]

/* =========================================
   CHANNEL CONNECTIVITY
========================================= */

export const connectivity = {
  title: 'Connected reservations',

  description:
    'Send rates and availability to supported channels and receive bookings.',

  note: 'One OTA register',

  suffix: 'sync types',

  items: [
    {
      title: 'Rates',

      direction: 'Outgoing',

      icon:
        'M3 17l6-6 4 4 8-10 M15 5h6v6'
    },

    {
      title: 'Availability',

      direction: 'Outgoing',

      icon:
        'M3 5h18v16H3z M7 3v4 M17 3v4 M3 10h18'
    },

    {
      title: 'Bookings',

      direction: 'Incoming',

      icon:
        'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5'
    }
  ]
}

/* =========================================
   PAYMENTS CARD
========================================= */

export const payments = {
  title: 'Payments',

  description:
    'Manage guest transactions with available payment providers.',

  chip: 'Guest payments',

  detail:
    'Keep guest transactions and payment records together.',

  features: [
    {
      title: 'Guest transactions',

      icon:
        'M3 5h18v14H3z M3 10h18 M7 15h4'
    },

    {
      title: 'Payment records',

      icon:
        'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5'
    }
  ],

  suffix: 'payment tasks'
}

/* =========================================
   HOTEL PHONE SYSTEM CARD
========================================= */

export const phone = {
  title: 'Hotel phone system',

  name: '3CX',

  logo: resolveImage(
    '3cx.svg',
    '3cx.png',
    '3cx.webp'
  ),

  description:
    'Keep your front desk and property teams connected.',

  features: [
    {
      label: 'Front desk',

      value: 'Reception'
    },

    {
      label: 'Guest rooms',

      value: 'Calls'
    },

    {
      label: 'Hotel teams',

      value: 'Internal'
    }
  ],

  note: 'Hotel communications'
}

/* =========================================
   FOOD MARKETPLACE CARD
========================================= */

export const food = {
  title: 'Food marketplace',

  name: 'SappyEats',

  logo: resolveImage(
    'sappyeats.svg',
    'sappyeats.png',
    'sappyeats.webp'
  ),

  description:
    'List your restaurant and introduce your food to more customers.',

  features: [
    'Restaurant',
    'Menu',
    'Customers'
  ],

  note: 'Restaurant marketplace'
}