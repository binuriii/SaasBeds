export const pricingIntro = {
  title: 'SaaSBeds Pricing Plan',
  description: 'Flexible pricing for boutique hotels, villas and guesthouses. Choose your number of rooms to see your price.'
}

export const roomLimits = { min: 1, max: 250, start: 5 }

// Price per month in USD for each room tier, in order.
// TODO [confirm]: only the 1–5 room tier is filled in (taken from the pricing page).
// Add the other tiers from your real price list, for example:
//   { max: 10, starter: 0, genius: 0 },
// Any room count above the last tier shows "Price on request" and a Request a quote button.
export const priceTiers = [
  { max: 5, starter: 70, genius: 105 }
]

export const pricingLinks = {
  start: 'https://saasbeds.com/book-a-demo/', // Get Started opens this with ?plan= and &rooms=
  contact: 'https://saasbeds.com/contact-us/'
}

export const plans = [
  {
    id: 'starter',
    name: 'Starter',
    features: ['PMS', 'Channel Manager', 'Booking Engine', 'Payment Solution']
  },
  {
    id: 'genius',
    name: 'Genius',
    featured: true,
    badge: 'Most popular',
    features: [
      'PMS',
      'Channel Manager',
      'Booking Engine',
      'Payment Solution',
      'AI Chat Bot for Customers',
      'AI Chat Bot for Receptionists',
      'Food POS',
      'HR'
    ]
  }
]

export const customPlan = {
  name: 'Custom',
  title: 'Custom pricing',
  subtitle: 'Tailored to your requirements',
  cta: 'Contact Sales',
  includedTitle: 'Also included',
  included: [
    { title: 'Custom Integrations', text: 'Connect your existing tools and systems.' },
    { title: 'Custom Development', text: 'Tailor features and workflows to your property.' }
  ],
  note: 'Have a specific requirement? Let’s build a solution around the way you work.'
}

export const pricingFootnote = {
  text: 'Prices exclude Tax/VAT and may change with FX fluctuations. More than 250 rooms?',
  linkText: 'Contact Sales'
}