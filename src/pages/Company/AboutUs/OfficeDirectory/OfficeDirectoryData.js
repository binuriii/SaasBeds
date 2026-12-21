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

export const contactHeading = {
  title: 'Contact Our Offices',
  description:
    'Reach our team at the office closest to you, or call one of our local support lines.'
}

export const offices = [
  {
    id: 'usa',
    name: 'Sepova LLC',
    flag: resolveImage('united-states-1'),
    alt: 'United States flag',
    address: ['Bethlehem, PA', '18020', 'USA'],
    lines: [
      {
        label: 'Toll-Free Number',
        value: '8446 SEPOVA (737682)',
        tel: '+18446737682'
      },
      {
        value: '8446 737 682',
        tel: '+18446737682'
      },
      {
        label: 'International Line',
        value: '+1 (484) 456-4446',
        tel: '+14844564446'
      }
    ],
    email: 'support@sepova.com'
  },
  {
    id: 'sri-lanka',
    name: 'Sepova PVT Ltd',
    flag: resolveImage('sri-lanka'),
    alt: 'Sri Lanka flag',
    address: ['207/09 Dharmapala Mawatha', 'Colombo 7', 'Sri Lanka'],
    lines: [
      {
        label: 'Local Line',
        value: '0112 000 551',
        tel: '+94112000551'
      }
    ],
    email: 'info@sepova.com'
  }
]