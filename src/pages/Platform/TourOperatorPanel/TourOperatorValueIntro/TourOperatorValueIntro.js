// Local images from src/assets/Platform/TourOperatorPanel
// Change the folder name below if your images live somewhere else.
// The folder name is case sensitive on GitHub and Linux builds.
const local = import.meta.glob(
  '../../../../assets/Platform/TourOperatorPanel/*.{png,jpg,jpeg,webp,avif,svg}',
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
      `[TourOperatorPanel] Image not found: "${value}". Files found:`,
      Object.keys(local)
    )
  }

  return key ? local[key] : ''
}

export const tourOperatorValueIntro = {
  title: 'Replace the tour operator spreadsheet',

  // Optional paragraph for the bottom right corner.
  // Add `note: '...'` here to show it. Nothing is shown without it.

  image: resolveImage('ValueIntroMain.jpg'),

  alt: 'Tour operator bookings managed in one panel'
}

export const tourOperatorFeatures = [
  {
    id: '01',

    title: 'Discounts applied every time',

    description:
      'Each operator’s agreed discount is stored on their profile.',

    image: resolveImage('ValueIntro1.jpg'),

    alt: 'Tour operator profile showing an agreed discount'
  },

  {
    id: '02',

    title: 'Balances you can chase',

    description:
      'Revenue and outstanding amounts per operator.',

    image: resolveImage('ValueIntro2.jpg'),

    alt: 'Revenue and outstanding balances for each tour operator'
  },

  {
    id: '03',

    title: 'Know who produces',

    description:
      'Rank operators by guests, revenue and commission.',

    image: resolveImage('ValueIntro3.jpg'),

    alt: 'Tour operators ranked by guests, revenue and commission'
  }
]