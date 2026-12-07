import customerStoriesImage from '../../../../assets/Resources/Resources3.jpg'
import productUpdatesImage from '../../../../assets/Resources/Resources4.png'

export const directoryHeading = {
  title: 'Resource directory',
  description:
    'Explore guides, articles, customer stories, integrations and help for your property.'
}

export const featureGroups = [
  {
    id: 'operations',
    title: 'Knowledge library',
    description:
      'Practical guides and hotel management knowledge.',
    features: [
      {
        name: 'Blog',
        description: 'Hospitality insights and practical advice.',
        href: '/resources/blog',
        icon: 'newspaper'
      },
      {
        name: 'Guides & ebooks',
        description: 'Resources for better property management.',
        href: '/resources/guides',
        icon: 'book'
      },
      {
        name: 'Glossary',
        description: 'Understand essential hospitality terms.',
        href: '/resources/glossary',
        icon: 'library'
      }
    ]
  },
  {
    id: 'distribution',
    title: 'Integrations',
    description: 'Discover tools that connect with SaaSBeds.',
    features: [
      {
        name: 'Explore integrations',
        href: '/resources/integrations'
      }
    ]
  },
  {
  id: 'revenue',
  title: 'Customer stories & insights',

  features: [
    {
      name: 'Customer stories',
      description:
        'Discover how hospitality properties use SaaSBeds.',
      href: '/customers/',
      image: customerStoriesImage
    },
    {
      name: 'Product updates',
      description:
        'Explore the latest improvements and features.',
      href: '/resources/product-updates',
      image: productUpdatesImage
    }
  ]
},
  {
    id: 'administration',
    title: 'Help & support',
    description:
      'Find answers and get the support you need.',
    features: [
      {
        name: 'Help centre',
        description: 'Find guides and helpful resources.',
        href: '/resources/help-centre',
        icon: 'headphones'
      },
      {
        name: 'FAQs',
        description: 'Find answers to common questions.',
        href: '#resources-faq',
        icon: 'help'
      }
    ]
  }
]

export const productUpdates = [
  {
    title: 'New features',
    description: 'More possibilities',
    icon: 'sparkles'
  },
  {
    title: 'Improvements',
    description: 'Better performance',
    icon: 'chart'
  },
  {
    title: 'Enhancements',
    description: 'Smarter workflows',
    icon: 'check'
  }
]