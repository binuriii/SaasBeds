// Photo (optional): put Support.jpg in the folder below.
// Adjust the ../ count to match where THIS file sits (the last one must reach src/).
const local = import.meta.glob('../../../../assets/Solutions/Resorts/*.{png,jpg,jpeg,webp,avif}', {
  eager: true, query: '?url', import: 'default'
})
const byName = Object.fromEntries(Object.entries(local).map(([p, url]) => [p.split('/').pop(), url]))

export const supportImage = {
  src: byName['Support.jpg'] || '',
  alt: 'SaaSBeds team supporting a resort in Colombo'
}

export const supportCta = {
  text: 'Book a demo',
  href: 'https://saasbeds.com/book-a-demo/'
}

export const supportHeading = {
  eyebrow: 'Onboarding & local support',
  title: 'Setup, training and local support.',
  description: 'Switching resort software takes coordination. Our Colombo team stays with you through go-live.'
}

export const supportSummary = {
  statusLabel: 'Local support · Colombo',
  timelineLabel: 'Dedicated onboarding',
  timelineValue: '24 h'
}

export const supportPillars = [
  {
    id: 'setup-import',
    icon: 'setup',
    title: 'Setup & data import',
    description: 'We set up rooms, packages, meal plans and POS outlets, and bring your bookings across.'
  },
  {
    id: 'training',
    icon: 'team',
    title: 'Staff training',
    description: 'Hands-on training for front desk, F&B, housekeeping, stores and reservations.'
  },
  {
    id: 'local-support',
    icon: 'headset',
    title: 'Local support',
    description: 'Call our Colombo team on 0112 000 562 for help with resorts, tour operators and daily operations.'
  }
]