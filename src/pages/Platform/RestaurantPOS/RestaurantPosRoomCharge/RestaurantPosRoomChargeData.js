// Optional images: src/assets/Platform/RestaurantPos/
const local = import.meta.glob(
  '../../../../assets/Platform/RestaurantPos/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

const isRemote = (v) =>
  /^(https?:)?\/\//i.test(v) || /^(data|blob):/i.test(v)

const stem = (path) =>
  path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()

const resolveImage = (value) => {
  if (!value) return ''
  if (isRemote(value)) return value
  if (value.startsWith('/')) {
    return `${import.meta.env.BASE_URL}${value.slice(1)}`
  }
  const key = Object.keys(local).find((k) => stem(k) === stem(value))
  return key ? local[key] : ''
}

export const roomChargeContent = {
  title: 'How a room charge works',
  description: 'Six steps from the table to the guest folio.'
}

export const roomChargePanels = [
  {
    id: 'order',
    label: 'Steps 01 – 02',
    title: 'Start the order',
    image: resolveImage('Step1.jpg'),
    icon: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8M22 21v-2a4 4 0 0 0-3-4',
    steps: [
      { number: '01', text: 'Select the guest and room.' },
      { number: '02', text: 'Take the order.' }
    ]
  },
  {
    id: 'kitchen',
    label: 'Steps 03 – 04',
    title: 'Send it and settle',
    image: resolveImage('Step2.jpg'),
    icon: 'M3 5h18v14H3zM3 10h18M6 15h4',
    steps: [
      { number: '03', text: 'Send it to the kitchen.' },
      { number: '04', text: 'Pay or charge to the room.' }
    ]
  },
  {
    id: 'folio',
    label: 'Steps 05 – 06',
    title: 'Post and check',
    image: resolveImage('Step3.jpeg'),
    icon: 'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3',
    steps: [
      { number: '05', text: 'Post to the folio.' },
      { number: '06', text: 'Check the posting in the PMS under POS Orders.' }
    ]
  }
]

/* Sample UI content for the mock windows. Edit freely. */

export const orderDemo = {
  title: 'New order',
  pill: 'Restaurant POS',
  guest: 'Mr. Perera',
  room: '204',
  items: [
    { name: 'Club sandwich', qty: 1, price: '1,850' },
    { name: 'Fruit juice', qty: 2, price: '1,800' },
    { name: 'Seafood rice', qty: 1, price: '2,800' }
  ],
  total: '6,450'
}

export const kitchenDemo = {
  title: 'Kitchen ticket #1042',
  pill: 'Sent',
  meta: 'Room 204 · Table 6',
  items: ['1 × Club sandwich', '2 × Fruit juice', '1 × Seafood rice'],
  stages: ['Sent', 'Preparing', 'Ready'],
  activeStage: 1
}

export const paymentDemo = {
  title: 'Payment',
  amount: 'LKR 6,450',
  options: ['Cash', 'Card', 'Charge to room'],
  selected: 2
}

export const folioDemo = {
  title: 'Guest folio · Room 204',
  pill: 'PMS',
  lines: [{ name: 'Restaurant · Order #1042', amount: '6,450', status: 'Posted' }]
}

export const pmsDemo = {
  path: 'PMS › POS Orders',
  columns: ['Order', 'Room', 'Amount', 'Status'],
  rows: [
    ['#1042', '204', '6,450', 'Posted'],
    ['#1041', '112', '3,200', 'Posted']
  ]
}