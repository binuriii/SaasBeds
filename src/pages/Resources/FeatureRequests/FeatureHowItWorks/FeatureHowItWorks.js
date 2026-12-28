/* Add how-1, how-2 and how-3 (jpg, png, webp or avif) to src/assets/FeatureRequest/ */
const files = import.meta.glob(
  '../../../../assets/Resources/FeatureRequest/how-*.{png,jpg,jpeg,webp,avif}',
  { eager: true, query: '?url', import: 'default' }
)

const image = name =>
  Object.entries(files).find(([path]) => path.includes(`/${name}.`))?.[1] || ''

export const howHeading = {
  title: 'How it works',
  description: 'Three steps to get the features your property needs in front of the SaaSBeds team.'
}

export const howSteps = [
  {
    title: 'Search first',
    text: 'Look for your idea before you post, so your vote joins an existing idea instead of a duplicate.',
    tone: 'var(--color-blue-light)',
    image: image('how-1')
  },
  {
    title: 'Vote and comment',
    text: 'Explain how the feature would help your property, so we understand the need behind it.',
    tone: 'var(--color-lime)',
    image: image('how-2')
  },
  {
    title: 'Follow the status',
    text: 'You get an email when the status changes, from first review through to release.',
    tone: 'var(--color-pink)',
    image: image('how-3')
  }
]