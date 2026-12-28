const local = import.meta.glob('../../../../assets/ProductUpdates/*.{png,jpg,jpeg,webp,avif,svg}', { eager: true, query: '?url', import: 'default' })
const image = name => local[Object.keys(local).find(k => k.split('/').pop().split('.')[0] === name)] || ''

// Order does not matter: the page sorts newest first.
export const updates = [
  { date: '2026-12-01', tag: 'New', module: 'PMS', sample: true,
    title: 'Room holds from the calendar',
    summary: 'Hold a room straight from the front desk tape chart without confirming a booking.',
    image: image('Update1'), href: '#' },
  { date: '2026-11-01', tag: 'Improved', module: 'Restaurant POS', sample: true,
    title: 'Faster order entry',
    summary: 'Restaurant staff can add items to an order in fewer steps.',
    image: image('Update2'), href: '#' },
  { date: '2026-10-01', tag: 'Fixed', module: 'HRM', sample: true,
    title: 'Leave balance display',
    summary: 'Leave balances now refresh as soon as a request is approved.',
    image: image('Update3'), href: '#' }
]
