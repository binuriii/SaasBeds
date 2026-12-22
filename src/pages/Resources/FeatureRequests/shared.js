export const portalUrl = 'https://requests.saasbeds.com'

/* Status lifecycle used by the portal preview and the statuses section */
export const statuses = [
  { id: 'gathering', label: 'Gathering feedback', text: 'We are collecting votes and comments to see how many properties need it.' },
  { id: 'review', label: 'Under review', text: 'The team is looking at how the idea fits the product and how much work it needs.' },
  { id: 'planned', label: 'Planned', text: 'Accepted and on the product plan. Planned ideas show what is coming.' },
  { id: 'progress', label: 'In progress', text: 'Being built right now.' },
  { id: 'completed', label: 'Completed', text: 'Released. The idea links to its entry in Product updates.' },
  { id: 'possible', label: 'Already possible', text: 'The feature already exists. The idea links to the help article that shows how.' },
  { id: 'notplanned', label: 'Not planned', text: 'Not on the plan right now, with a short reason from the team.' }
]

export const categories = [
  { id: 'front-desk', label: 'Front desk & PMS' },
  { id: 'rates', label: 'Rates & Rate Manager' },
  { id: 'channel', label: 'Channel Manager & OTAs' },
  { id: 'booking-engine', label: 'Booking Engine & Website' },
  { id: 'payments', label: 'Payments' },
  { id: 'housekeeping', label: 'Housekeeping' },
  { id: 'night-audit', label: 'Night Audit & Reports' },
  { id: 'inventory', label: 'Inventory & Procurement' },
  { id: 'pos', label: 'Restaurant POS & Food Ordering' },
  { id: 'hrm', label: 'HRM' },
  { id: 'ai', label: 'AI Receptionist & AI Front Desk' },
  { id: 'tour-operator', label: 'Tour Operator Panel' },
  { id: 'mobile', label: 'Mobile App' },
  { id: 'pbx', label: 'Hotel PBX' },
  { id: 'other', label: 'Other' }
]

export const sortOptions = [
  { value: 'votes', label: 'Most votes' },
  { value: 'created', label: 'Recently created' },
  { value: 'commented', label: 'Recently commented' },
  { value: 'completed', label: 'Recently completed' }
]

/* SAMPLE IDEAS for the preview only.
   Replace with real ideas (or a feed from the feedback tool) before launch.
   *Days = how many days ago, used for sorting. */
export const sampleIdeas = [
  { id: 1, title: 'Split a group booking across separate invoices', excerpt: 'Let one group booking produce a separate invoice for each room or payer, so families and tour groups can settle their own share.', category: 'front-desk', status: 'review', votes: 48, comments: 12, createdDays: 40, commentedDays: 2 },
  { id: 2, title: 'Colour-code the tape chart by booking source', excerpt: 'Show front desk, website, OTA and tour operator bookings in different colours so the source is clear at a glance.', category: 'front-desk', status: 'gathering', votes: 31, comments: 7, createdDays: 9, commentedDays: 1 },
  { id: 3, title: 'Copy a rate plan from one season to the next', excerpt: 'Duplicate last season\u2019s rate table into a new date range, then adjust only what changed.', category: 'rates', status: 'planned', votes: 57, comments: 15, createdDays: 75, commentedDays: 6 },
  { id: 4, title: 'Bulk edit CM Rate for a date range', excerpt: 'Change OTA prices for many days and room types in one step instead of editing day by day.', category: 'channel', status: 'progress', votes: 63, comments: 18, createdDays: 120, commentedDays: 3 },
  { id: 5, title: 'Connect an additional OTA from the console', excerpt: 'Add a new booking channel without waiting for the team to set it up.', category: 'channel', status: 'possible', votes: 22, comments: 5, createdDays: 60, commentedDays: 20, note: 'Already possible. See the help article for the steps.' },
  { id: 6, title: 'Promo codes in the booking engine', excerpt: 'Offer a discount code on the hotel website that guests enter when they book direct.', category: 'booking-engine', status: 'planned', votes: 44, comments: 9, createdDays: 52, commentedDays: 11 },
  { id: 7, title: 'Pay-by-link for deposits', excerpt: 'Send guests a secure payment link for a deposit instead of taking card details by phone.', category: 'payments', status: 'gathering', votes: 36, comments: 10, createdDays: 14, commentedDays: 4 },
  { id: 8, title: 'Update room status from the mobile app', excerpt: 'Housekeepers mark rooms clean or inspected from their phone, and the front desk sees it straight away.', category: 'housekeeping', status: 'completed', votes: 71, comments: 21, createdDays: 210, commentedDays: 30, completedDays: 25 },
  { id: 9, title: 'Export night audit to Excel', excerpt: 'Download the night audit summary as a spreadsheet for the accounts team.', category: 'night-audit', status: 'completed', votes: 39, comments: 6, createdDays: 180, commentedDays: 45, completedDays: 50 },
  { id: 10, title: 'Low-stock alerts by email', excerpt: 'Get an email when an inventory item falls below its minimum level.', category: 'inventory', status: 'review', votes: 27, comments: 4, createdDays: 33, commentedDays: 8 },
  { id: 11, title: 'Split a restaurant bill by guest', excerpt: 'Divide one table\u2019s order into separate bills for each guest at the till.', category: 'pos', status: 'progress', votes: 52, comments: 13, createdDays: 90, commentedDays: 5 },
  { id: 12, title: 'Shift swap requests', excerpt: 'Let staff request a shift swap and have the manager approve it in HRM.', category: 'hrm', status: 'gathering', votes: 18, comments: 3, createdDays: 21, commentedDays: 12 },
  { id: 13, title: 'AI receptionist replies in more languages', excerpt: 'Answer guest messages in additional local and tourist languages.', category: 'ai', status: 'review', votes: 41, comments: 8, createdDays: 28, commentedDays: 7 },
  { id: 14, title: 'Monthly statements for tour operators', excerpt: 'Generate a statement per tour operator for a chosen month, with bookings and balances.', category: 'tour-operator', status: 'planned', votes: 34, comments: 6, createdDays: 66, commentedDays: 15 },
  { id: 15, title: 'Push notification for new bookings', excerpt: 'Get a phone notification the moment a new booking arrives from any source.', category: 'mobile', status: 'completed', votes: 58, comments: 14, createdDays: 150, commentedDays: 60, completedDays: 90 },
  { id: 16, title: 'Click-to-call from a guest profile', excerpt: 'Start a call to a guest straight from their profile using the hotel phone system.', category: 'pbx', status: 'notplanned', votes: 9, comments: 2, createdDays: 100, commentedDays: 40, note: 'Not planned. It depends on each property\u2019s phone setup, so we are focusing on shared features first.' },
  { id: 17, title: 'Dark mode for the console', excerpt: 'A darker colour theme for night-shift front desk staff.', category: 'other', status: 'notplanned', votes: 13, comments: 4, createdDays: 130, commentedDays: 70, note: 'Not planned. Console themes are limited to the Themes setting for now.' }
]
