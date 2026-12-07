// Local assets: Vite resolves these paths in dev and GitHub Pages builds.
import feature1 from '../../../../assets/PropertyManagementSystem/PmsFrontDeskReference.webp'
import feature3 from '../../../../assets/PropertyManagementSystem/PmsFeature3.avif'

export const pmsAvatars = [
  'https://randomuser.me/api/portraits/women/44.jpg',
  'https://randomuser.me/api/portraits/men/32.jpg',
  'https://randomuser.me/api/portraits/women/68.jpg'
]
export const pmsGuestAvatars = [
  'https://randomuser.me/api/portraits/men/46.jpg',
  'https://randomuser.me/api/portraits/women/65.jpg',
  'https://randomuser.me/api/portraits/men/75.jpg'
]
export const pmsFeatureRowsIntro = {
  title: 'Everything the front desk needs',
  description: 'From the tape chart to guest profiles, run your daily hotel operations from one screen.'
}
const demo = 'https://saasbeds.com/book-a-demo/'
export const pmsFeatureRowsCards = [
  {
    title: 'Front desk tape chart',
    description: 'A room-by-room calendar. Hold rooms and add bookings from the grid.',
    image: feature1,
    alt: 'Hotel receptionist working at a front desk',
    cta: 'Open calendar', href: demo,
    badge: 'Week · Month · Range',
    meta: 'Three calendar views'
  },
  {
    title: 'Bookings by source',
    description: 'Filter upcoming, past or cancelled bookings and today’s check-ins and check-outs by source.',
    value: '4', suffix: 'sources', note: 'One calendar',
    sources: ['Front desk', 'Website', 'OTA', 'Tour operator']
  },
  {
    title: 'Multi-room bookings',
    description: 'Handle families and groups in one booking.',
    chip: 'Group booking', stat: '3', statLabel: 'rooms, one booking', example: 'Example'
  },
  {
    title: 'Fast search',
    description: 'Find any booking by guest name, room or booking ID.',
    value: '3', note: 'ways to search',
    macro: [
      { label: 'Guest name', value: 'Name' },
      { label: 'Room', value: 'Number' },
      { label: 'Booking ID', value: 'ID' }
    ]
  },
  {
    title: 'Guest profiles',
    description: 'Contacts and full booking history for every guest.',
    value: '1', suffix: 'profile per guest', headline: 'Guest history', note: 'Contacts & past stays'
  },

]