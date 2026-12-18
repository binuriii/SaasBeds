// Adjust this path to wherever your card images live.
const local = import.meta.glob(
  '../../../../assets/Company/AboutUs/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' }
)

const resolveImage = (name) => {
  const stem = (value) =>
    value
      .split('/')
      .pop()
      .replace(/\.[^.]+$/, '')
      .toLowerCase()
  const key = Object.keys(local).find((k) => stem(k) === stem(name))
  return key ? local[key] : ''
}

export const whatWeBuild = {
  title: 'What we build',
  description:
    'Everything an independent property runs on, in one connected system.'
}

// TODO: point each href at the real page for that module.
// Optional per item: badge: 'In Development'
export const builds = [
   {
    id: 'pos',
    title: 'Restaurant POS',
    summary: 'Restaurant billing that lives in the same console as your front desk.',
    description:
      'Run orders and billing for your restaurant and bar from the same system that manages your rooms.',
    href: '/features/restaurant-pos',
    image: resolveImage('POS'),
    alt: 'Restaurant staff taking an order on a point of sale tablet',
    icon: ['M6 2h12v20l-3-2-3 2-3-2-3 2z', 'M9 8h6M9 12h6']
  },
  {
    id: 'ai-agents',
    title: 'AI Agents',
    summary: 'Two agents answering staff and guests from your live hotel data.',
    description:
      'An AI Receptionist for your staff and an AI Front Desk Manager for your guests, both working from live rooms, rates and policies.',
    href: '/features/ai-agents',
    image: resolveImage('AIAgents'),
    alt: 'AI agent assisting a hotel guest on a website',
    icon: [
      'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z',
      'M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z'
    ]
  },
  {
    id: 'hrm',
    title: 'HRM & Payroll',
    summary: 'Staff records and payroll handled alongside the rest of your property.',
    description:
      'Keep your team records and payroll next to bookings and billing, without another tool to maintain.',
    href: '/features/hrm-payroll',
    image: resolveImage('HRM'),
    alt: 'Hotel manager reviewing staff and payroll',
    icon: [
      'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
      'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
      'M22 21v-2a4 4 0 0 0-3-3.9',
      'M16 3.1a4 4 0 0 1 0 7.8'
    ]
  },
  {
    id: 'pms',
    title: 'Property Management System',
    summary: 'One live calendar for every booking, with the numbers you trust.',
    description:
      'Front desk, website, OTA and tour operator bookings on one calendar, with revenue, occupancy, ADR and RevPAR in LKR and USD.',
    href: '/features/property-management-system',
    image: resolveImage('PMS'),
    alt: 'Hotel front desk using the SaaSBeds property management system',
    icon: ['M3 21h18M5 21V8l7-5 7 5v13', 'M9 21v-6h6v6']
  },
  {
    id: 'channel-manager',
    title: 'Channel Manager',
    summary: 'Rates and availability synced across every channel from one place.',
    description:
      'Update rates and availability once and keep every online travel agency in sync, so you stop double bookings.',
    href: '/features/channel-manager',
    image: resolveImage('ChannelManager'),
    alt: 'Rates and availability synced across booking channels',
    icon: ['M17 3l4 4-4 4M21 7H9', 'M7 21l-4-4 4-4M3 17h12']
  },
  {
    id: 'booking-engine',
    title: 'Booking Engine & Website',
    summary: 'Take direct bookings on your own website at 0% OTA commission.',
    description:
      'A direct booking engine and free website that sends guests straight to checkout with your own rates.',
    href: '/features/booking-engine',
    image: resolveImage('BookingEngine'),
    alt: 'Guest booking a room directly on a hotel website',
    icon: [
      'M8 2v4M16 2v4M3 10h18',
      'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z'
    ]
  }
]