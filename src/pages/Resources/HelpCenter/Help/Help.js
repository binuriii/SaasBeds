export const intro = {
  title: 'How can we help?',
  description: 'Browse SaaSBeds guides, setup help and answers to common questions.'
}

// Sample topics: edit the text and links to match your real help articles
const topic = (category, title, text, slug) => ({ category, title, text, href: `/help/${slug}/` })

export const topics = [
  topic('Getting started', 'Set up your property', 'Add your property details, room types, rates and team members.', 'getting-started'),
  topic('Front desk & PMS', 'Check a guest in and out', 'Find a reservation, assign a room, add charges and settle the bill.', 'front-desk'),
  topic('Rates & channel manager', 'Update rates and availability', 'Change prices and check that your connected booking sites match.', 'rates-channel-manager'),
  topic('Booking engine & website', 'Take bookings on your website', 'Add the booking engine and test a reservation from start to finish.', 'booking-engine'),
  topic('Night audit & reports', 'Run your night audit', 'Review arrivals, departures and payments before closing the day.', 'night-audit'),
  topic('Housekeeping & inventory', 'Manage room status', 'Keep the front desk and housekeeping updated on which rooms are ready.', 'housekeeping'),
  topic('Restaurant POS', 'Charge a meal to a room', 'Send a restaurant order to the guest’s room bill.', 'restaurant-pos'),
  topic('HRM', 'Plan rosters and leave', 'Set up shifts, record attendance and review leave requests.', 'hrm'),
  topic('AI Receptionist', 'Set up guest replies', 'Add property information so guests get accurate answers.', 'ai-receptionist'),
  topic('Account & billing', 'View invoices and users', 'Find your invoices and manage who can sign in.', 'account-billing')
]

export const categories = topics.map(item => item.category)