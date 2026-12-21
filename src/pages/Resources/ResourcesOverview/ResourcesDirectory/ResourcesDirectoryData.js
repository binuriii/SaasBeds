import customerStoriesImage from '../../../../assets/Resources/Overview/Resources3.jpg'
import productUpdatesImage from '../../../../assets/Resources/Overview/Resources4.avif'

export const directoryHeading = {
  title: 'Resource directory',
  description: 'Explore guides, articles, customer stories, integrations and product updates for your property.'
}

export const featureGroups = [
  {
    id: 'operations',
    title: 'Knowledge library',
    description: 'Practical guides and hotel management knowledge.',
    features: [
      { name: 'Blog', description: 'Hospitality insights and practical advice.', href: '/resources/blog', icon: 'newspaper' },
      { name: 'Guides & ebooks', description: 'Resources for better property management.', href: '/resources/guides', icon: 'book' },
      { name: 'Glossary', description: 'Understand essential hospitality terms.', href: '/resources/glossary', icon: 'library' }
    ]
  },
  {
    id: 'distribution',
    title: 'Integrations',
    description: 'Discover tools that connect with SaaSBeds.',
    features: [{ name: 'Explore integrations', href: '/integrations' }]
  },
  {
    id: 'revenue',
    title: 'Customer stories & insights',
    features: [
      { name: 'Customer stories', description: 'Discover how hospitality properties use SaaSBeds.', href: '/customers/', image: customerStoriesImage },
      { name: 'Product updates', description: 'Explore the latest improvements and features.', href: '/resources/product-updates', image: productUpdatesImage }
    ]
  }
]

// Illustrative categories, not a list of verified third-party partners.
export const integrationNodes = [
  { label: 'Bookings', icon: 'calendar', x: 74, y: 48, path: 'M74 48 H124 Q140 48 140 64 V91 Q140 120 169 120 H210', colour: 'blue' },
  { label: 'Payments', icon: 'card', x: 346, y: 48, path: 'M346 48 H296 Q280 48 280 64 V91 Q280 120 251 120 H210', colour: 'pink' },
  { label: 'OTA channels', icon: 'globe', x: 74, y: 192, path: 'M74 192 H124 Q140 192 140 176 V149 Q140 120 169 120 H210', colour: 'mint' },
  { label: 'Reports', icon: 'chart', x: 346, y: 192, path: 'M346 192 H296 Q280 192 280 176 V149 Q280 120 251 120 H210', colour: 'lime' }
]

export const productUpdates = [
  { title: 'New features', description: 'More possibilities', icon: 'sparkles', colour: 'blue' },
  { title: 'System improvements', description: 'Smarter workflows', icon: 'layers', colour: 'mint' },
  { title: 'Performance updates', description: 'Better performance', icon: 'chart', colour: 'lime' }
]