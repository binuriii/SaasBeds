// Images: put files in src/assets/Company/Customers/
const local = import.meta.glob('../../../../assets/Company/BookDemo/*.{png,jpg,jpeg,webp,avif,svg}', {
  eager: true, query: '?url', import: 'default'
})
const byName = Object.fromEntries(Object.entries(local).map(([p, url]) => [p.split('/').pop(), url]))
const img = (name) => byName[name] || ''

export const demoIntro = {
  title: 'Book your demo',
  description: 'Tell us about your property and we will show you how SaaSBeds can work for you.'
}
export const demoPrivacyHref = '/privacy-policy'
export const demoThankYouPath = '/demo-thank-you'
// TODO: the URL that receives the form (your backend or form service).
export const demoEndpoint = ''

export const propertyTypes = ['Hotel', 'Boutique hotel', 'Resort', 'Guesthouse', 'Villa', 'Hostel', 'Other']
// TODO [confirm]: match these to your real products.
export const interests = ['Property management', 'Channel manager', 'Booking engine', 'Payments', 'Reports']

export const nextSteps = {
  title: 'What happens next',
  items: [
    { title: 'We call to confirm', text: 'We check your details and agree a time that suits you.' },
    { title: '30-minute online demo', text: 'See SaaSBeds in action and ask your questions.' }, // TODO [confirm length]
    { title: 'Pricing for your rooms', text: 'You get a price based on your number of rooms.' }
  ]
}

// Image at the top of the blue card: src/assets/Company/Customers/DemoSide.jpg
export const sideImage = { src: img('DemoSide.jpg'), alt: 'Hotel team using SaaSBeds' }

// Use the customer's own words, rating, photo and date. Set text to '' to hide the card.
// Photo goes in the same Customers folder.
export const customerQuote = {
  text: 'Add a real customer quote here.',
  author: 'Customer name',
  property: 'Property name',
  avatar: img('Avatar.jpg'),
  rating: 5, // 0 hides the stars
  date: 'Review date'
}