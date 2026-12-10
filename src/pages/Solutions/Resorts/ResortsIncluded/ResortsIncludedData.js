const local = import.meta.glob(
  '../../../../assets/Solutions/Resorts/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

const resolveImage = (value) => {
  if (!value) return ''
  if (/^(https?:)?\/\//i.test(value)) return value
  if (value.startsWith('/')) return `${import.meta.env.BASE_URL}${value.slice(1)}`
  const stem = (v) => v.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()
  const key = Object.keys(local).find((k) => stem(k) === stem(value))
  return key ? local[key] : ''
}

export const resortsIncludedIntro = {
  title: "What's included",
  description:
    'Packages, food and beverage outlets, resort operations and tour operator sales built into one connected platform.'
}

export const packagesCard = {
  title: 'Packages',
  description:
    'Bundle rooms, meals and resort activities with separate local and foreign pricing on one guest bill.',
  image: resolveImage('ResortIncluded1'),
  alt: 'Resort packages with local and foreign pricing and meal plans',
  pills: ['Local & foreign', 'Meal plans'],
  endPill: 'Extras'
}

export const fnbCard = {
  title: 'Food and beverage',
  description:
    "Restaurant and bar POS with kitchen screens, posting room charges straight to the guest's folio.",
  hubLabel: 'POS Hub',
  nodes: [
    { id: 'restaurant', label: 'Restaurant', icon: 'utensils', tone: 'amber' },
    { id: 'bar', label: 'Bar POS', icon: 'glass', tone: 'rose' },
    { id: 'folio', label: 'Room charges', icon: 'folio', tone: 'emerald' },
    { id: 'kitchen', label: 'Kitchen screens', icon: 'screen', tone: 'sky' }
  ]
}

export const operationsCard = {
  title: 'Operations',
  description:
    'Housekeeping for rooms and public areas, guided night audit and store procurement managed from one daily workflow.',
  primaryTag: 'Housekeeping & audit',
  secondaryTag: 'Procurement',
  docTitle: 'Daily Resort Ops',
  docSubtitle: 'Live status across every department',
  docItems: [
    { label: 'Housekeeping', detail: 'Rooms, pool & public areas', status: 'Ready' },
    { label: 'Night audit', detail: 'Guided end-of-day close', status: 'Verified' },
    { label: 'Procurement', detail: 'Stores, stock & supplier POs', status: 'Synced' }
  ],
  image: resolveImage('ResortIncluded2'),
  alt: 'Resort housekeeping, night audit and procurement operations'
}

export const b2bCard = {
  brand: 'SaaSBeds · B2B',
  badge: 'Tour Operator Panel',
  title: 'B2B & Tour Operators',
  description:
    'Manage agency contracts, agreed operator discounts and the Tour Operator Report without spreadsheets.',
  searchPlaceholder: 'Search tour operator or discount...',
  highlights: ['Operator panel', 'Operator discounts', 'Tour Operator Report']
}