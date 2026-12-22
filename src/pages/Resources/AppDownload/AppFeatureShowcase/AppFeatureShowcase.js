/* Optional screenshot: add AppScreen1 to src/assets/AppDownload/ */
const files = import.meta.glob(
  '../../../../assets/AppDownload/AppScreen1.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

export const image = Object.values(files)[0] || ''

export const todayLabel = 'Tue, 22 Dec'

export const arrivals = [
  { name: 'Nimal Perera', room: '204', time: '14:00' },
  { name: 'Sarah Johnson', room: '105', time: '15:30' },
  { name: 'Kumar Selvam', room: '301', time: '16:00' },
  { name: 'Hiroshi Tanaka', room: '112', time: '18:15' }
]

const left = [
  { title: 'See arrivals and departures', text: 'Know who is arriving and leaving today.', color: '#f3df80', icon: 'M4 12h13M12 6l6 6-6 6' },
  { title: 'Check room status', text: 'See every room, and let housekeeping update its status.', color: '#c3ecc9', icon: 'M4 18V6M4 13h16v5M8 10h8a4 4 0 0 1 4 3' }
]

const right = [
  { title: 'Take bookings', text: 'Add a booking from your phone, wherever you are.', color: '#ade87c', icon: 'M5 6h14v14H5zM5 10h14M9 3v5M15 3v5' },
  { title: 'View reports', text: 'Keep an eye on your numbers away from the desk.', color: '#d7e8f8', icon: 'M5 20V11M12 20V5M19 20v-6' }
]

export const sides = [
  { name: 'left', cards: left },
  { name: 'right', cards: right }
]

export const heading = {
  title: 'What you can do in the app',
  text: 'The daily jobs of the front desk and housekeeping, in your hand.'
}

export const login = {
  title: 'One login, every property',
  text: 'Sign in with your SaaSBeds console login and switch properties with the property switcher.'
}

export const moreLink = {
  label: 'See all mobile app features',
  href: `${import.meta.env.BASE_URL}features/hotel-management-app/`
}

export const downloadText =
  'Run the day from your phone: arrivals, room status, bookings and reports, wherever you are.'

/* Add the store links once confirmed. Without a link, a badge is not clickable. */
export const stores = [
  { id: 'ios', small: 'Download on the', name: 'App Store', href: '' },
  { id: 'android', small: 'Get it on', name: 'Google Play', href: '' }
]