// Card / hero photos: src/assets/Resources/Guides/ChannelManager.jpg and HotelKPI.jpg (any image type)
const local = import.meta.glob('../../../../assets/Resources/Guides/*.{png,jpg,jpeg,webp,avif}',
  { eager: true, query: '?url', import: 'default' })
const image = name => Object.entries(local).find(([path]) =>
  path.split('/').pop().replace(/\.\w+$/, '').toLowerCase() === name.toLowerCase())?.[1] || ''

export const guidesIntro = {
  title: 'Free guides for hoteliers',
  description: 'Practical reading to help you choose your tools and understand your numbers.'
}

// pdf files go in public/downloads/
export const guides = [
  {
    id: 'channel-manager-buyers-guide',
    title: 'Channel manager buyer’s guide',
    summary: 'Know what to ask before you choose.',
    description: 'Compare channel managers with a clear list of questions for your property.',
    path: '/guides/channel-manager-buyers-guide/',
    pdf: '/downloads/channel-manager-buyers-guide.pdf',
    image: image('ChannelManager'),
    inside: [
      'How a channel manager keeps rates and availability in step across booking sites',
      'Features to compare, including PMS connection and supported channels',
      'Questions to ask about pricing, setup and support',
      'A checklist for comparing vendors side by side'
    ],
    audience: [
      'Owners and managers choosing their first channel manager',
      'Properties thinking about switching provider',
      'Revenue and reservations teams who update online rates'
    ]
  },
  {
    id: 'hotel-kpi-handbook',
    title: 'Hotel KPI handbook',
    summary: 'Read your numbers with confidence.',
    description: 'Understand the key hotel measures, how to work them out and what they tell you.',
    path: '/guides/hotel-kpi-handbook/',
    pdf: '/downloads/hotel-kpi-handbook.pdf',
    image: image('HotelKPI'),
    inside: [
      'Occupancy, average daily rate (ADR) and revenue per available room (RevPAR)',
      'Formulas with worked examples',
      'Channel costs and net revenue',
      'How to set up a simple regular review'
    ],
    audience: [
      'Hotel owners who want a clear view of performance',
      'General and front office managers',
      'New team members learning revenue basics'
    ]
  }
]