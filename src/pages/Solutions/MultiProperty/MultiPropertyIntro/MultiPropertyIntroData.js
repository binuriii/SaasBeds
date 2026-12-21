const local = import.meta.glob(
  '../../../../assets/Solutions/MultiProperty/*.{png,jpg,jpeg,webp,avif,svg}',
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

export const multiPropertyIntro = {
  title: 'Manage every property and oversee your entire hotel group',
  image: resolveImage('MultiPropertyIntroMain'),
  alt: 'Multi-property hotel group management dashboard on SaaSBeds',
  primaryText: 'Book a demo',
  primaryHref: 'https://saasbeds.com/book-a-demo/'
}

export const multiPropertyFeatures = [
  {
    id: '01',
    title: 'Property Switcher & Super Admin',
    description:
      'Switch between properties easily and oversee your entire group from one dashboard.',
    image: resolveImage('MultiPropertyIntro1'),
    alt: 'SaaSBeds property switcher and Super Admin dashboard'
  },
  {
    id: '02',
    title: 'Property Operations & Group Reports',
    description:
      'Manage each hotel’s daily operations, rates and bookings while tracking group performance in LKR and USD.',
    image: resolveImage('MultiPropertyIntro2'),
    alt: 'Hotel operations and group reporting in LKR and USD'
  },
  {
    id: '03',
    title: 'Central Procurement & HRM',
    description:
      'Manage purchasing, approvals, staff, attendance and payroll across your properties.',
    image: resolveImage('MultiPropertyIntro3'),
    alt: 'Centralized procurement and hotel HRM management'
  }
]