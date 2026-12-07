export const heading = {
  title: 'Price every room, season and extra',

  description:
    'Seasonal rates, extras, packages and website extras, managed from the console.'
}

/* Card text comes from the feature list. The rates, prices and room
   names below only fill the mock screens. Edit freely. */

export const pricing = {
  title: 'Seasonal pricing',

  description:
    'Single, double and triple rates on bed and breakfast, half board or full board, in LKR and USD.',

  currencies: ['LKR', 'USD'],

  seasons: ['Low season', 'High season', 'Peak season'],

  plans: [
    { short: 'BB', label: 'Bed and breakfast' },
    { short: 'HB', label: 'Half board' },
    { short: 'FB', label: 'Full board' }
  ],

  rows: [
    { label: 'Single', values: ['12,500', '15,500', '18,000'] },
    { label: 'Double', values: ['18,000', '22,000', '25,500'] },
    { label: 'Triple', values: ['23,500', '28,500', '33,000'] }
  ]
}

export const packages = {
  title: 'Packages and offers',

  description:
    'Bundles with separate local and foreign pricing.',

  bundle: {
    name: 'Weekend escape',
    includes: '2 nights · Breakfast · Spa'
  },

  prices: [
    { label: 'Local', value: 'LKR 48,000', tone: 'blue' },
    { label: 'Foreign', value: 'USD 260', tone: 'pink' }
  ],

  chips: ['Bundles', 'Offers']
}

export const extras = {
  title: 'Extras and children',

  description:
    'Extra bed and child prices, optionally per meal plan.',

  rows: [
    { label: 'Extra bed', value: 'LKR 4,500' },
    { label: 'Child', value: 'LKR 3,000' }
  ],

  note: 'Per meal plan'
}

export const websiteExtras = {
  title: 'Website extras',

  description:
    'Priced extras by room, such as transfers or spa treatments.',

  room: 'Deluxe room',

  items: [
    { name: 'Airport transfer', price: 'LKR 6,000' },
    { name: 'Spa treatment', price: 'LKR 9,500' }
  ]
}

export const builtIn = {
  title: 'Built into your website',

  description:
    'Included in the free hotel website and managed from the console.',

  badge: 'Free hotel website',

  rows: [
    { name: 'Seasonal pricing', status: 'On your website' },
    { name: 'Extras and children', status: 'On your website' },
    { name: 'Packages and offers', status: 'On your website' },
    { name: 'Website extras', status: 'On your website' }
  ],

  footer: 'Managed from the console'
}