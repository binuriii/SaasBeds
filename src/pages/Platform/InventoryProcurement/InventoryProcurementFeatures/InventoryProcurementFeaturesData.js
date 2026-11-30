export const featuresHeading = {
  title: 'Everything inventory and procurement needs',
  description:
    'From the first request to the last stock count, every step is tracked in one place.'
}

export const workflow = {
  title: 'Seamless Procurement',
  text: 'A full purchasing workflow with an audit trail.',
  pill: 'Audit trail',
  steps: [
    { label: 'Request', who: 'Kitchen', time: '09:12', status: 'Done' },
    { label: 'Approve', who: 'F&B Manager', time: '09:40', status: 'Done' },
    { label: 'Order', who: 'Purchasing', time: '10:05', status: 'Done' },
    { label: 'Receive', who: 'Store', time: 'Pending', status: 'Open' }
  ]
}

export const products = {
  title: 'Products and services',
  text: 'Organise items by brand and category.',
  pill: 'Catalogue',
  brands: ['Nestlé', 'Lipton', 'Dilmah', 'Local'],
  categories: ['Food', 'Beverage', 'Housekeeping', 'Maintenance'],
  items: [
    { name: 'Tea bags', brand: 'Dilmah', category: 'Beverage' },
    { name: 'Rice 25kg', brand: 'Local', category: 'Food' },
    { name: 'Bath towels', brand: 'Local', category: 'Housekeeping' }
  ]
}

export const suppliers = {
  title: 'Suppliers',
  text: 'Keep supplier details and order history together.',
  pill: 'Order history',
  items: [
    { name: 'Fresh Foods Ltd', orders: 24, history: [40, 65, 50, 80, 70] },
    { name: 'Island Linen Co', orders: 11, history: [30, 20, 55, 40, 60] },
    { name: 'Clean Supplies', orders: 17, history: [60, 45, 70, 50, 85] }
  ]
}

export const transfers = {
  title: 'Transfers and adjustments',
  text: 'Move stock between stores and correct counts.',
  pill: 'Stock movement',
  from: 'Main store',
  to: 'Kitchen store',
  moved: { item: 'Rice 25kg', qty: 10 },
  adjustment: { item: 'Bath towels', system: 42, counted: 40 }
}

export const alerts = {
  title: 'Low-stock alerts',
  text: 'Get warned before essentials run out.',
  pill: 'Alerts on',
  items: [
    { name: 'Tea bags', level: 72, min: 30 },
    { name: 'Bath towels', level: 34, min: 30 },
    { name: 'Rice 25kg', level: 14, min: 30 }
  ]
}