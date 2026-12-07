// Images for this section: src/assets/Platform/FoodOrderingSystem/
// The folder name is case sensitive on GitHub and Linux builds.
const local = import.meta.glob(
  '../../../../assets/Platform/FoodOrdering/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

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
      `[FoodOrderingSystem] Image not found: "${value}". Files found:`,
      Object.keys(local)
    )
  }

  return key ? local[key] : ''
}

const demo = 'https://saasbeds.com/book-a-demo/'

export const foodOrderingFeatureRowsIntro = {
  title: 'Everything you need to sell online',

  description:
    'Online menus, website orders and the SappyEats marketplace, tied into your kitchen and your reports.'
}

/* Card text comes from the feature list. Everything else (order
   numbers, table numbers, chart values) only fills the mock screens. */
export const foodOrderingFeatureRowsCards = {
  menu: {
    title: 'Online Menus',

    description:
      'Categories, items and prices managed from the POS.',

    image: resolveImage('Feature1.jpg'),

    alt: 'Guest browsing a restaurant menu online',

    pills: ['Categories', 'Items', 'Prices'],

    cta: 'Book a demo',

    href: demo
  },

  website: {
    title: 'Website Orders',

    description:
      'Customers order from your own website.',

    feed: [
      { id: 'Web order #W218', time: 'Just now', status: 'New', tone: 'lime' },
      { id: 'Web order #W217', time: '6 min ago', status: 'Preparing', tone: 'white' },
      { id: 'Web order #W216', time: '14 min ago', status: 'Ready', tone: 'green' }
    ],

    note: 'Orders arrive in the POS',

    value: '3',

    suffix: 'new orders'
  },

  marketplace: {
    title: 'SappyEats Marketplace',

    description:
      'List your restaurant on the SappyEats food marketplace.',

    chip: 'Listed on SappyEats',

    listing: {
      initial: 'R',
      name: 'Your restaurant',
      meta: 'Food marketplace',
      status: 'Live'
    },

    footnote: 'In front of diners searching for food'
  },

  kitchen: {
    title: 'Kitchen Tickets',

    description:
      'Online orders print or display in the kitchen like any other order.',

    tickets: [
      {
        channel: 'Online',
        id: '#W218',
        tone: 'lime',
        lines: ['1 × Seafood rice', '2 × Fruit juice']
      },
      {
        channel: 'Dine-in',
        id: 'Table 6',
        tone: 'green',
        lines: ['1 × Club sandwich', '1 × Fruit juice']
      }
    ],

    outputs: [
      { label: 'Print', value: 'Kitchen printer' },
      { label: 'Display', value: 'Kitchen screen' },
      { label: 'Same', value: 'Ticket flow' }
    ]
  },

  reports: {
    title: 'Sales Reports',

    description:
      'Online sales sit alongside dine-in sales in your reports.',

    /* Bar heights are percentages of the chart height */
    week: [
      { label: 'Mon', dineIn: 46, online: 18 },
      { label: 'Tue', dineIn: 52, online: 24 },
      { label: 'Wed', dineIn: 48, online: 22 },
      { label: 'Thu', dineIn: 62, online: 30 },
      { label: 'Fri', dineIn: 78, online: 40 },
      { label: 'Sat', dineIn: 92, online: 52 },
      { label: 'Sun', dineIn: 70, online: 36 }
    ],

    legend: ['Dine-in', 'Online'],

    note: 'Sales by channel',

    headline: 'One report'
  }
}