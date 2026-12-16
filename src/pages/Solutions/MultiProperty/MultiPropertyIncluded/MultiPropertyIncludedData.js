export const heading = {
  title: "What's included",
  description:
    'Property switcher, Super Admin level, per-property front desk and rates, group reporting, procurement with approvals and HRM across departments.'
}

/* Headings and features come from the Multi-Property Groups solution spec.
   Sample property names and figures only fill the mock UI cards. */

export const switcherBlock = {
  title: 'Property switcher & Super Admin level',
  description:
    'Switch between properties in the header without logging out, with a Super Admin view sitting above every hotel in your group.',
  currencies: ['LKR', 'USD'],
  modes: ['Property switcher', 'Super Admin level', 'Group reporting'],
  plans: [
    { short: 'ROOMS', label: 'Total rooms' },
    { short: 'OCC', label: 'Occupancy' },
    { short: 'REV', label: 'Currency' }
  ],
  rows: [
    { label: 'Colombo City Hotel', values: ['65', '84%', 'LKR & USD'] },
    { label: 'Kandy Hills Resort', values: ['42', '88%', 'LKR & USD'] },
    { label: 'Galle Beach Villas', values: ['18', '91%', 'LKR & USD'] }
  ]
}

export const frontDeskRatesBlock = {
  title: 'Per-property front desk and rates',
  description:
    'Each property keeps its own front desk calendar, seasonal direct rates in the Rate Manager and daily OTA pricing in CM Rate.',
  bundle: {
    name: 'Independent Property Operations',
    includes: 'Separate room inventory, seasonal direct rates & daily CM Rate per hotel'
  },
  prices: [
    { label: 'Direct rates', value: 'Per property', tone: 'blue' },
    { label: 'OTA sync', value: 'CM Rate live', tone: 'pink' }
  ],
  chips: ['Front desk', 'Per-property rates']
}

export const procurementBlock = {
  title: 'Procurement with approvals',
  description:
    'Run purchase requests, manager approvals, orders and receipts in one stock ledger with low-stock alerts.',
  rows: [
    { label: 'Purchasing workflow', value: 'Request → Approve → Order' },
    { label: 'Stock ledger & alerts', value: 'Audit trail & low-stock' }
  ],
  note: 'Controlled purchasing'
}

export const hrmBlock = {
  title: 'HRM across departments',
  description:
    'Keep employee profiles, shift attendance, leave approvals and month-end payroll in one connected HR workspace.',
  tag: 'hrm.saasbeds.com',
  items: [
    { name: 'Departments & shifts', status: 'Front office, F&B & HK' },
    { name: 'Payroll & payslips', status: 'Attendance-linked' }
  ]
}

export const summaryBlock = {
  title: 'Built for multi-property hotel groups',
  description:
    'All six core multi-property capabilities included under one group account.',
  badge: 'Multi-Property Group',
  rows: [
    { name: 'Property switcher · Move between hotels from the header', status: 'Included' },
    { name: 'Super Admin level · Group-wide oversight above individual hotels', status: 'Included' },
    { name: 'Per-property front desk and rates · Separate calendars & rate tables', status: 'Included' },
    { name: 'Group reporting · Combined LKR and USD performance visibility', status: 'Included' },
    { name: 'Procurement with approvals · Request, approval & stock control ledger', status: 'Included' },
    { name: 'HRM across departments · Rosters, attendance, leave & payroll', status: 'Included' }
  ],
  footer: 'Add new properties to the same login anytime'
}