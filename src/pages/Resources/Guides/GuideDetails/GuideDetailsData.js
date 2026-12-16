import channelPdf from '../../../../assets/Resources/Guides/channel-manager-buyers-guide.pdf?url'
import kpiPdf from '../../../../assets/Resources/Guides/hotel-kpi-handbook.pdf?url'

export const guides = [
  {
    slug: 'channel-manager-buyers-guide', title: 'Channel manager buyer’s guide', short: 'Choose with confidence',
    description: 'Compare OTA connections, pricing and support before choosing your channel manager.',
    tags: ['OTA connections', 'Pricing', 'Support'], format: 'PDF guide', file: channelPdf,
    filename: 'channel-manager-buyers-guide.pdf',
    audience: 'Hotel owners, general managers and reservation teams comparing channel managers.',
    inside: [
      { title: 'OTA connections', text: 'Check the channels your guests actually use and the supported room and rate mappings.' },
      { title: 'Ease of use', text: 'Test updating availability, rates and reservations during a demonstration.' },
      { title: 'Pricing and support', text: 'Compare total costs, setup, training and support arrangements.' },
      { title: 'Buyer’s checklist', text: 'Use a structured comparison before selecting your provider.' }
    ], related: '/features/hotel-channel-manager', relatedLabel: 'Explore Channel Manager'
  },
  {
    slug: 'hotel-kpi-handbook', title: 'Hotel KPI handbook', short: 'Know your numbers',
    description: 'Understand the key figures behind your hotel’s performance.',
    tags: ['Occupancy', 'ADR', 'RevPAR'], format: 'PDF handbook', file: kpiPdf,
    filename: 'hotel-kpi-handbook.pdf',
    audience: 'Hotel owners, revenue managers and front office teams tracking property performance.',
    inside: [
      { title: 'Occupancy', text: 'Measure the share of available room nights sold.' },
      { title: 'ADR and RevPAR', text: 'Understand average room rates and room revenue per available room.' },
      { title: 'Revenue by source', text: 'Compare the contribution of each booking channel.' },
      { title: 'Cancellation rate', text: 'Track cancelled bookings using a consistent reporting period.' }
    ], related: '/features/hotel-property-management-system', relatedLabel: 'Explore Property Management System'
  }
]
export const guidePath = guide => `/guides/${guide.slug}`
