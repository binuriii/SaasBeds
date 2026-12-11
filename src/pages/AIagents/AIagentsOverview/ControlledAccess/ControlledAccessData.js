// Local assets: Vite resolves these paths in dev and GitHub Pages builds.
import feature1 from '../../../../assets/PropertyManagementSystem/PmsFrontDeskReference.webp'

export const caAvatars = [
  'https://randomuser.me/api/portraits/women/44.jpg',
  'https://randomuser.me/api/portraits/men/32.jpg',
  'https://randomuser.me/api/portraits/women/68.jpg'
]

export const caStaffAvatars = [
  'https://randomuser.me/api/portraits/men/46.jpg',
  'https://randomuser.me/api/portraits/women/65.jpg',
  'https://randomuser.me/api/portraits/men/75.jpg'
]

export const controlledAccessIntro = {
  eyebrow: 'Controlled access',
  title: 'Safe by design',
  description:
    'SaaSBeds AI works only through approved PMS tools, and its answers are marked as verified PMS data. Reservations it drafts are confirmed by staff, with availability and price re-checked at confirmation.'
}

const demo = 'https://saasbeds.com/book-a-demo/'

export const controlledAccessCards = [
  {
    title: 'Approved PMS tools only',
    description:
      'SaaSBeds AI works strictly through approved PMS tools—never altering live room inventory or rates on its own.',
    image: feature1,
    alt: 'Hotel receptionist working at a front desk reviewing AI reservation drafts',
    cta: 'Book a demo',
    href: demo,
    badge: 'Staff Confirmed · Verified',
    meta: 'Human-in-the-loop control'
  },
  {
    title: 'Verified PMS data',
    description:
      'Every rate, room count, and policy response from the assistant is clearly marked as verified PMS data.',
    value: '4',
    suffix: 'verified feeds',
    note: 'Verified PMS data',
    sources: ['Availability', 'Rates', 'Policies', 'Bookings']
  },
  {
    title: 'Staff-confirmed drafts',
    description:
      'Reservations drafted by AI stay pending until your team reviews and confirms them.',
    chip: 'Staff approval required',
    detail: 'Keep every AI-drafted booking under front-desk control before confirmation.',
    stat: '2',
    statLabel: 'step confirmation',
    example: 'Draft → Staff'
  },
  {
    title: 'Live re-check at confirmation',
    description:
      'Availability and price are re-checked against live inventory at the moment staff confirm.',
    value: '2',
    note: 'live checks at sign-off',
    macro: [
      { label: 'Availability', value: 'Re-checked' },
      { label: 'Room price', value: 'Re-checked' },
      { label: 'Currency', value: 'LKR / USD' }
    ]
  },
  {
    title: 'Role-based guardrails',
    description:
      'Console AI assists authorized staff inside the PMS, while website AI guides guests to book direct.',
    value: '2',
    suffix: 'scoped workspaces',
    headline: 'Strict tool boundaries',
    note: 'Console & Booking Engine'
  }
]