import { portalUrl } from '../shared.js'

export const accessHeading = {
  title: 'Sign in once, straight from your console',
  description:
    'The portal knows your property and plan, so our team can see which properties ask for what.'
}

export const accessPoints = [
  {
    title: 'You choose who sees it',
    text: 'Your Super Admin picks which staff roles get the menu item.'
  },
  {
    title: 'Suggest in context',
    text: 'Send an idea from any console module, with the category already chosen.'
  },
  {
    title: 'Told when things change',
    text: 'Voters get an email and console alert when the status changes.'
  }
]

export const accessActions = {
  primaryText: 'Submit an idea',
  primaryHref: portalUrl,
  secondaryText: 'Browse ideas',
  secondaryHref: portalUrl
}

export const consoleMock = {
  url: 'partners.saasbeds.com/console',
  module: 'Rate Manager',
  suggest: 'Suggest an improvement',
  menu: ['Help centre', 'Feature requests', 'Contact us']
}
