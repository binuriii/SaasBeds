export const heading = {
  title: 'Everything your restaurant runs on',

  description:
    'Orders, room charges, stock, rewards, branches and online sales in one connected POS.'
}

/* Card text comes from the feature list. The demo data below
   only fills the small mock screens and charts. Edit freely. */

export const orders = {
  title: 'Orders and service',

  description:
    'POS order entry and billing, waiter orders, kitchen tickets, floors, zones and tables, table merging and kitchen display screens.',

  floors: ['Ground floor', 'Terrace', 'Bar'],

  statuses: [
    { label: 'Free', tone: 'green' },
    { label: 'Ordered', tone: 'blue' },
    { label: 'Bill due', tone: 'pink' },
    { label: 'Merged', tone: 'lime' }
  ],

  tables: [
    { number: 'T1', status: 'green' },
    { number: 'T2', status: 'blue' },
    { number: 'T3', status: 'pink' },
    { number: 'T4', status: 'green' },
    { number: 'T5', status: 'lime' },
    { number: 'T6', status: 'blue' },
    { number: 'T7', status: 'lime' },
    { number: 'T8', status: 'green' }
  ],

  ticket: {
    title: 'Kitchen ticket #1042',
    meta: 'Table 6',
    stages: ['Sent', 'Preparing', 'Ready'],
    activeStage: 1
  }
}

export const pms = {
  title: 'PMS connection',

  description:
    'Find the in-house guest and room, post as a room charge or settle in the POS, check posting status and retry failed posts.',

  guest: { initials: 'MP', name: 'Mr. Perera', room: 'Room 204' },

  posts: [
    { name: 'Order #1042', amount: '6,450', status: 'Posted', tone: 'green' },
    { name: 'Order #1043', amount: '3,200', status: 'Failed', tone: 'pink', retry: true },
    { name: 'Order #1044', amount: '1,850', status: 'Pending', tone: 'lime' }
  ]
}

/* Ring gauges: level is a percentage of the par level */
export const stock = {
  title: 'Stock and purchasing',

  description:
    'Products, categories and menus; ingredients and inventory movements; suppliers and purchasing; stock requests, transfers and production batches.',

  items: [
    { name: 'Rice', amount: '36 kg', level: 72 },
    { name: 'Chicken', amount: '9 kg', level: 38 },
    { name: 'Cooking oil', amount: '4 L', level: 16, low: true }
  ],

  note: 'Purchase order #318 · Due Friday'
}

/* Area chart: points balance at the end of each month */
export const customers = {
  title: 'Customers and rewards',

  description:
    'Customer records, discounts and vouchers, loyalty programmes and gift cards.',

  card: {
    name: 'Mr. Perera',
    tier: 'Gold member',
    points: 1240,
    goal: 1500,
    goalLabel: 'to Platinum',
    chartLabel: 'Points, last 6 months',
    history: [520, 640, 780, 860, 1010, 1240]
  },

  perks: [
    { label: 'Voucher', value: '10% off' },
    { label: 'Gift card', value: 'LKR 5,000' }
  ]
}

/* Column chart: sales per day, as a percentage of the busiest day */
export const business = {
  title: 'Business management',

  description:
    'Branches, registers and POS sessions, cash movements, staff roles, and sales and inventory reports.',

  chartLabel: 'Sales this week',

  week: [
    { label: 'Mon', value: 48 },
    { label: 'Tue', value: 56 },
    { label: 'Wed', value: 52 },
    { label: 'Thu', value: 70 },
    { label: 'Fri', value: 88 },
    { label: 'Sat', value: 100, highlight: true },
    { label: 'Sun', value: 76 }
  ],

  branches: [
    { name: 'Colombo', sales: 'LKR 412,000' },
    { name: 'Kandy', sales: 'LKR 305,500' },
    { name: 'Galle', sales: 'LKR 228,000' }
  ],

  session: { register: 'Register 1', status: 'Open', cash: 'LKR 42,500' }
}

export const online = {
  title: 'Online business',

  description:
    'Online menus, website orders and listing on the SappyEats food marketplace.',

  url: 'yourrestaurant.com/order',

  menu: [
    { name: 'Seafood rice', price: 'LKR 2,800' },
    { name: 'Club sandwich', price: 'LKR 1,850' },
    { name: 'Fruit juice', price: 'LKR 900' }
  ],

  cart: { label: '2 items', total: 'LKR 4,650' },

  order: { id: 'Web order #W218', channel: 'Website', status: 'New' },

  marketplace: { name: 'SappyEats', status: 'Listed' }
}