const local = import.meta.glob(
  '../../../../assets/Platform/MobileAppForHoteliers/*.{png,jpg,jpeg,webp,avif,svg}',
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
      `[MobileAppForHoteliers] Image not found: "${value}". Files found:`,
      Object.keys(local)
    )
  }

  return key ? local[key] : ''
}


export const showcase = {
  title: 'Your property in your pocket',

  description:
    'Check bookings, performance and new arrivals from your phone.',

  // Short labels taken from the three features below
  tags: [
    'Arrivals',
    'Departures',
    'New bookings',
    'Occupancy',
    'Revenue',
    'Booking alerts'
  ]
}


export const teamImage = {
  src: resolveImage('MobileApp1.png'),

  alt: 'Hotel manager checking bookings on a phone',

  label: 'Hotel management on the go',

  caption: 'Your property, wherever you are.'
}

export const hotelImage = {
  src: resolveImage('MobileApp2.jpg'),

  alt: 'Hotel property managed from a mobile app'
}


/* Feature text comes from the feature list */
export const features = {
  title: 'What you can do',

  items: [
    {
      title: 'Bookings on the go',

      description:
        'See today’s arrivals, departures and new bookings.'
    },

    {
      title: 'Performance at a glance',

      description:
        'Check occupancy and revenue wherever you are.'
    },

    {
      title: 'Stay in the loop',

      description:
        'Get notified when new website or OTA bookings arrive.'
    }
  ]
}


/* Sample values that only fill the mock phone screen. Edit freely. */
export const dashboard = {
  metrics: [
    { label: 'Arrivals', value: '12', unit: 'today' },
    { label: 'Departures', value: '09', unit: 'today' },
    { label: 'New bookings', value: '05', unit: 'today' }
  ],

  occupancy: {
    label: 'Occupancy today',

    value: '78%',

    bars: 14,

    activeBars: 11
  },

  alerts: [
    {
      title: 'New website booking',
      detail: 'Deluxe room · 2 nights',
      time: 'Just now'
    },

    {
      title: 'New OTA booking',
      detail: 'Family suite · 3 nights',
      time: '4 min ago'
    }
  ]
}