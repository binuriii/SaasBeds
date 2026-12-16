import portrait1 from '../../../../assets/Resources/CustomerStories/Portrait1.avif'
import portrait2 from '../../../../assets/Resources/CustomerStories/Portrait2.avif'
import portrait3 from '../../../../assets/Resources/CustomerStories/Portrait3.avif'
import portrait4 from '../../../../assets/Resources/CustomerStories/Portrait4.jpeg'
import portrait5 from '../../../../assets/Resources/CustomerStories/Portrait5.avif'
import property1 from '../../../../assets/Resources/CustomerStories/Property1.webp'
import property2 from '../../../../assets/Resources/CustomerStories/Property2.webp'
import property3 from '../../../../assets/Resources/CustomerStories/Property3.webp'
import property4 from '../../../../assets/Resources/CustomerStories/Property4.webp'
import property5 from '../../../../assets/Resources/CustomerStories/Property5.webp'
import property6 from '../../../../assets/Resources/CustomerStories/Property6.webp'
import property7 from '../../../../assets/Resources/CustomerStories/Property7.webp'
import property8 from '../../../../assets/Resources/CustomerStories/Property8.webp'
import placeholderImage from '../../../../assets/Resources/CustomerStories/StoryPlaceholder.svg'
import { preview } from '../CustomerStories.js'

// Replace nulls with approved content only. Use direct imports for approved photos and logos:
// import grandKandyanPhoto from '../../../../assets/Resources/CustomerStories/GrandKandyan.webp'
// import grandKandyanLogo from '../../../../assets/Resources/CustomerStories/GrandKandyanLogo.svg'
const draft = (slug, name, theme) => ({
  slug, name, theme, approved: false,
  location: null, type: null, challenge: null, features: [],
  result: null, // { value: 'approved figure', label: 'metric', context: 'period and baseline' }
  quote: null, // { text: 'approved quotation', attribution: 'name and role' }
  logo: null, cover: null, portrait: null, photos: [], // [{ src: importedPhoto, alt: 'Approved description' }]
  placeholderImage
})
export const stories = [
  { ...draft('grand-kandyan', 'Grand Kandyan', 'blue'), previewPortrait: portrait1, previewProperty: property1, previewFocus: 'Hotel operations, from reservations to the front desk.' },
  { ...draft('wijaya-leisure', 'Wijaya Leisure', 'green'), previewPortrait: portrait2, previewProperty: property2, previewFocus: 'Connected workflows for hospitality teams.' },
  { ...draft('coco-bay-unawatuna', 'Coco Bay Unawatuna', 'sand'), previewPortrait: portrait3, previewProperty: property3, previewFocus: 'Guest experiences and direct booking opportunities.' },
  // Additional named candidates from the brief; not commissioned or approved stories.
  { ...draft('hotel-tree-of-life', 'Hotel Tree of Life', 'green'), previewPortrait: portrait4, previewProperty: property4, previewFocus: 'Managing daily operations across a property.' },
  { ...draft('sigiriya-vananthara', 'Sigiriya Vananthara', 'blue'), previewPortrait: portrait5, previewProperty: property5, previewFocus: 'Keeping reservations and room availability organised.' }
]
export const visibleStories = stories.filter(story => story.approved || preview)
export const findStory = slug => visibleStories.find(story => story.slug === slug)
export const plannedCustomerNames = ['Grand Kandyan', 'Wijaya Leisure', 'Coco Bay Unawatuna', 'Hotel Tree of Life', 'Sigiriya Vananthara', 'Albino Villa', 'House of Sincerity', 'Square380']
// The brief lists these names but permission to use logos/names must be confirmed.
// Add approved logo records here for customers without a story.
export const additionalCustomers = plannedCustomerNames.filter(name => !stories.some(story => story.name === name)).map((name, index) => ({name, approved:false, logo:null, previewProperty: [property6, property7, property8][index]}))
export const logoCustomers = [...stories, ...additionalCustomers].filter(customer => customer.approved || preview)
