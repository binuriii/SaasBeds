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
    console.warn(`[PressReleases] Image not found: "${name}". Found:`, Object.keys(byName))
  }
  return url || ''
}

export const pressReleasesIntro = {
  title: 'Press releases',
  description: 'The latest company announcements, product updates and partnership news from SaaSBeds.',
  // Paragraph shown under the small cards
  more: 'Follow our journey as we launch new features, enter new markets and build partnerships with the people and businesses we work alongside.'
}

// tone: blue | lime | pink  (card color, shown when there is no image)
// image is optional; href links to the full article.
export const pressReleases = [
  {
    id: '01',
    date: 'Publication date',
    dateTime: '',
    title: 'Introducing Our Latest Platform Update',
    summary: 'A short summary of the company announcement.',
    cta: 'Read press release',
    href: '#',
    image: resolveImage('PressRelease1.jpg'),
    alt: 'Introducing our latest platform update',
    tone: 'blue'
  },
  {
    id: '02',
    date: 'Publication date',
    dateTime: '',
    title: 'Expanding Into New Markets',
    summary: 'A short summary of the company announcement.',
    cta: 'Read press release',
    href: '#',
    image: resolveImage('PressRelease2.jpg'),
    alt: 'Expanding into new markets',
    tone: 'lime'
  },
  {
    id: '03',
    date: 'Publication date',
    dateTime: '',
    title: 'Announcing Our New Partnership',
    summary: 'A short summary of the company announcement.',
    cta: 'Read press release',
    href: '#',
    image: resolveImage('PressRelease3.jpg'),
    alt: 'Announcing our new partnership',
    tone: 'pink'
  }
]