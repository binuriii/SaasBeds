import resourceImage from '../../../../assets/Resources/Overview/Resources1.JPG'
import resourceImage2 from '../../../../assets/Resources/Overview/Resources2.jpg'

const local = import.meta.glob(
  '../../../../assets/Platform/AllFeatures/*.{png,jpg,jpeg,webp,avif,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default'
  }
)

const resolveImage = (name) => {
  return local[
    `../../../../assets/Platform/AllFeatures/${name}`
  ] || ''
}

export const showcase = {
  title: 'Resources to help you grow your property',

  description:
    'Discover practical guides, industry insights, customer stories and helpful resources for modern hoteliers.',

  features: [
    'Blog',
    'Guides & ebooks',
    'Glossary',
    'Customer stories',
    'Integrations',
    'Help centre',
    'FAQs',
    'Product updates',
    'App'
  ]
}

export const teamImage = {
  src: resourceImage2,

  alt: 'Hospitality resources',

  label: 'Knowledge for hoteliers',

  caption: 'Learn. Explore. Grow.'
}

export const hotelImage = {
  src: resourceImage,

  alt: 'SaaSBeds hospitality resources'
}

export const platformInfo = {
  title: 'Knowledge that helps you grow',

  subtitle: 'Built for modern hoteliers',

  highlight: 'Practical hospitality resources',

  description:
    'Explore helpful articles, hotel management guides and product resources to simplify your daily operations and get more from SaaSBeds.'
}

export const dashboard = {
  metrics: [
    {
      label: 'Resource categories',
      value: '09',
      unit: 'Categories'
    },
    {
      label: 'Featured handbook',
      value: '01',
      unit: 'Hotel KPI'
    }
  ],

  label: 'Your hospitality resource library',

  bars: 14,

  activeBars: 9
}
