export const heading = {
  title: 'Built for front-desk speed and control',

  description:
    'Ask questions in plain language, prepare verified reservation drafts, and check live property operations from any screen in the console.'
}

export const receptionistMode = {
  title: 'Receptionist mode.',

  description:
    'Plain-language availability and rate questions answered from live inventory.',

  filters: [
    'Live inventory',
    'Deluxe',
    'Suite',
    'Half Board'
  ],

  statuses: [
    { label: 'Available', tone: 'green' },
    { label: 'Draft Hold', tone: 'pink' },
    { label: 'Rate Checked', tone: 'blue' },
    { label: 'VIP Hold', tone: 'lime' }
  ],

  rooms: [
    { number: '101', status: 'blue' },
    { number: '102', status: 'green' },
    { number: '103', status: 'pink' },
    { number: '104', status: 'blue' },
    { number: '105', status: 'pink' },
    { number: '106', status: 'blue' },
    { number: '201', status: 'green' },
    { number: '202', status: 'pink' },
    { number: '203', status: 'lime' },
    { number: '204', status: 'blue' },
    { number: '205', status: 'pink' },
    { number: '206', status: 'green' }
  ]
}

export const reservationDrafts = {
  title: 'Reservation drafts.',

  description:
    'Subtotal, charges and total prepared for staff to confirm; availability and price are re-checked at confirmation.',

  breakdown: [
    {
      label: 'Room subtotal',
      initials: 'ST',
      detail: '2 nights · Deluxe Double (HB)',
      value: '$210',
      percent: 82,
      tone: 'blue'
    },
    {
      label: 'Taxes & service charges',
      initials: 'TX',
      detail: '10% service + local levy',
      value: '$34',
      percent: 45,
      tone: 'pink'
    },
    {
      label: 'Confirmed total',
      initials: 'OK',
      detail: 'Availability & price re-checked',
      value: '$244',
      percent: 100,
      tone: 'green'
    }
  ]
}

export const businessOps = {
  title: 'Business & Ops mode.',

  description:
    'Management questions about performance and operations.',

  queries: [
    {
      topic: 'Occupancy & ADR',
      question: 'Live room yield & average rate',
      badge: 'Live KPI',
      tone: 'lime'
    },
    {
      topic: 'Arrivals & departures',
      question: 'Today’s check-ins & pending balances',
      badge: 'Front Desk',
      tone: 'pink'
    },
    {
      topic: 'Channel & revenue mix',
      question: 'Direct vs OTA & tour operator share',
      badge: 'Ops View',
      tone: 'green'
    }
  ]
}

export const controlledAccess = {
  title: 'Controlled access.',

  description:
    'Works only through approved PMS tools; answers are marked as verified PMS data.',

  code: 'PMS',

  badge: 'Verified PMS data',

  status: 'Approved tools',

  steps: [
    'Approved PMS tool called',
    'Verified PMS data marked',
    'Staff confirmation required'
  ]
}

export const onEveryPage = {
  title: 'On every page.',

  description:
    'Open it wherever you are in the console.',

  metrics: [
    { label: 'Console modules', value: 12 },
    { label: 'Clicks to open', value: 1 }
  ],

  screens: [
    { label: 'Chart', primary: 88, secondary: 42 },
    { label: 'Res', primary: 94, secondary: 55 },
    { label: 'Rates', primary: 74, secondary: 36 },
    { label: 'Guests', primary: 68, secondary: 30 },
    { label: 'POS', primary: 62, secondary: 28 },
    { label: 'Ops', primary: 84, secondary: 48 },
    { label: 'Reports', primary: 79, secondary: 38 }
  ]
}