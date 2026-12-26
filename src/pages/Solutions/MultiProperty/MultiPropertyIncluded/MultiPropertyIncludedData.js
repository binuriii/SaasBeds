export const heading = {
  title: "What's included",
  description:
    'Property management, group reporting, procurement and HRM in one system.'
}

export const switcherBlock = {
  title: 'Property Switcher & Super Admin',
  description:
    'Switch between hotels and manage your group from one dashboard.',
  currencies: ['LKR', 'USD'],
  modes: ['Property switcher', 'Super Admin', 'Group reporting'],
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
  title: 'Property Operations & Rates',
  description:
    'Manage each hotel’s calendar, direct rates and OTA pricing separately.',
  bundle: {
    name: 'Independent Property Operations',
    includes: 'Separate inventory, direct rates and OTA pricing per hotel'
  },
  prices: [
    { label: 'Direct rates', value: 'Per property', tone: 'blue' },
    { label: 'OTA sync', value: 'CM Rate live', tone: 'pink' }
  ],
  chips: ['Front desk', 'Property rates']
}

export const procurementBlock = {
  title: 'Procurement & Approvals',
  description:
    'Manage purchase requests, approvals, orders and stock alerts.',
  rows: [
    { label: 'Purchasing workflow', value: 'Request → Approve → Order' },
    { label: 'Stock control', value: 'Ledger & low-stock alerts' }
  ],
  note: 'Controlled purchasing'
}

export const hrmBlock = {
  title: 'HRM Across Departments',
  description:
    'Manage staff, shifts, attendance, leave and payroll in one place.',
  tag: 'hrm.saasbeds.com',
  items: [
    { name: 'Departments & shifts', status: 'Front office, F&B & HK' },
    { name: 'Payroll & payslips', status: 'Attendance-linked' }
  ]
}

export const summaryBlock = {
  title: 'Built for Hotel Groups',
  description:
    'Manage every property through one connected group account.',
  badge: 'Multi-Property Group',
  rows: [
    { name: 'Property switcher · Move between hotels', status: 'Included' },
    { name: 'Super Admin · Group-wide oversight', status: 'Included' },
    { name: 'Front desk & rates · Separate property operations', status: 'Included' },
    { name: 'Group reporting · LKR and USD performance', status: 'Included' },
    { name: 'Procurement · Approvals and stock control', status: 'Included' },
    { name: 'HRM · Staff, attendance and payroll', status: 'Included' }
  ],
  footer: 'Add new properties to your group anytime'
}