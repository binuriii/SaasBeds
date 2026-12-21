export const heading = {
  title: "What's included",
  description:
    'Manage your portfolio with property switching, OTA sync, bookings, housekeeping and reports.',
}

export const portfolioBlock = {
  title: 'Property Switcher & Super Admin',
  description:
    'Switch between owner properties and oversee your entire portfolio.',
  currencies: ['LKR', 'USD'],
  modes: ['Property switcher', 'Super Admin view', 'Property reports'],
  plans: [
    { short: 'UNITS', label: 'Units' },
    { short: 'OCC', label: 'Occupancy' },
    { short: 'CURR', label: 'Currencies' },
  ],
  rows: [
    { label: 'Colombo Coastal Villas', values: ['12', '86%', 'LKR & USD'] },
    { label: 'Ella Hilltop Cabins', values: ['08', '89%', 'LKR & USD'] },
    { label: 'Galle Fort Heritage Homes', values: ['10', '84%', 'LKR & USD'] },
  ],
}

export const distributionBlock = {
  title: 'Channel Manager & Booking Engine',
  description:
    'Sync OTA listings and accept direct bookings across your portfolio.',
  bundle: {
    name: 'Portfolio Distribution & Direct Bookings',
    includes: 'OTA sync · Direct booking engine · 0% direct fee',
  },
  prices: [
    { label: 'OTA listings', value: 'All synced', tone: 'blue' },
    { label: 'New properties', value: 'Add anytime', tone: 'pink' },
  ],
  chips: ['Channel manager', 'Booking engine'],
}

export const housekeepingBlock = {
  title: 'Housekeeping',
  description:
    'Assign cleaners and manage turnovers across all properties.',
  rows: [
    { label: 'Housekeeping board', value: 'Clean, Dirty & In Progress' },
    { label: 'Cleaner management', value: 'Assigned across units' },
  ],
  note: 'Multi-property cleaning',
}

export const reportsHrmBlock = {
  title: 'Reports & Staff Payroll',
  description:
    'Track property revenue in LKR and USD and manage staff payroll.',
  tag: 'Property reports',
  items: [
    { name: 'Property reports', status: 'Filter & export' },
    { name: 'SaaSBeds HRM', status: 'Rosters & payroll' },
  ],
}

export const summaryBlock = {
  title: 'Built for Rental Managers',
  description: 'Manage your entire portfolio from one account.',
  badge: 'Rental Portfolio',
  rows: [
    {
      name: 'Property switcher · Manage multiple owners’ properties',
      status: 'Included',
    },
    {
      name: 'Super Admin · Oversee your entire portfolio',
      status: 'Included',
    },
    {
      name: 'Channel manager · Sync listings across OTAs',
      status: 'Included',
    },
    {
      name: 'Booking engine · Accept direct bookings',
      status: 'Included',
    },
    {
      name: 'Housekeeping · Manage cleaners and turnovers',
      status: 'Included',
    },
    {
      name: 'Reports · Track revenue, occupancy and payments',
      status: 'Included',
    },
  ],
  footer: 'Priced by rooms per property',
}