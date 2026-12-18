const local = import.meta.glob(
  '../../../../assets/Company/Partners/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

// { 'Consultants.jpg': '/assets/Consultants-abc123.jpg', ... }
const byName = Object.fromEntries(
  Object.entries(local).map(([path, url]) => [path.split('/').pop(), url])
)

const resolveImage = (name) => {
  const url = byName[name]
  if (!url && import.meta.env.DEV) {
    console.warn(`[PartnerForm] Image not found: "${name}". Found:`, Object.keys(byName))
  }
  return url || ''
}

export const partnerFormIntro = {
  title: "Let's Grow Together",
  description: 'Tell us about your business and how you would like to partner with SaaSBeds.'
}

export const partnerFormImage = {
  // Available files: Consultants.jpg, Resellers.jpg, Technology.jpg, TourOperators.jpg,
  // Benefit1.jpg, Benefit2.jpg, BenefitMain.jpg (names are case-sensitive)
  src: resolveImage('Form.jpg'),
  alt: 'Hotel team working together',
  badge: 'Become a SaaSBeds Partner'
}

export const partnerFormPrivacyHref = '/privacy-policy'

// Edit these options to match your real partnership types.
export const partnershipTypes = [
  'Referral partner',
  'Reseller',
  'Technology partner',
  'Agency or consultant'
]