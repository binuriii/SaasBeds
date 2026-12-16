import { guides } from '../GuideDetails/GuideDetailsData.js'

export const heading = {
  title: 'Practical knowledge for your property',
  description: 'Compare hotel software, understand your numbers and put your guides to work.'
}
export const checklist = ['OTA connections', 'Ease of use', 'Pricing', 'Setup and support']
export const metrics = [
  { label: 'Occupancy', key: 'occupancy' },
  { label: 'ADR', key: 'adr' },
  { label: 'RevPAR', key: 'revpar' }
]
export const audiences = [
  { title: 'Hotel owners', initials: 'HO', color: '#f0d7e8' },
  { title: 'Revenue managers', initials: 'RM', color: '#dddff5' },
  { title: 'Front office teams', initials: 'FO', color: '#d9e9dc' }
]
export const steps = ['Choose a guide', 'Enter your details', 'Download the PDF']
export const actions = ['Review your property', 'Explore the right tools', 'Discuss your next steps']
export const guideLinks = guides
