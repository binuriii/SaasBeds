import {
  releases,
  formatDate
} from '../ProductReleaseNotes/ProductReleaseNotesData.js'

const local = import.meta.glob(
  [
    '/src/assets/Resources/ProductUpdates/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}',
    '/src/assets/Platform/FreeHotelWebsite/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}'
  ],
  { eager: true, query: '?url', import: 'default' }
)

function resolveImage(folder, ...names) {
  for (const name of names) {
    const match = Object.entries(local).find(([path]) =>
      path.startsWith(folder + '/') &&
      path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase() === name.toLowerCase()
    )
    if (match) return match[1]
  }
  return ''
}

const productFolder = '/src/assets/Resources/ProductUpdates'
const websiteFolder = '/src/assets/Platform/FreeHotelWebsite'

function photo(productNames, referenceName, alt) {
  return {
    src: resolveImage(productFolder, ...productNames) ||
      resolveImage(websiteFolder, referenceName),
    alt
  }
}

export const featured = releases[0]

export const releaseDate = featured
  ? formatDate(featured.date)
  : ''

export const intro = {
  title: 'Latest product update',
  label: 'Product updates',
  description: 'Discover the latest features, improvements and fixes across the SaaSBeds platform.',
  note: 'Explore recent changes and see how SaaSBeds continues to improve your everyday hotel operations.',
  button: 'Explore release notes'
}

export const images = {
  detail: photo(['detail', 'ProductUpdate1'], 'detail', 'Hotel operations and guest experience'),
  feature: photo(['feature', 'ProductUpdate2'], 'feature', 'Hospitality property'),
  backdrop: photo(['backdrop'], 'backdrop', ''),
  topRight: photo(['topRight'], 'topRight', ''),
  booking: photo(['booking'], 'Tropical Villa Pool Paradise', '')
}

export const previewItems =
  featured?.id === 'reservation-management'
    ? [
        'Reservation management',
        'Room availability',
        'Front desk overview'
      ]
    : featured
      ? [featured.title, featured.module, featured.tag]
      : []