/* Optional screenshot: add AppScreen1 to src/assets/AppDownload/ */
const files = import.meta.glob(
  '../../../../assets/Resources/AppDownload/AppScreen1.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

export const image = Object.values(files)[0] || ''

/* Optional room photos: add Room1 and Room2 to src/assets/AppDownload/ */
const photos = import.meta.glob(
  '../../../../assets/Resources/AppDownload/Room*.{png,jpg,jpeg,webp,avif}',
  { eager: true, query: '?url', import: 'default' }
)
const photo = n => Object.entries(photos).find(([path]) => path.includes(`Room${n}.`))?.[1] || ''

export const arrivals = [
  { name: 'Nimal Perera', time: '14:00', tags: ['Room 204', '2 nights', '2 guests'], photo: photo(1) },
  { name: 'Sarah Johnson', time: '15:30', tags: ['Room 105', '3 nights', '1 guest'], photo: photo(2) }
]

export const icons = {
  menu: 'M4 7h16M4 12h16M4 17h16',
  bell: 'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4 4',
  home: 'M4 11l8-7 8 7v9h-5v-5H9v5H4z',
  bed: 'M4 18V6M4 13h16v5M8 10h8a4 4 0 0 1 4 3',
  calendar: 'M5 6h14v14H5zM5 10h14M9 3v5M15 3v5',
  chart: 'M5 20V11M12 20V5M19 20v-6',
  plus: 'M12 5v14M5 12h14'
}

export const nav = ['home', 'search', 'bed', 'calendar', 'chart']

const left = [
  { title: 'See arrivals and departures', text: 'Know who is arriving and leaving today.', color: '#f3df80', icon: 'M4 12h13M12 6l6 6-6 6' },
  { title: 'Check room status', text: 'See every room, and let housekeeping update its status.', color: '#c3ecc9', icon: icons.bed }
]

const right = [
  { title: 'Take bookings', text: 'Add a booking from your phone, wherever you are.', color: '#ade87c', icon: icons.calendar },
  { title: 'View reports', text: 'Keep an eye on your numbers away from the desk.', color: '#d7e8f8', icon: icons.chart }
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