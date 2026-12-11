import posTabImage from '../../../assets/AboutUs/POS_Tab.webp'
import hotelExteriorImage from '../../../assets/AboutUs/Hotel_Exterior.webp'
import backdropImage from '../../../assets/Platform/FreeHotelWebsite/backdrop.jpeg'
import topRightImage from '../../../assets/Platform/FreeHotelWebsite/topRight.jpeg'
import resortImage from '../../../assets/Platform/FreeHotelWebsite/Tropical Villa Pool Paradise.png'

export const valueIntro = {
  title: 'One unified platform for modern hospitality',

  description:
    'From front-desk reservations and channel sync to restaurant POS, housekeeping, and payroll—we build one connected console for every team.'
}

export const platformPillar = {
  badge: 'What we build',

  description:
    'PMS, channel manager, POS, and HRM running from a single login.'
}

export const growthPillar = {
  badge: 'Built for direct revenue',

  title: 'Tools that grow direct bookings',

  description:
    'Commission-free booking engines, custom hotel websites, tour operator portals, and 24/7 AI agents.',

  labels: [
    'PMS & Channels',
    'Direct Booking',
    'AI Agents'
  ]
}

export const images = {
  detail: {
    src: posTabImage,
    alt: 'SaaSBeds cloud POS and room-status tablet console on a boutique hotel counter'
  },

  feature: {
    src: hotelExteriorImage,
    alt: 'Boutique resort exterior and courtyard pool powered by SaaSBeds'
  },

  backdrop: {
    src: backdropImage,
    alt: ''
  },

  booking: {
    src: resortImage,
    alt: 'Tropical resort running operations on SaaSBeds'
  },

  resort: {
    src: resortImage,
    alt: 'Luxury tropical resort with swimming pool'
  },

  topRight: {
    src: topRightImage,
    alt: 'Aerial view of a resort pool and tropical gardens'
  }
}