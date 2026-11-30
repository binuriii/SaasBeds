const local = import.meta.glob(
  '../../../../assets/Platform/NightAudit/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

const resolveImage = (value) => {
  if (!value) return ''
  if (/^(https?:)?\/\//i.test(value)) return value
  if (value.startsWith('/')) return `${import.meta.env.BASE_URL}${value.slice(1)}`
  const name = value.split('/').pop()
  return local[`../../../../assets/Platform/NightAudit/${name}`] || ''
}

export const nightAuditAvatars = [
  'https://randomuser.me/api/portraits/women/44.jpg',
  'https://randomuser.me/api/portraits/men/32.jpg',
  'https://randomuser.me/api/portraits/women/68.jpg'
]

export const nightAuditRateAvatars = [
  'https://randomuser.me/api/portraits/men/46.jpg',
  'https://randomuser.me/api/portraits/women/65.jpg',
  'https://randomuser.me/api/portraits/men/75.jpg'
]

export const nightAuditFeatureRowsIntro = {
  title: 'Feature rows',
  description:
    'A simple end-of-day workflow. Each card highlights one part of the night audit process so staff can close the day with confidence.'
}

export const nightAuditFeatureRowsCards = [
  {
    eyebrow: '01',
    title: 'Check-outs and check-ins',
    description: 'Resolve departures and arrivals still open for the day.',
    image: resolveImage('Feature1.png'),
    alt: 'Hotel reception and guest check-in',
    cta: 'Review arrivals',
    meta: 'Front desk task',
    badge: 'Live queue'
  },
  {
    eyebrow: '02',
    title: 'Outlet bills',
    description: 'Make sure restaurant and bar charges are posted or settled.',
    value: '24',
    suffix: 'bills',
    note: 'Ready to post'
  },
  {
    title: 'Rate checks',
    description: 'Confirm room rates before they are posted.',
    chip: 'Rate review',
    stat: '12',
    statLabel: 'rooms to verify'
  },
  {
    title: 'Close of day',
    description: 'Roll the date only when every step is complete.',
    value: '92%',
    note: 'Checklist complete'
  },
  {
    title: 'Night Audit Report',
    description: 'A record of each close, ready for management and accounts.',
    image: resolveImage('ValueIntro3.jpg'),
    alt: 'Hotel management financial reporting',
    note: 'Recent close history'
  }
]