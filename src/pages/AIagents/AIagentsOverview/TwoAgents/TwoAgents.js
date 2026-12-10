export const twoAgentsSection = {
  eyebrow: 'Meet Your AI Team',
  title: 'Two AI agents built around your live hotel data',
  description:
    'One assistant speeds up daily front-desk work inside your console, while the other helps website visitors book direct around the clock.'
}

export const agentsList = [
  {
    id: 'ai-receptionist',
    tag: 'For Hotel Staff',
    title: 'AI Receptionist — for staff.',
    description:
      'On every page of the console. Answers availability and rate questions, drafts reservations and answers management questions.',
    ctaText: 'Explore AI Receptionist',
    ctaHref: '/features/ai-receptionist',
    mockup: {
      avatars: ['FD', 'GM', 'RS'],
      statusLabel: 'Verified PMS Data',
      actionBadge: 'Console AI',
      promptText: 'Is there a room on the 20th?',
      resultLabel: 'Deluxe Double • Half Board • LKR 32,000 / $105',
      resultBadge: 'Draft Ready',
      footerTitle: 'Reservation Draft Prepared',
      footerSubtitle: 'Availability & rate re-checked before confirmation'
    }
  },
  {
    id: 'ai-front-desk-manager',
    tag: 'For Website Guests',
    title: 'AI Front Desk Manager — for guests.',
    description:
      'On your website and booking engine. Answers questions at any hour and guides guests to book direct.',
    ctaText: 'Explore AI Front Desk Manager',
    ctaHref: '/features/ai-front-desk-manager',
    mockup: {
      avatars: ['GU', 'AI'],
      statusLabel: '24/7 Live Website',
      actionBadge: 'Direct Booking',
      promptText: 'Do you have a family suite free this weekend?',
      resultLabel: 'Family Suite • BB • 0% OTA Commission',
      resultBadge: 'Book Direct',
      footerTitle: 'Booking Engine Handover',
      footerSubtitle: 'Guests guided straight to direct checkout'
    }
  }
]