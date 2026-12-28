export const seo = {
  title: 'SaaSBeds Product Updates & Release Notes',
  description: 'The latest SaaSBeds features and improvements, released month by month.'
}

export const hero = {
  firstLine: 'What’s new',
  secondLine: 'in SaaSBeds',
  rotatingLines: ['in SaaSBeds'],
  description: 'The latest SaaSBeds features and improvements, released month by month.',
  primaryText: 'Book a demo', primaryHref: 'https://saasbeds.com/book-a-demo/',
  secondaryText: 'See pricing', secondaryHref: 'https://saasbeds.com/pricing/'
}

const items = [
  ['How often is SaaSBeds updated?', 'Regularly. Updates appear on this page as they ship.'],
  ['Do updates cost extra?', 'No, updates are included in your plan.'],
  ['Do I need to install updates?', 'No, cloud updates apply automatically.'],
  ['Will updates change my data?', 'No.'],
  ['Can I request a feature?', 'Yes, through support.'],
  ['Will I be told about big changes?', 'Yes, by email and in the console.'],
  ['Where are release notes for the POS?', 'Here, tagged Restaurant POS.'],
  ['Where are HRM updates?', 'Here, tagged HRM.']
  // ['Is there a roadmap?', 'Confirm whether to publish.'],
  // ['Is there downtime during updates?', 'Confirm.'],
]

export const updatesFaq = {
  title: 'Frequently Asked Questions',
  description: 'About SaaSBeds updates and release notes.',
  items: items.map(([question, answer], i) => ({ id: `updates-${i + 1}`, question, answer }))
}
