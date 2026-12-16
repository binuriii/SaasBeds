const local = import.meta.glob(
  '../../../../assets/HotelDigitalMarketing/*.{png,jpg,jpeg,webp,avif,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default'
  }
)

const isRemote = (v) => /^(https?:)?\/\//i.test(v) || /^(data|blob):/i.test(v)

const stem = (path) =>
  path
    .split('/')
    .pop()
    .replace(/\.[^.]+$/, '')
    .toLowerCase()

const resolveImage = (value) => {
  if (!value) return ''
  if (isRemote(value)) return value
  if (value.startsWith('/')) {
    return `${import.meta.env.BASE_URL}${value.slice(1)}`
  }
  const key = Object.keys(local).find((k) => stem(k) === stem(value))
  return key ? local[key] : ''
}

export const showcase = {
  title: 'Win more direct bookings and lower your OTA commission bill',
  description:
    'Hospitality SEO, Google Ads, Meta social campaigns and repeat-guest outreach connected directly to your SaaSBeds booking engine and source reports.',
  tags: [
    'Hospitality SEO',
    'Google Search & Hotel Ads',
    'Meta Social Campaigns',
    'LKR & USD Targeting',
    'Repeat-Guest Outreach',
    'Source Attribution'
  ]
}

export const teamImage = {
  src: resolveImage('HDMIntro1.webp'),
  alt: 'SaaSBeds digital marketing team reviewing direct booking growth in Colombo',
  label: 'Built for hospitality growth',
  caption: 'Capture local LKR & international USD demand directly.'
}

export const marketingImage = {
  src: resolveImage('HDMIntro2.webp'),
  alt: 'Boutique resort poolside promoted through direct booking campaigns'
}

export const features = {
  title: 'Why hotels grow direct with SaaSBeds',
  items: [
    {
      title: 'Protect your brand name on Google',
      description:
        'Stop OTAs from capturing guests who already search for your hotel by name—send them straight to your 0% commission booking engine.'
    },
    {
      title: 'Dual-market campaigns in LKR & USD',
      description:
        'Fill mid-week and off-peak dates with local LKR offers while targeting international leisure travellers in USD.'
    },
    {
      title: 'Tracked to real bookings in SaaSBeds',
      description:
        'Measure direct website revenue alongside OTA channels inside your Revenue by Booking Source report.'
    }
  ]
}

/* Sample values filling the mock direct-booking growth card */
export const dashboard = {
  metrics: [
    { label: 'Direct share', value: '+34%', unit: 'growth' },
    { label: 'Commission', value: '0%', unit: 'direct' },
    { label: 'Markets', value: 'LKR/USD', unit: 'active' }
  ],
  occupancy: {
    label: 'Direct website booking share · Monthly trend',
    value: '48% Direct',
    bars: 14,
    activeBars: 12
  },
  alerts: [
    {
      title: 'Google Brand Search · Direct suite booking',
      detail: '5 nights in USD · 0% OTA commission paid',
      time: 'Just now'
    },
    {
      title: 'Weekend Resident Offer · Meta Campaign',
      detail: '14 direct LKR bookings attributed in source report',
      time: '10 min ago'
    }
  ]
}