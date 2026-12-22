import { portalUrl } from '../shared.js'

export const accessHeading = {
  title: 'Sign in once, straight from your console',
  description:
    'The portal knows your property and plan, so our team can see which properties ask for what.'
}

export const accessPoints = [
  {
    title: 'Open it from the Help menu',
    text: 'The Feature requests item in the console Help menu opens the portal already signed in, using your SaaSBeds login.'
  },
  {
    title: 'Anyone can browse',
    text: 'Signed-in customers can submit, vote and comment.'
  },
  {
    title: 'You choose who sees it',
    text: 'Your Super Admin chooses which staff roles see the menu item.'
  },
  {
    title: 'Moderated by our team',
    text: 'SaaSBeds staff moderate, merge duplicates and set statuses.'
  },
  {
    title: 'Told when things change',
    text: 'Status changes send an email and a console notification to everyone who voted.'
  },
  {
    title: 'Suggest in context',
    text: 'A Suggest an improvement button on each console module opens the form with the category already chosen.'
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
