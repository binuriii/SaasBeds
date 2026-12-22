/* Optional real screenshots: add AppScreen1, AppScreen2, AppScreen3
   (png, jpg, webp or avif) to src/assets/AppDownload/ and they replace the drawn screens. */
const local = import.meta.glob(
  '../../../../assets/AppDownload/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

const resolveImage = name => {
  const stem = value => value.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()
  const key = Object.keys(local).find(k => stem(k) === name.toLowerCase())
  return key ? local[key] : ''
}

export const showcaseHeading = {
  title: 'Download the SaaSBeds app',
  description:
    'Run the day from your phone: arrivals, room status, bookings and reports, wherever you are.'
}

/* Add the store links here once they are confirmed.
   A badge without a link is shown as a plain, non-clickable label. */
export const stores = [
  { id: 'ios', small: 'Download on the', name: 'App Store', href: '' },
  { id: 'android', small: 'Get it on', name: 'Google Play', href: '' }
]

export const screens = [
  {
    id: 'arrivals',
    title: 'Arrivals and departures',
    caption: 'See who is arriving and leaving today.',
    dot: 'var(--color-blue-light)',
    image: resolveImage('AppScreen1'),
    alt: 'SaaSBeds app showing arrivals and departures'
  },
  {
    id: 'rooms',
    title: 'Room status',
    caption: 'Check every room as housekeeping updates it.',
    dot: 'var(--color-lime)',
    image: resolveImage('AppScreen2'),
    alt: 'SaaSBeds app showing room status'
  },
  {
    id: 'reports',
    title: 'Reports',
    caption: 'View revenue, occupancy, ADR and RevPAR in LKR and USD.',
    dot: 'var(--color-pink)',
    image: resolveImage('AppScreen3'),
    alt: 'SaaSBeds app showing reports'
  }
]

/* ---------- sample data for the animated phone screens ---------- */

export const todayLabel = 'Tue, 22 Dec'

export const frontDesk = {
  arrivals: [
    { name: 'Nimal Perera', room: '204', time: '14:00', source: 'Website' },
    { name: 'Sarah Johnson', room: '105', time: '15:30', source: 'OTA' },
    { name: 'Kumar Selvam', room: '301', time: '16:00', source: 'Front desk' },
    { name: 'Hiroshi Tanaka', room: '112', time: '18:15', source: 'Tour operator' }
  ],
  departures: [
    { name: 'Anna M\u00fcller', room: '210', time: '10:30', source: 'Website' },
    { name: 'Rajesh Nair', room: '108', time: '11:00', source: 'OTA' },
    { name: 'Emily Clarke', room: '305', time: '12:00', source: 'Front desk' },
    { name: 'Dilani Silva', room: '203', time: '12:30', source: 'Website' }
  ]
}

export const roomSeed = [
  { number: '101', status: 'clean' },
  { number: '102', status: 'dirty' },
  { number: '103', status: 'inspected' },
  { number: '104', status: 'dirty' },
  { number: '105', status: 'clean' },
  { number: '106', status: 'dirty' },
  { number: '107', status: 'clean' },
  { number: '108', status: 'inspected' },
  { number: '109', status: 'dirty' },
  { number: '110', status: 'clean' },
  { number: '111', status: 'clean' },
  { number: '112', status: 'dirty' }
]

export const roomLabels = { clean: 'Clean', dirty: 'Dirty', inspected: 'Inspected' }

export const roomSteps = [
  { room: '104', to: 'clean' },
  { room: '102', to: 'clean' },
  { room: '106', to: 'clean' },
  { room: '104', to: 'inspected' },
  { room: '109', to: 'clean' },
  { room: '112', to: 'clean' }
]

/* Occupancy x ADR = RevPAR in both currencies (78% x 18,200 = 14,196). */
export const reportData = {
  LKR: { revenue: '1,284,500', adr: '18,200', revpar: '14,196' },
  USD: { revenue: '4,282', adr: '61', revpar: '47' },
  occupancy: '78%',
  period: 'Last 7 days',
  days: [
    { d: 'M', h: 52 },
    { d: 'T', h: 64 },
    { d: 'W', h: 58 },
    { d: 'T', h: 76 },
    { d: 'F', h: 70 },
    { d: 'S', h: 92 },
    { d: 'S', h: 84 }
  ]
}
