const local = import.meta.glob(
  '../../../../assets/AiAgentsOverview/*.{png,jpg,jpeg,webp,avif,svg}',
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

export const twoAgentsIntro = {
  title: 'Two AI agents built around your live hotel data',
  image: resolveImage('frontdesk'),
  alt: 'Hotel front desk running on SaaSBeds',
  note: 'Both agents work from the same live availability, rates and reservations, so staff and guests always get the same answer. Replace this with your own copy.',
  primaryText: 'Book a demo',
  primaryHref: 'https://saasbeds.com/book-a-demo/'
}

export const agentFeatures = [
  {
    id: '01',
    title: 'AI Receptionist — for staff.',
    description:
      'On every page of the console. Answers availability and rate questions, drafts reservations and answers management questions.',
    image: resolveImage('AIReceptionist'),
    alt: 'AI Receptionist inside the SaaSBeds hotel console'
  },
  {
    id: '02',
    title: 'AI Front Desk Manager — for guests.',
    description:
      'On your website and booking engine. Answers questions at any hour and guides guests to book direct.',
    image: resolveImage('AIFrontDesk'),
    alt: 'AI Front Desk Manager assisting website guests'
  }
]