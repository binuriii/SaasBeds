// Optional images: src/assets/Platform/ChannelManager/
const local = import.meta.glob(
  '../../../../assets/Platform/ChannelManager/*.{png,jpg,jpeg,webp,avif,svg}',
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

export const howItWorksContent = {
  title: 'How it works',
  // Not in your content. Edit or empty it to hide the line.
  description: 'Three steps from room mapping to the front desk.'
}

export const howItWorksPanels = [
  {
    id: 'map',
    label: 'Step 01',
    title: 'Connect your rooms',
    image: resolveImage('Step1.jpg'),
    steps: [{ number: '01', text: 'Map your rooms to each channel.' }]
  },
  {
    id: 'rates',
    label: 'Step 02',
    title: 'Price every day',
    image: resolveImage('Step2.jpg'),
    steps: [{ number: '02', text: 'Set daily prices in CM Rate.' }]
  },
  {
    id: 'bookings',
    label: 'Step 03',
    title: 'Receive bookings',
    image: resolveImage('Step3.jpg'),
    steps: [
      {
        number: '03',
        text: 'Bookings arrive in the OTA register and on the front desk calendar.'
      }
    ]
  }
]

/* Sample UI content for the mock windows. Edit freely. */

export const mappingDemo = {
  title: 'Room mapping',
  pill: '3 channels',
  columns: ['Room type', 'Channel', 'Status'],
  rows: [
    ['Deluxe Double', 'Booking.com', 'Mapped'],
    ['Deluxe Double', 'Agoda', 'Mapped'],
    ['Standard Twin', 'Expedia', 'Mapped']
  ]
}

export const rateDemo = {
  title: 'CM Rate',
  pill: 'OTA rates',
  roomType: 'Deluxe Double',
  channel: 'All channels',
  days: [
    { day: 'Mon', price: '18,500' },
    { day: 'Tue', price: '18,500' },
    { day: 'Wed', price: '19,200' },
    { day: 'Thu', price: '19,200' },
    { day: 'Fri', price: '22,000', peak: true },
    { day: 'Sat', price: '24,500', peak: true },
    { day: 'Sun', price: '20,000' }
  ]
}

export const registerDemo = {
  title: 'OTA register',
  pill: 'New',
  columns: ['Booking', 'Channel', 'Dates', 'Status'],
  rows: [
    ['#7731', 'Booking.com', '12–14', 'New'],
    ['#7730', 'Agoda', '14–16', 'New']
  ]
}

export const calendarDemo = {
  title: 'Front desk calendar',
  days: ['12', '13', '14', '15', '16'],
  rows: [
    { room: '101', start: 1, nights: 2, label: 'Booking.com', source: 'ota' },
    { room: '102', start: 2, nights: 3, label: 'Direct', source: 'direct' },
    { room: '103', start: 3, nights: 2, label: 'Agoda', source: 'ota' }
  ]
}