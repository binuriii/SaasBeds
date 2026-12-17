// Adjust this path to wherever your team photos live.
const local = import.meta.glob(
  '../../../../assets/Company/AboutUs/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

const resolveImage = (name) => {
  const stem = (value) =>
    value
      .split('/')
      .pop()
      .replace(/\.[^.]+$/, '')
      .toLowerCase()
  const key = Object.keys(local).find((k) => stem(k) === stem(name))
  return key ? local[key] : ''
}

export const ourTeam = {
  title: 'Our Team',
  description: 'The people building SaaSBeds for independent properties.',
  pill: '4 people building SaaSBeds'
}

// TODO: replace every placeholder below with your real team.
export const team = [
  {
    id: 'member-1',
    name: 'Full Name',
    role: 'Founder & CEO',
    quote: 'We build the tools we wished every independent hotel had.',
    text: 'Leads product direction and works directly with property owners to keep every module simple, connected and useful from day one.',
    tags: ['Product', 'Strategy', 'Hospitality'],
    image: resolveImage('Team'),
    alt: 'Portrait of the founder and CEO'
  },
  {
    id: 'member-2',
    name: 'Full Name',
    role: 'Head of Engineering',
    quote: 'One live system, so your team never works from stale numbers.',
    text: 'Owns the platform architecture, keeping rates, bookings and billing in sync across every channel and module.',
    tags: ['Architecture', 'Integrations', 'Reliability'],
    image: resolveImage('member-2'),
    alt: 'Portrait of the head of engineering'
  },
  {
    id: 'member-3',
    name: 'Full Name',
    role: 'Head of Design',
    quote: 'Good software should feel obvious on a busy front desk.',
    text: 'Shapes the interface so staff can learn it in minutes and guests get a clean, fast booking experience.',
    tags: ['UX', 'Interface', 'Brand'],
    image: resolveImage('member-3'),
    alt: 'Portrait of the head of design'
  },
  {
    id: 'member-4',
    name: 'Full Name',
    role: 'Customer Success Lead',
    quote: 'Every property gets a real person who knows their setup.',
    text: 'Guides properties through onboarding and support, so the system works around the way each team already runs.',
    tags: ['Onboarding', 'Support', 'Training'],
    image: resolveImage('member-4'),
    alt: 'Portrait of the customer success lead'
  }
]

