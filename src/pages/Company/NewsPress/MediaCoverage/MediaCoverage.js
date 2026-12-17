// Article images + publication logos: put files in src/assets/Company/MediaCoverage/
// and use the file names below. The ../ count is relative to THIS file (4 levels up = src/).
// Leave a name as '' for no image / no logo (the publication name is shown instead).
const local = import.meta.glob(
  '../../../../assets/Company/PressReleases/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)
const byName = Object.fromEntries(
  Object.entries(local).map(([path, url]) => [path.split('/').pop(), url])
)
const resolveImage = (name) => {
  if (!name) return ''
  const url = byName[name]
  if (!url && import.meta.env.DEV) {
    console.warn(`[MediaCoverage] Image not found: "${name}". Found:`, Object.keys(byName))
  }
  return url || ''
}

export const mediaCoverageIntro = {
  title: 'Media coverage',
  description: 'Articles, interviews and news stories published about SaaSBeds by other websites.'
}

// tone: blue | lime | pink  (placeholder color when there is no image)
// href is the external article link (opens in a new tab).
export const mediaCoverage = [
  {
    id: '01',
    publication: 'News publication',
    date: 'Publication date',
    dateTime: '',
    title: 'Featured article headline',
    cta: 'Read full article',
    href: '#',
    image: resolveImage('MediaCoverage1.jpg'),
    alt: 'Featured article image',
    logo: resolveImage('Logo1.svg'),
    tone: 'blue'
  },
  {
    id: '02',
    publication: 'Technology magazine',
    date: 'Publication date',
    dateTime: '',
    title: 'Featured article headline',
    cta: 'Read full article',
    href: '#',
    image: resolveImage('MediaCoverage2.jpg'),
    alt: 'Featured article image',
    logo: resolveImage('Logo2.svg'),
    tone: 'lime'
  },
  {
    id: '03',
    publication: 'Industry publication',
    date: 'Publication date',
    dateTime: '',
    title: 'Featured article headline',
    cta: 'Read full article',
    href: '#',
    image: resolveImage('MediaCoverage3.jpg'),
    alt: 'Featured article image',
    logo: resolveImage('Logo3.svg'),
    tone: 'pink'
  }
]