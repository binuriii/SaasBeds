const local = import.meta.glob(
  '../../../../assets/Solutions/BoutiqueHotels/*.{png,jpg,jpeg,webp,avif,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default'
  }
)

const resolveImage = (name) => {
  const stem = (value) => value.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()
  const key = Object.keys(local).find((k) => stem(k) === stem(name))
  return key ? local[key] : ''
}

export const boutiqueIntro = {
  title: 'Show your style, win direct bookings and know every guest',
  image: resolveImage('BoutiqueIntroMain'),
  alt: 'Boutique hotel courtyard and personalized guest reception on SaaSBeds',
  primaryText: 'Book a demo',
  primaryHref: 'https://saasbeds.com/book-a-demo/'
}

export const boutiqueFeatures = [
  {
    id: '01',
    title: 'Free themed website & booking engine',
    description:
      'Pick and customise a website theme from the console, showcase reviews and FAQs, and take commission-free direct bookings straight onto your calendar.',
    image: resolveImage('BoutiqueIntro1'),
    alt: 'Themed boutique hotel website and commission-free booking engine'
  },
  {
    id: '02',
    title: 'Guest profiles & repeat-guest insights',
    description:
      'Keep every guest’s contact details and full stay history in one profile, and use the Repeat Guest report so staff recognise returning visitors.',
    image: resolveImage('BoutiqueIntro2'),
    alt: 'Boutique hotel guest profiles and repeat-guest report'
  },
  {
    id: '03',
    title: 'Curated packages, PMS & channel sync',
    description:
      'Sell room-and-experience packages with local and foreign pricing while running front desk operations and OTA channels on one calendar.',
    image: resolveImage('BoutiqueIntro3'),
    alt: 'Boutique hotel packages, front desk PMS and channel manager'
  }
]