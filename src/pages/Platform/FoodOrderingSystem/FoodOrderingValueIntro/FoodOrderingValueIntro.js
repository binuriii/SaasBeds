// Local images from src/assets/Platform/FoodOrderingSystem
// The folder name is case sensitive on GitHub and Linux builds.
const local = import.meta.glob(
  '../../../../assets/Platform/FoodOrdering/*.{png,jpg,jpeg,webp,avif,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
)

// Supports local images, external URLs and public paths
const isRemote = (v) =>
  /^(https?:)?\/\//i.test(v) || /^(data|blob):/i.test(v)

// Matches by file name only, ignoring the extension and letter case,
// so 'ValueIntro1.jpg' also finds 'valueintro1.jpeg'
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

export const foodOrderingValueIntro = {
  title: 'More orders without more phone calls',

  note: 'Bring your menu online, reach new customers through SappyEats, and accept orders without answering phone calls.Keep online and dine-in orders connected through one kitchen workflow.',
  image: resolveImage('FoodMain.jpg'),

  alt: 'Guest ordering food online from a restaurant menu'
}

export const foodOrderingFeatures = [
  {
    id: '01',

    title: 'Your menu, online',

    description:
      'Guests browse and order without calling.',

    image: resolveImage('Food1.jpg'),

    alt: 'Restaurant menu shown online'
  },

  {
    id: '02',

    title: 'New customers',

    description:
      'A SappyEats listing puts you in front of diners searching for food.',

    image: resolveImage('Food2.jpg'),

    alt: 'Restaurant listed on the SappyEats food marketplace'
  },

  {
    id: '03',

    title: 'One kitchen flow',

    description:
      'Online and dine-in orders use the same tickets and screens.',

    image: resolveImage('Food3.jpg'),

    alt: 'Kitchen display screen showing online and dine-in orders'
  }
]