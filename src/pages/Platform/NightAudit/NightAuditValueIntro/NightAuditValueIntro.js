// Local images from src/assets/Platform/NightAudit
const local = import.meta.glob(
  '../../../../assets/Platform/NightAudit/*.{png,jpg,jpeg,webp,avif,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
)

// Supports local images, external URLs and public paths
const isRemote = (v) =>
  /^(https?:)?\/\//i.test(v) || /^(data|blob):/i.test(v)

const resolveImage = (value) => {
  if (!value) return ''

  if (isRemote(value)) return value

  if (value.startsWith('/')) {
    return `${import.meta.env.BASE_URL}${value.slice(1)}`
  }

  const name = value.split('/').pop()

  return local[
    `../../../../assets/Platform/NightAudit/${name}`
  ] || ''
}

export const nightAuditValueIntro = {
  title: 'A night audit anyone on shift can run',

  // Paragraph shown in the bottom right corner. Replace with your own text.
  note: 'Every outlet bill is settled, every transaction is verified, and every step is recorded, ensuring an accurate and consistent end-of-day process.',

  image: resolveImage('ValueIntroMain.jpg'),

  alt: 'Hotel night audit operations',

  primaryText: 'Book a demo',

  primaryHref: 'https://saasbeds.com/book-a-demo/'
}

export const nightAuditFeatures = [
  {
    id: '01',

    title: 'Guided steps',

    description:
      'The system shows what to close next.',

    image: resolveImage('ValueIntro1.jpg'),

    alt: 'Guided night audit process'
  },

  {
    id: '02',

    title: 'Clean books',

    description:
      'Restaurant and outlet bills are settled before the day ends.',

    image: resolveImage('ValueIntro2.jpg'),

    alt: 'Hotel financial records and billing'
  },

  {
    id: '03',

    title: 'A clear record',

    description:
      'The Night Audit Report shows how each day was closed.',

    image: resolveImage('ValueIntro3.jpg'),

    alt: 'Hotel night audit report'
  }
]