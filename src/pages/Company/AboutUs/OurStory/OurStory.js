// Adjust this path to wherever your Our Story image lives.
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

// TODO: replace with the real founding year.
const foundedYear = '1994'

export const ourStory = {
  title: 'Big-chain tools for independent properties',
  story: `Since ${foundedYear}, we have built SaaSBeds in Colombo for independent hotels, villas and guest houses.`
}

export const mission = {
  parts: [
    { text: 'Give independent properties', dim: false },
    { text: 'the tools large chains have,', dim: true },
    { text: 'at a price that fits.', dim: false }
  ],
  pill: 'Our mission'
}

export const storyImage = {
  image: resolveImage('OurStory'),
  alt: 'The SaaSBeds team working with a hotel in Sri Lanka',
  pill: 'Built in Colombo'
}

export const founded = {
  year: foundedYear,
  label: 'Founded in Colombo',
  description:
    'Started to give independent properties the same tools as the big chains.',
  rows: [
    { label: 'Run the property', value: 'PMS & restaurant POS' },
    { label: 'Sell your rooms', value: 'Channel manager & booking engine' },
    { label: 'Serve guests', value: 'AI agents & tour operator panel' }
  ]
}

export const numbers = {
  title: 'SaaSBeds in numbers',
  items: [
    { value: '8', label: 'Modules in one console' },
    { value: '2', label: 'AI agents for staff and guests' },
    { value: '0%', label: 'OTA commission on direct bookings' },
    { value: '30 min', label: 'Free demo with your own rooms' }
  ]
}