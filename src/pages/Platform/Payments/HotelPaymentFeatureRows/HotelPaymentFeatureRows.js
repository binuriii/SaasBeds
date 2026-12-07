// Put images in assets/HotelPaymentGateway/ (path is relative to THIS file).
// Names (any extension, any case): HpgFeatureHero, HpgFeatureOnline
const local = import.meta.glob(
  '../../../../assets/Platform/Payments/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

const isRemote = v => /^(https?:)?\/\//i.test(v) || /^(data|blob):/i.test(v)
const stem = v => v.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()

const resolveImage = name => {
  if (!name) return ''
  if (isRemote(name)) return name
  if (name.startsWith('/')) return `${import.meta.env.BASE_URL}${name.slice(1)}`

  const key = Object.keys(local).find(k => stem(k) === stem(name))

  if (!key && import.meta.env.DEV) {
    console.warn(`[HotelPaymentFeatureRows] Image not found: "${name}". Files found:`, Object.keys(local))
  }

  return key ? local[key] : ''
}

const demo = 'https://saasbeds.com/book-a-demo/'

export const hpgFeatureRowsIntro = {
  title: "Know what's paid, what's owed and what's refunded",
  description:
    'Payments, balances, refunds and reports, tracked against every booking in LKR and USD.'
}

/* Names, references and amounts below only fill the mock screens. Edit freely. */

// 01 — Payments per booking (hero)
export const hpgHero = {
  title: 'Payments per booking',
  description: 'Record payments in either currency.',
  image: resolveImage('HpgFeatureHero'),
  alt: 'Recording a guest payment at the hotel front desk',
  cta: 'Book a demo',
  href: demo,
  badge: 'LKR · USD',
  meta: 'Either currency',
  receipt: {
    ref: 'Booking #1042',
    status: 'Paid',
    amounts: ['LKR 31,500', 'USD 105']
  }
}

// 02 — Outstanding balances
// paid = how much of the amount has been paid (0 to 100)
export const hpgBalances = {
  title: 'Outstanding balances',
  description: 'See who owes what, including tour operators.',
  rows: [
    { who: 'Guest', ref: 'Booking #1042', owed: 'LKR 12,500', paid: 60 },
    { who: 'Tour operator', ref: '3 bookings', owed: 'LKR 84,000', paid: 35 }
  ],
  value: '2',
  suffix: 'payer types'
}

// 03 — Refunds
export const hpgRefunds = {
  title: 'Refunds',
  description: 'Record and report refunds.',
  from: 'Hotel',
  to: 'Guest',
  amount: 'LKR 5,000',
  pending: 'Pending',
  done: 'Refunded',
  note: 'Every refund stays tied to its booking and shows in the Refund report.'
}

// 04 — Bank details and taxes
export const hpgSetup = {
  title: 'Bank details and taxes',
  description: 'Set up in Administration.',
  items: [
    { label: 'Bank details', value: 'Bank and account added' },
    { label: 'Taxes', value: 'Tax rates set' }
  ],
  whereLabel: 'Set up in',
  where: 'Administration'
}

// 05 — Reports
// level = how full the bar is (0 to 100)
export const hpgReports = {
  title: 'Reports',
  description: 'Payment Collection, Outstanding Payment and Refund reports.',
  rows: [
    { name: 'Payment Collection', level: 92 },
    { name: 'Outstanding Payment', level: 58 },
    { name: 'Refund', level: 26 }
  ],
  value: '3',
  suffix: 'reports'
}

// 06 — Online payments (full-width card)
// TODO: confirm the payment gateway used by the booking engine, then name it in the steps.
export const hpgOnline = {
  title: 'Online payments',
  description: 'Take payments online through the booking engine.',
  steps: [
    { label: 'Guest books', sub: 'Booking engine' },
    { label: 'Pays online', sub: 'Payment gateway' },
    { label: 'Payment recorded', sub: 'On the booking' }
  ],
  image: resolveImage('HpgFeatureOnline'),
  alt: 'Guest paying for a booking online',
  cta: 'Book a demo',
  href: demo
}