const local = import.meta.glob(
  '../../../../assets/Platform/RestaurantPOS/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

// Fallback images (Housekeeping ValueIntro), used only if the
// RestaurantPos images are missing
const fallback = import.meta.glob(
  '../../../../assets/Platform/RestaurantPOS/*.{png,jpg,jpeg,webp,avif,svg}',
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
      `[RestaurantPos] Image not found: "${value}". Files found:`,
      Object.keys(local)
    )
  }

  return fallbackName ? findIn(fallback, fallbackName) : ''
}

export const valueIntro = {
  title: 'Service, kitchen and billing, connected',

  description:
    'No more chasing room charges. Bills post to the guest folio, and posting status shows in the PMS.',

  tags: [
    'Room charges to folio',
    'Faster service',
    'Stock under control'
  ],

  builtFor: {
    label: 'Built for:',
    items: [
      'hotel restaurants',
      'resorts',
      'stand-alone restaurants and cafés',
      'multi-outlet groups'
    ]
  }
}

export const portrait = {
  title: 'Faster service',

  description:
    'Waiter orders go straight to kitchen tickets and display screens.',

  image: resolveImage('RestaurantPos2.jpg', 'ValueIntro2.jpeg'),

  alt: 'Restaurant waiter taking an order',

  pills: [
    'Waiter orders',
    'Kitchen tickets',
    'Display screens'
  ]
}

export const card = {
  title: 'Stock under control',

  description:
    'Ingredients, suppliers and purchasing live in the same system.',

  image: resolveImage('RestaurantPosValueIntro.jpeg', 'RestaurantPos1.jpg'),

  alt: 'Restaurant kitchen stock and ingredients',

  pills: [
    'Ingredients',
    'Suppliers',
    'Purchasing'
  ]
}