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
  title: 'Run every hotel day to day and oversee the whole group in LKR and USD',
  image: resolveImage('MultiPropertyIntroMain'),
  alt: 'Multi-property hotel group management dashboard on SaaSBeds',
  primaryText: 'Book a demo',
  primaryHref: 'https://saasbeds.com/book-a-demo/'
}

export const multiPropertyFeatures = [
  {
    id: '01',
    title: 'Header property switcher & Super Admin level',
    description:
      'Move between properties in your group without logging out using the header switcher, while a Super Admin view sits above them for group-wide oversight.',
    image: resolveImage('MultiPropertyIntro1'),
    alt: 'SaaSBeds header property switcher and Super Admin access'
  },
  {
    id: '02',
    title: 'Per-property front desk, rates & group reporting',
    description:
      'Each hotel runs its own front desk calendar, direct rates and daily OTA pricing while group performance is tracked in LKR and USD.',
    image: resolveImage('MultiPropertyIntro2'),
    alt: 'Per-property front desk calendar and group reporting in LKR and USD'
  },
  {
    id: '03',
    title: 'Procurement with approvals & HRM across departments',
    description:
      'Standardise request-to-approval purchasing in one ledger and manage staff rosters, attendance, leave and payroll across departments.',
    image: resolveImage('MultiPropertyIntro3'),
    alt: 'Centralized procurement approvals and hotel HRM across departments'
  }
]