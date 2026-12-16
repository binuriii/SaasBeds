// Put images in assets/Platform/Reports/ (path is relative to THIS file).
// Names (any extension, any case): ReportsShowcase1, ReportsShowcase2
const local = import.meta.glob(
  '../../../../assets/Platform/Reports/*.{png,jpg,jpeg,webp,avif,svg}',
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
      `[ReportsShowcase] Image not found: "${value}". Files found:`,
      Object.keys(local)
    )
  }

  return key ? local[key] : ''
}


export const showcase = {
  title: 'See how your property is performing',

  description:
    'A reports dashboard compares bookings, arrivals, departures, in-house guests, revenue, occupancy, ADR, RevPAR and outstanding balances with the previous period.',

  features: [
    'Bookings',
    'Arrivals',
    'Departures',
    'In-house guests',
    'Revenue',
    'Occupancy',
    'ADR',
    'RevPAR',
    'Outstanding balances',
  ],
}


export const teamImage = {
  src: resolveImage('ReportsShowcase1.jpeg'),

  alt: 'Hotel manager reviewing reports',

  label: '27 reports',

  caption: 'Each one opens with filters, results and export.'
}

export const hotelImage = {
  src: resolveImage('ReportsShowcase2.jpeg'),

  alt: 'Hotel with a reports dashboard'
}

export const platformInfo = {
  title: 'Behind the dashboard',

  subtitle: '27 reports',

  highlight: 'Filters, results and export',

  description:
    'Behind the dashboard, 27 reports open with filters, results and export.'
}

/* Mock dashboard. Numbers only fill the screen. Edit freely.
   bars is the number of bars; activeBars is how many are highlighted. */
export const dashboard = {
  metrics: [
    {
      label: 'Reports',
      value: '27',
      unit: 'Filters + export'
    },
    {
      label: 'Compared metrics',
      value: '09',
      unit: 'Vs previous period'
    }
  ],

  label: 'Compared with the previous period',

  status: 'Compared',

  bars: 14,

  activeBars: 9
}