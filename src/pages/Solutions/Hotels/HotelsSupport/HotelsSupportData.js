const local = import.meta.glob('../../../../assets/Solutions/Hotels/*.{png,jpg,jpeg,webp,avif}', {
  eager: true, query: '?url', import: 'default'
})
const byName = Object.fromEntries(Object.entries(local).map(([p, url]) => [p.split('/').pop(), url]))

export const supportImage = {
  src: byName['Support.jpg'] || '',
  alt: 'SaaSBeds team supporting a hotel in Colombo'
}

export const supportCta = {
  text: 'Book a demo',
  href: 'https://saasbeds.com/book-a-demo/'
}

export const supportHeading = {
  eyebrow: 'Onboarding & local support',
  title: 'Setup, training and local support.',
  description:
    'Our Colombo team sets up your property, imports your bookings and trains your staff.'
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
    description: 'We set up your rooms, rates and channels and bring your bookings across.'
  },
  {
    id: 'training',
    icon: 'team',
    title: 'Staff training',
    description: 'On site or online, for every team, with step-by-step guides and videos.'
  },
  {
    id: 'local-support',
    icon: 'headset',
    title: 'Local support',
    description: 'Call our Colombo team on 0112 000 562 whenever you need a hand.'
  }
]