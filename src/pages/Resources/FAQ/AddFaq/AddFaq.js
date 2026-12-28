// Your image: src/assets/Company/FAQ/question.png (or jpg, webp, avif, svg)
const local = import.meta.glob('../../../../assets/Resources/FAQ/question.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' })

export const intro = {
  title: 'Frequently asked questions',
  description: 'Quick answers about using SaaSBeds at your property.',
  link: { label: 'Book a demo', href: '/demo/', after: 'to see it in action.' }
}

export const ask = {
  title: 'Any question?',
  description: 'Ask us anything you want to know about SaaSBeds.',
  image: Object.values(local)[0] || ''
}

export const pageSize = 5

// link is optional: { label, href }
const faq = (question, answer, link) => ({ question, answer, link })
export const faqs = [
  faq('What is SaaSBeds?', 'A cloud hotel management platform with PMS, channel manager, booking engine, POS, HRM and AI agents, built in Sri Lanka.'),
  faq('How much does SaaSBeds cost?', 'Pricing is by number of rooms and package.', { label: 'See Pricing', href: '/pricing/' }),
  faq('Is there a free trial?', 'Please contact us to ask about a free trial.'),
  faq('How long does setup take?', 'Setup time depends on your property. Contact us for an estimate.'),
  faq('Can I switch from my current PMS?', 'Yes, we help move your rooms, rates and future bookings.'),
  faq('Does SaaSBeds work on mobile?', 'Yes, in the browser and the mobile app.'),
  faq('Do I need to install anything?', 'No, it runs in the browser.'),
  faq('Which currencies are supported?', 'LKR and USD.'),
  faq('Is my data safe?', 'Yes. Data is stored in the cloud with role-based access.', { label: 'See Security', href: '/security/' }),
  faq('Can I cancel anytime?', 'Please contact us about cancellation terms for your package.')
]