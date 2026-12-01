// Images for this page
const local = import.meta.glob(
  '../../../../assets/Platform/InventoryProcurement/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

// Fallback images (the Features page images), used only if the
// InventoryProcurement images are missing
const fallback = import.meta.glob(
  '../../../../assets/Platform/InventoryProcurement/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

const isRemote = (v) =>
  /^(https?:)?\/\//i.test(v) || /^(data|blob):/i.test(v)

const stem = (path) =>
  path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()

const findIn = (files, name) => {
  const key = Object.keys(files).find((k) => stem(k) === stem(name))
  return key ? files[key] : ''
}

const resolveImage = (value, fallbackName) => {
  if (!value) return ''
  if (isRemote(value)) return value

  if (value.startsWith('/')) {
    return `${import.meta.env.BASE_URL}${value.slice(1)}`
  }

  const found = findIn(local, value)
  if (found) return found

  if (import.meta.env.DEV) {
    console.warn(
      `[InventoryProcurement] Image not found: "${value}". Files found:`,
      Object.keys(local)
    )
  }

  return fallbackName ? findIn(fallback, fallbackName) : ''
}

export const seo = {
  path: '/features/hotel-inventory-procurement/',
  title: 'Hotel Inventory & Procurement Software | SaaSBeds',
  description:
    'Request, approve, order, receive and control stock in one ledger, with suppliers, transfers, adjustments and low-stock alerts.'
}

export const showcase = {
  title: 'Control what you buy and what you use',
  description:
    'Every purchase moves from request to approval, order, receipt and stock control in one ledger. Know what is in the store, what is on order and who approved it.',
  features: [
    'Requests',
    'Approvals',
    'Purchase orders',
    'Goods received',
    'Stock control',
    'Suppliers',
    'Transfers',
    'Adjustments',
    'Low-stock alerts'
  ],
  primaryText: 'Book a demo',
  primaryHref: 'https://saasbeds.com/book-a-demo/',
  secondaryText: 'See pricing',
  secondaryHref: '/pricing'
}

export const teamImage = {
  src: resolveImage('Inventory1.jpeg', 'Inventory2.jpg'),
  alt: 'Hotel store room with organised stock',
  label: 'Request to stock control',
  caption: 'One ledger for every purchase.'
}

export const hotelImage = {
  src: resolveImage('Inventory2.jpeg', 'Inventory2.jpg'),
  alt: 'Hotel inventory and procurement'
}

export const platformInfo = {
  title: 'Stop losing money in the store room',
  points: [
    {
      title: 'Approvals built in',
      text: 'No purchase goes out without sign-off.'
    },
    {
      title: 'One stock ledger',
      text: 'Every movement is recorded.'
    },
    {
      title: 'Alerts before you run out',
      text: 'Low-stock alerts warn you early.'
    }
  ]
}

export const dashboard = {
  metrics: [
    { label: 'Stock ledger', value: '01', unit: 'One ledger' },
    { label: 'Purchase flow', value: '05', unit: 'Request to stock control' }
  ],
  label: 'Low-stock alerts',
  status: 'Alerts on',
  bars: 14,
  activeBars: 9
}