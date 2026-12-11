export const heading = {
  title: "What's included",
  description:
    'A free themed website, commission-free booking engine, guest profiles, packages and channel sync built for boutique hotels.'
}

/* Headings and features come from the Boutique Hotels solution spec.
   Sample rates, suite labels and guest stats only fill the mock UI cards. */

export const websiteBlock = {
  title: 'Free themed website & booking engine',
  description:
    'Pick and customise a website theme from the console and take 0% commission direct bookings on your live calendar.',
  currencies: ['LKR', 'USD'],
  modes: ['Free themed website', 'Booking engine', 'Reviews & FAQs'],
  plans: [
    { short: 'BB', label: 'Bed and breakfast' },
    { short: 'HB', label: 'Half board' },
    { short: 'PKG', label: 'Package rate' }
  ],
  rows: [
    { label: 'Garden Suite', values: ['22,000', '27,500', '34,000'] },
    { label: 'Heritage Villa', values: ['32,000', '38,500', '46,000'] },
    { label: 'Direct commission', values: ['0%', '0%', '0%'] }
  ]
}

export const packagesBlock = {
  title: 'Packages and offers',
  description:
    'Sell curated rooms bundled with meals, spa treatments or local experiences at separate local and foreign prices.',
  bundle: {
    name: 'Heritage & Spa Escape',
    includes: '2 nights · Breakfast · Evening dining · Spa'
  },
  prices: [
    { label: 'Local offer', value: 'LKR 48,000', tone: 'blue' },
    { label: 'Foreign offer', value: 'USD 260', tone: 'pink' }
  ],
  chips: ['Packages', 'Direct offers']
}

export const guestsBlock = {
  title: 'Guest profiles & repeat-guest report',
  description:
    'Store guest contacts and stay history in one profile so staff recognise and reward returning visitors.',
  rows: [
    { label: 'Guest profiles', value: 'Contacts & stay history' },
    { label: 'Repeat Guest report', value: 'Returning stay tracking' }
  ],
  note: 'Personalised stays'
}

export const pmsChannelsBlock = {
  title: 'PMS & channel manager',
  description:
    'Run front desk check-ins, room readiness and OTA calendars from one console.',
  tag: 'One shared calendar',
  items: [
    { name: 'Front desk PMS', status: 'Live calendar' },
    { name: 'Channel manager', status: 'Daily CM Rate' }
  ]
}

export const summaryBlock = {
  title: 'Built for boutique hospitality',
  description:
    'All five core boutique hotel capabilities included in one console.',
  badge: 'Boutique edition',
  rows: [
    { name: 'Free themed website · Customise themes, FAQs & reviews in console', status: 'Included' },
    { name: 'Booking engine · Commission-free direct bookings on your site', status: 'Included' },
    { name: 'Guest profiles & repeat-guest report · Stay history for every visitor', status: 'Included' },
    { name: 'Packages and offers · Bundled experiences with LKR & USD pricing', status: 'Included' },
    { name: 'PMS and channel manager · Front desk & OTAs on one calendar', status: 'Included' }
  ],
  footer: 'Managed from one console'
}