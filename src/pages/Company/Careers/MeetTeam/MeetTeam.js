// Photos: put files in src/assets/Company/Team/ (portrait, plain light background works best).
const local = import.meta.glob('../../../../assets/Company/Careers/*.{png,jpg,jpeg,webp,avif}', {
  eager: true, query: '?url', import: 'default'
})
const byName = Object.fromEntries(Object.entries(local).map(([p, url]) => [p.split('/').pop(), url]))
const img = (name) => byName[name] || ''

// TODO [confirm]: names, roles and the quote are SAMPLE content. Replace before publishing.
export const teamIntro = {
  title: 'Meet our team',
  description: 'Developers, designers and support people working together to make each day easier for hotels.',
  secondary: { label: 'View open roles', href: '#current-openings-title' },
  primary: { label: 'Get in touch', href: '#' }
}

export const teamMembers = [
  { name: 'Nimal Perera', role: 'Frontend Developer', image: img('Team1.jpg') },
  { name: 'Ayesha Fernando', role: 'Customer Success Lead', image: img('Team2.jpg') },
  { name: 'Kavindu Silva', role: 'UI/UX Designer', image: img('Team3.jpg') },
  { name: 'Dilani Jayasinghe', role: 'Business Development', image: img('Team4.jpg') },
  { name: 'Ravi Kumar', role: 'Support Specialist', image: img('Team5.jpg') },
  { name: 'Fathima Rizwan', role: 'QA Engineer', image: img('Team6.jpg') }
]

// Use only a real quote, with the person's permission. Set text to '' to hide this block.
export const teamQuote = {
  text: 'We listen closely to hotel teams, then build the simple tools that help them spend more time with guests.',
  name: 'The SaaSBeds team',
  role: 'Our promise to hoteliers',
  avatar: img('Quote.jpg')
}