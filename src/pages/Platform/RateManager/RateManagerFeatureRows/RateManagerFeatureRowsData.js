const local = import.meta.glob(
  '../../../../assets/Platform/RateManager/*.{png,jpg,jpeg,webp,avif,svg}',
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
      `[RateManager] Image not found: "${value}". Files found:`,
      Object.keys(local)
    )
  }

  return key ? local[key] : ''
}


export const showcase = {
  title: 'Stable direct rates, without the spreadsheet',

  description:
    'Price by season. Add a date range and price it once.',

  features: [
    'Price by season',
    'Two currencies',
    'Every edit logged',
  ],
}


export const teamImage = {
  src: resolveImage('RateManager1.jpeg'),

  alt: 'Hotel reservations manager reviewing room rates',

  label: 'Every edit logged',

  caption: 'The Rate Change Report shows who changed what.'
}

export const hotelImage = {
  src: resolveImage('RateManager2.jpeg'),

  alt: 'Hotel room with seasonal rates'
}

export const platformInfo = {
  title: 'Two currencies',

  subtitle: 'Local and foreign guests',

  highlight: 'The right price for every guest',

  description:
    'Local and foreign guests each see the right price.'
}

/* Mock rate card. Names, dates and prices only fill the screen. Edit freely.
   level is the bar length (0 to 100) comparing one season with the others. */
export const dashboard = {
  label: 'Seasonal rates',

  currencies: ['LKR', 'USD'],

  seasons: [
    {
      name: 'Low season',
      range: '1 May – 31 Jul',
      level: 48,
      prices: { LKR: '18,500', USD: '62' }
    },
    {
      name: 'Shoulder',
      range: '1 Aug – 19 Dec',
      level: 70,
      prices: { LKR: '24,000', USD: '80' }
    },
    {
      name: 'Peak season',
      range: '20 Dec – 5 Jan',
      level: 100,
      prices: { LKR: '31,500', USD: '105' }
    }
  ],

  log: {
    status: 'Logged',
    text: 'Peak season updated by Nimal · 10:42'
  }
}