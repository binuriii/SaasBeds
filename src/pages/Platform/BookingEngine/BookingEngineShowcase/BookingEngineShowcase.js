// Images for this section: src/assets/Platform/BookingEngine/
// Change the folder name below if your images live somewhere else.
// The folder name is case sensitive on GitHub and Linux builds.
const local = import.meta.glob(
  '../../../../assets/Platform/BookingEngine/*.{png,jpg,jpeg,webp,avif,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
)

// Supports local images, external URLs and public paths
const isRemote = (v) =>
  /^(https?:)?\/\//i.test(v) || /^(data|blob):/i.test(v)

// Matches by file name only, ignoring extension and letter case
const stem = (path) =>
  path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()

const resolveImage = (value) => {
  if (!value) return ''

  if (isRemote(value)) return value

  if (value.startsWith('/')) {
    return `${import.meta.env.BASE_URL}${value.slice(1)}`
  }

  const key = Object.keys(local).find((k) => stem(k) === stem(value))

  if (!key && import.meta.env.DEV) {
    console.warn(
      `[BookingEngine] Image not found: "${value}". Files found:`,
      Object.keys(local)
    )
  }

  return key ? local[key] : ''
}


export const showcase = {
  title: 'Keep the commission, keep the guest',

  description:
    'Take direct bookings on your website, at your own rates.',

  // Short labels taken from the three features below
  tags: [
    'Rate Manager',
    'Seasonal rates',
    'Packages',
    'Offers',
    'Priced extras',
    'Booking alerts'
  ]
}


export const teamImage = {
  src: resolveImage('BookingEngine1.jpg'),

  alt: 'Guest booking a hotel room directly on a website',

  label: 'Direct bookings, your way',

  caption: 'Your rates. Your guests.'
}

export const hotelImage = {
  src: resolveImage('BookingEngine2.jpg'),

  alt: 'Hotel taking direct bookings through its own website'
}


/* Feature text comes from the feature list */
export const features = {
  title: 'What you get',

  items: [
    {
      title: 'Your rates, your rules',

      description:
        'Prices come straight from your seasonal Rate Manager.'
    },

    {
      title: 'Sell more than rooms',

      description:
        'Packages, offers and priced extras at checkout.'
    },

    {
      title: 'Instant alerts',

      description:
        'Website booking alerts tell the front desk the moment a booking arrives.'
    }
  ]
}


/* Sample values that only fill the mock screen. Edit freely. */
export const dashboard = {
  metrics: [
    { label: 'Direct bookings', value: '18', unit: 'this week' },
    { label: 'Packages sold', value: '07', unit: 'this week' },
    { label: 'Extras sold', value: '23', unit: 'this week' }
  ],

  activity: {
    label: 'Website bookings',

    value: 'Live',

    bars: 14,

    activeBars: 9
  },

  alerts: [
    {
      title: 'New website booking',
      detail: 'Deluxe room · 2 nights',
      time: 'Just now'
    },

    {
      title: 'New website booking',
      detail: 'Family suite · Breakfast package',
      time: '3 min ago'
    }
  ]
}