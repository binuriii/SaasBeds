// Photos (optional): put files in src/assets/Company/WhyWorkHere/ and use the file names below.
// The ../ count is relative to THIS file (4 levels up = src/). Leave '' for a plain color card.
const local = import.meta.glob(
  '../../../../assets/Company/Careers/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)
const byName = Object.fromEntries(
  Object.entries(local).map(([path, url]) => [path.split('/').pop(), url])
)
const resolveImage = (name) => {
  if (!name) return ''
  const url = byName[name]
  if (!url && import.meta.env.DEV) {
    console.warn(`[WhyWorkHere] Image not found: "${name}". Found:`, Object.keys(byName))
  }
  return url || ''
}

// TODO [confirm]: draft wording. Confirm values and benefits with the company before publishing.
export const whyWorkHereIntro = {
  title: 'Why work here',
  description: 'Build software that helps hotels run smoother days, with a team that listens, learns and looks out for each other.'
}

export const whyWorkHereImages = {
  main: resolveImage('WhyWorkHere1.jpg'),
  mainAlt: 'The SaaSBeds team at work',
  side: resolveImage('WhyWorkHere2.jpg'),
  sideAlt: 'Colleagues collaborating'
}

// Messages that rotate on top of each photo
export const whyWorkHereToasts = {
  main: ['New booking received', 'Room 204 is ready', 'Guest checked in'],
  side: ['Idea shared', 'Code reviewed', 'Update shipped']
}

export const whyWorkHereValues = {
  title: 'Our values',
  items: [
    { icon: 'bell', title: 'Hoteliers first', text: 'We start with the problems front desk and housekeeping teams face.' },
    { icon: 'check', title: 'Own it', text: 'We take an idea from first sketch to release and stand behind it.' },
    { icon: 'team', title: 'Grow together', text: 'We share what we know, ask early and give kind, honest feedback.' }
  ]
}

// cta is optional: remove `cta` and `href` to hide the button.
export const whyWorkHereBenefits = {
  title: 'Benefits that travel with you',
  text: 'Support to do your best work, and time to rest after it.',
  cardTitle: 'What you get',
  items: [
    { icon: 'clock', title: 'Flexible working hours' },
    { icon: 'book', title: 'Learning and training support' },
    { icon: 'sun', title: 'Paid leave and holidays' },
    { icon: 'heart', title: 'Health and wellbeing cover' }
  ],
  cta: 'View open roles',
  href: '#'
}