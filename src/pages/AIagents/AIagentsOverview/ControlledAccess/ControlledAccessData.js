export const controlledAccessData = {
  eyebrow: 'Controlled Access & Guardrails',
  title: 'Safe by design',
  description:
    'SaaSBeds AI works only through approved PMS tools, and its answers are marked as verified PMS data. Reservations it drafts are confirmed by staff, with availability and price re-checked at confirmation.',
  pillars: [
    {
      id: 'verified-pms-tools',
      icon: 'shield',
      title: 'Verified PMS Data',
      description:
        'Connects strictly through approved PMS tools and role permissions—never unverified web guesses.'
    },
    {
      id: 'staff-confirmation',
      icon: 'check',
      title: 'Staff-Confirmed Drafts',
      description:
        'Prepares reservation drafts with subtotals and charges while staff re-check rates and confirm.'
    }
  ],
  ctaText: 'Book a demo',
  ctaHref: 'https://saasbeds.com/book-a-demo/',
  visualCard: {
    headerBadge: 'Approved PMS Tools Only',
    statusText: 'Active Guardrails',
    checks: [
      {
        label: 'Source Verification',
        value: 'Verified PMS Data',
        state: 'Passed'
      },
      {
        label: 'Live Inventory & Rate',
        value: 'Re-checked at confirmation',
        state: 'Synced'
      },
      {
        label: 'Reservation Authority',
        value: 'Staff approval required',
        state: 'Protected'
      }
    ],
    footerNote: 'Every AI action is logged under property user roles'
  }
}