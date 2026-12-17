// TODO [confirm]: every role, location and salary below is sample text.
// Replace with real vacancies before publishing.
export const currentOpeningsIntro = {
  title: 'Current openings',
  description: 'Find your next role at SaaSBeds. Explore our open positions and help hotels run smoother days.',
  primary: { label: 'Send your CV', href: '#' },
  secondary: { label: 'Why work here', href: '#why-work-here-title' }
}

// The location and salary dropdowns are built from these values automatically.
const role = (id, title, text, location, extra = {}) => ({
  id, title, text, location,
  type: 'Full-time',
  salary: 'Salary to be discussed',
  href: '#',
  isNew: false,
  ...extra
})

export const jobGroups = [
  {
    department: 'Engineering',
    jobs: [
      role('eng-1', 'Frontend Developer', 'Build clear, fast screens that hotel teams use every day.', 'Colombo', { isNew: true }),
      role('eng-2', 'Backend Developer', 'Design reliable services for bookings, rates and billing.', 'Colombo'),
      role('eng-3', 'QA Engineer', 'Test releases carefully so hotels can rely on every update.', 'Remote'),
      role('eng-4', 'UI/UX Designer', 'Turn busy front desk tasks into simple, friendly flows.', 'Colombo')
    ]
  },
  {
    department: 'Sales',
    jobs: [
      role('sal-1', 'Sales Executive', 'Introduce hotels to tools that fit the way they work.', 'Colombo'),
      role('sal-2', 'Business Development Manager', 'Open new markets and grow long-term partnerships.', 'Remote')
    ]
  },
  {
    department: 'Customer success',
    jobs: [
      role('cs-1', 'Onboarding Specialist', 'Guide new properties from setup to their first check-in.', 'Colombo'),
      role('cs-2', 'Support Specialist', 'Solve customer questions quickly and kindly.', 'Remote')
    ]
  }
]