import oneCloudConsoleImg from '../../../assets/AboutUs/OneCloudConsole.webp'
import defaultHeroImg from '../../../assets/Platform/BookingEngine/BookingEngine2.jpg'

// Optional local image for the right-side card from src/assets/AboutUs/
const local = import.meta.glob(
  '../../../assets/AboutUs/*.{png,jpg,jpeg,webp,avif,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default'
  }
)

const stem = (path) =>
  path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()

const resolveAboutImage = (preferredName, fallbackAsset) => {
  const key = Object.keys(local).find((k) => stem(k) === preferredName.toLowerCase())
  return key ? local[key] : fallbackAsset
}

export const showcase = {
  title: 'Built In Colombo For People Who Know Hospitality',

  description:
    'SaaSBeds was created by Sepova in Colombo for hotels, resorts, and villas. We built one unified cloud platform so every department runs from a single login—with local and foreign pricing in Sri Lankan Rupees and US Dollars.',

  tags: [
    'Sepova · Colombo & Pennsylvania',
    'Front Desk & Channel Sync',
    'Tour Operators & Dual Currency',
    'Restaurant POS, HRM & AI Agents',
    'LKR & USD Pricing',
    'Colombo Support'
  ]
}

export const teamImage = {
  src: oneCloudConsoleImg,

  alt: 'Hotel front desk team operating on SaaSBeds in Colombo',

  label: 'One Cloud Console',

  caption: 'Built & supported in Sri Lanka for independent properties.'
}

export const hotelImage = {
  src: resolveAboutImage('OurStory2', defaultHeroImg),

  alt: 'Independent hospitality property running on SaaSBeds'
}

export const features = {
  title: 'Our story & mission',

  items: [
    {
      title: 'Why We Started',
      description:
        'Most hotel systems stop at basic front-desk calendars and online channels, leaving independent properties to juggle separate spreadsheets, restaurant tills, and manual tour operator records.'
    },
    {
      title: 'Our Mission',
      description:
        'To give independent properties the tools large chains have, at a price that fits—backed by local onboarding, training, and support from Colombo.'
    },
    {
      title: 'One Unified Console',
      description:
        'Front desk, channel sync, tour operators, restaurant POS, HRM, and AI agents connected under a single login.'
    }
  ]
}

export const dashboard = {
  metrics: [
    { label: 'Created by', value: 'Sepova', unit: 'Colombo & PA' },
    { label: 'Currencies', value: '02', unit: 'LKR & USD' },
    { label: 'Departments', value: '01', unit: 'single login' }
  ],

  activity: {
    label: 'Regional hospitality cloud',

    value: 'Colombo, Sri Lanka',

    bars: 14,

    activeBars: 11
  },

  alerts: [
    {
      title: 'One Cloud Console For Regional Hospitality',
      detail: 'Front Desk · Channel Sync · Tour Operators',
      time: 'Unified'
    },
    {
      title: 'Built & Supported In Sri Lanka',
      detail: 'Local onboarding, training & support from Colombo',
      time: 'Active'
    }
  ]
}