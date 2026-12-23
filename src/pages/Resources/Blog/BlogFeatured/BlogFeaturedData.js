import resourceImage from '../../../../assets/Resources/Blog/blog1.avif'
import resourceImage2 from '../../../../assets/Resources/Blog/blog2.jpeg'

import { posts } from '../BlogArticle/BlogArticleData.js'

export const valueIntro = {
  title: 'Ideas to grow your hotel',
  description: 'Practical insights for better hotel operations and guest experiences.',
  footnote: 'Explore simple guides on bookings, guest service and daily operations to help your property grow.',
  tags: ['AI receptionist', 'Direct bookings', 'Repeat bookings']
}

export const portrait = {
  ...posts.find(post => post.id === 'AI-01'),
  displayTitle: 'Smarter bookings with AI',
  shortDescription: 'Turn guest enquiries into bookings with AI.',
  image: resourceImage,
  pills: ['AI', 'Guest enquiries']
}

export const card = {
  ...posts.find(post => post.id === 'DR-01'),
  displayTitle: 'More direct bookings',
  shortDescription: 'Reduce commissions and grow your hotel revenue.',
  image: resourceImage2,
  pills: ['Revenue', 'Direct sales', 'Growth']
}
