export const heading = {
  title: 'Buyer’s guide to your first hotel system',
  description:
    'Seven plain-language building blocks covering PMS, channel manager, booking engine, separate direct and OTA rates, housekeeping, night audit and onboarding.'
}

export const coreThreeBlock = {
  title: 'PMS, channel manager & booking engine',
  description:
    'The PMS runs daily operations inside your property, the channel manager sells on OTAs, and the booking engine sells direct on your own website.',
  currencies: ['LKR', 'USD'],
  modes: ['What a PMS does', 'Channel manager', 'Booking engine'],
  plans: [
    { short: 'ROLE', label: 'Primary job' },
    { short: 'SYNC', label: 'Calendar' },
    { short: 'FEE', label: 'Commission' }
  ],
  rows: [
    { label: 'Hotel PMS', values: ['Front desk & bills', 'Live grid', 'Included'] },
    { label: 'Channel manager', values: ['Booking.com & Agoda', '2-way sync', 'Flat plan'] },
    { label: 'Booking engine', values: ['Your own website', 'Instant', '0% fee'] }
  ]
}

export const separateRatesBlock = {
  title: 'Why separate direct and OTA rates matter',
  description:
    'Direct website rates stay steady by season in the Rate Manager while OTA prices adjust day by day in CM Rate to match demand.',
  bundle: {
    name: 'Two Rate Tables in One Console',
    includes: 'Seasonal direct rates in Rate Manager · daily OTA pricing in CM Rate'
  },
  prices: [
    { label: 'Rate Manager', value: 'Seasonal direct', tone: 'blue' },
    { label: 'CM Rate', value: 'Daily OTA', tone: 'pink' }
  ],
  chips: ['Direct rates', 'OTA rates']
}

export const opsExplainedBlock = {
  title: 'Housekeeping and night audit explained',
  description:
    'Keep room cleaning status visible to the front desk and close each business day step by step before the date rolls over.',
  rows: [
    { label: 'Housekeeping board', value: 'Clean, Dirty & In Progress' },
    { label: 'Guided night audit', value: 'Step-by-step daily close' }
  ],
  note: 'Easy for new staff'
}

export const setupQuestionsBlock = {
  title: 'Questions to ask & how SaaSBeds sets you up',
  description:
    'Check ease of use, local support, room-based pricing and browser access—our team configures your rooms, imports bookings and trains staff.',
  tag: 'Onboarding included',
  items: [
    { name: 'Runs in any browser', status: 'No new computers' },
    { name: 'Colombo support & training', status: '0112 000 562' }
  ]
}

export const summaryBlock = {
  title: 'Complete first-time buyer checklist',
  description:
    'All seven guide topics covered in one connected platform.',
  badge: 'First-Time Buyer Guide',
  rows: [
    { name: 'What a PMS does · Reservations, check-in/out, billing & reports', status: 'Covered' },
    { name: 'What a channel manager does · Sends rates & availability to OTAs', status: 'Covered' },
    { name: 'What a booking engine does · Takes 0% commission direct bookings', status: 'Covered' },
    { name: 'Why separate direct and OTA rates matter · Rate Manager + CM Rate', status: 'Covered' },
    { name: 'Housekeeping and night audit explained · Live board & guided close', status: 'Covered' },
    { name: 'Questions to ask any provider · Ease of use, local support & pricing', status: 'Covered' },
    { name: 'How SaaSBeds sets you up · Room setup, booking import & training', status: 'Covered' }
  ],
  footer: 'Priced by package and number of rooms'
}