// Sample entries for the design. Replace with verified release dates,
// summaries, screenshots and help article URLs before publishing.

const images = import.meta.glob(
  '/src/assets/Resources/ProductUpdates/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}',
  { eager: true, query: '?url', import: 'default' }
)

function screenshot(filename) {
  return images['/src/assets/Resources/ProductUpdates/' + filename] || ''
}

export const releaseNotes = {
  title: "Explore what's new",
  description: 'Browse product releases by date, module or update type.',
  types: ['All updates', 'New', 'Improved', 'Fixed']
}

export const releases = [
  {
    id: 'reservation-management',
    date: '2026-12-08',
    tag: 'New',
    module: 'PMS',
    title: 'A smarter reservation experience',
    description: 'Manage reservations and room availability from a more organised front desk workspace.',
    image: screenshot('PMS.webp'),
    alt: 'Reservation management screenshot',
    helpHref: '',
    sample: true
  },
  {
    id: 'channel-overview',
    date: '2026-12-03',
    tag: 'Improved',
    module: 'Channel Manager',
    title: 'A clearer channel overview',
    description: 'Explore room rates, availability and booking channels with a simplified overview.',
    image: screenshot('ChannelManager.webp'),
    alt: 'Channel manager screenshot',
    helpHref: '',
    sample: true
  },
  {
    id: 'order-processing',
    date: '2026-11-24',
    tag: 'Fixed',
    module: 'Restaurant POS',
    title: 'Smoother order processing',
    description: 'Refinements to restaurant ordering help keep the order management workflow consistent.',
    image: screenshot('RestaurantPOS.webp'),
    alt: 'Restaurant POS screenshot',
    helpHref: '',
    sample: true
  },
  {
    id: 'staff-management',
    date: '2026-11-15',
    tag: 'New',
    module: 'HRM',
    title: 'A simpler employee workspace',
    description: 'Access staff information and everyday employee management tasks in one organised view.',
    image: screenshot('HRM.webp'),
    alt: 'Employee management screenshot',
    helpHref: '',
    sample: true
  }
].sort((a, b) => b.date.localeCompare(a.date))

export const modules = [
  'All modules',
  ...new Set(releases.map(release => release.module))
]

export function formatDate(date, options = {
  day: 'numeric', month: 'short', year: 'numeric'
}) {
  return new Intl.DateTimeFormat('en-GB', {
    ...options,
    timeZone: 'UTC'
  }).format(new Date(date + 'T00:00:00Z'))
}