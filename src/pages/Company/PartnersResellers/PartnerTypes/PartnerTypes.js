// Adjust this path to wherever your partner images live.
const local = import.meta.glob(
  '../../../../assets/Company/Partners/*.{png,jpg,jpeg,webp,avif,svg}',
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

export const partnerTypes = {
  title: 'Find the Right Partnership for Your Business',
  description:
    "Whether you sell hospitality software, advise hotels or provide connected technology, there's a place for you in the SaaSBeds partner ecosystem."
}

// TODO: point each href at the real page for that partner type.
// Optional per item: badge: 'New'
export const partners = [
  {
    id: 'resellers',
    title: 'Resellers',
    summary: 'Grow your software sales portfolio with SaaSBeds.',
    description:
      'Introduce SaaSBeds to hospitality businesses and grow your software sales portfolio.',
    cta: 'Become a reseller',
    href: '/partners/resellers',
    image: resolveImage('Resellers'),
    alt: 'Reseller presenting hotel management software to a client',
    icon: ['M3 9l1-5h16l1 5', 'M4 9v11h16V9', 'M9 20v-6h6v6']
  },
  {
    id: 'consultants',
    title: 'Hotel Consultants & Agencies',
    summary: 'Help your clients run better with connected tools.',
    description:
      'Help your hospitality clients improve operations with connected hotel management solutions.',
    cta: 'Partner with us',
    href: '/partners/consultants',
    image: resolveImage('Consultants'),
    alt: 'Hotel consultants reviewing operations with a client',
    icon: [
      'M3 7h18v13H3z',
      'M8 7V4h8v3',
      'M3 13h18'
    ]
  },
  {
    id: 'technology',
    title: 'Technology Partners',
    summary: 'Connect OTAs, payments and PBX systems to SaaSBeds.',
    description:
      'Connect your technology with SaaSBeds, including OTAs, payment systems and PBX solutions.',
    cta: 'Explore integrations',
    href: '/partners/technology',
    image: resolveImage('Technology'),
    alt: 'Connected technology integrations for hotels',
    icon: [
      'M9 2v4M15 2v4',
      'M7 6h10v5a5 5 0 0 1-10 0z',
      'M12 16v6'
    ]
  },
  {
    id: 'tour-operators',
    title: 'Tour Operators',
    summary: 'Streamline accommodation booking with hotels.',
    description:
      'Connect with hospitality businesses and streamline accommodation booking operations.',
    cta: 'Become a partner',
    href: '/partners/tour-operators',
    image: resolveImage('TourOperators'),
    alt: 'Tour operator planning travel itineraries',
    icon: [
      'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
      'M3 12h18',
      'M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18'
    ]
  }
]