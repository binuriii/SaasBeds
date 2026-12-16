const local = import.meta.glob(
  '../../../../assets/Company/Partners/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

// { 'Benefit1.jpg': '/assets/Benefit1-abc123.jpg', ... }
const byName = Object.fromEntries(
  Object.entries(local).map(([path, url]) => [path.split('/').pop(), url])
)

const isRemote = (v) => /^(https?:)?\/\//i.test(v) || /^(data|blob):/i.test(v)

const resolveImage = (value) => {
  if (!value) return ''
  if (isRemote(value)) return value
  if (value.startsWith('/')) return `${import.meta.env.BASE_URL}${value.slice(1)}`

  const name = value.split('/').pop()
  const url = byName[name]
  if (!url && import.meta.env.DEV) {
    console.warn(`[PartnerBenefits] Image not found: "${name}". Found:`, Object.keys(byName))
  }
  return url || ''
}

export const partnerBenefits = {
  title: 'Better Together. Built for Growth.',

  // Optional: shows a right-aligned note under the accordion when set.
  note: 'Grow your business with SaaSBeds through a partnership designed for shared success. Unlock new revenue opportunities, strengthen your expertise with dedicated training and resources',

  image: resolveImage('BenefitMain.jpg'),

  alt: 'SaaSBeds partners collaborating'
}

// TODO: confirm commission arrangements, training and co-marketing
// availability with the company before publishing.
export const benefits = [
  {
    id: '01',
    title: 'Earn Commissions',
    description:
      'Unlock potential revenue opportunities through successful referrals and sales.',
    image: resolveImage('Benefit1.jpg'),
    alt: 'Partner earning commissions from referrals'
  },
  {
    id: '02',
    title: 'Training & Enablement',
    description:
      'Develop your product knowledge with training and onboarding resources.',
    image: resolveImage('Benefit2.jpg'),
    alt: 'Partner training and onboarding session'
  },
  {
    id: '03',
    title: 'Co-Marketing',
    description:
      'Grow your reach through collaborative marketing opportunities.',
    image: resolveImage('Benefit3.jpg'),
    alt: 'Co-marketing collaboration between partners'
  }
]