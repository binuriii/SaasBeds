// Photos: src/assets/Company/Stories/  e.g. GrandKandyan1.jpg, GrandKandyan2.jpg, CocoBay1.webp
const local = import.meta.glob('../../../../assets/Company/Stories/*.{png,jpg,jpeg,webp,avif}',
  { eager: true, query: '?url', import: 'default' })

// All photos whose file name starts with the given name, in order
const photos = name => Object.keys(local)
  .filter(path => path.split('/').pop().toLowerCase().startsWith(name.toLowerCase()))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .map(path => local[path])

export const demo = { label: 'Book a demo', href: '/demo/' }

export const intro = {
  title: 'Customer stories',
  description: 'See how properties can bring bookings, operations and teams together.'
}

// SAMPLE CONTENT for layout only. Replace with approved details before publishing.
const story = (id, name, file, data) => ({ id, name, photos: photos(file), ...data })

export const stories = [
  story('grand-kandyan', 'Grand Kandyan', 'GrandKandyan', {
    location: 'Kandy', type: 'City hotel',
    challenge: 'Front desk and restaurant bills were kept apart, so check-out took too long.',
    uses: 'PMS and Restaurant POS',
    result: { number: '30%', label: 'faster check-out' },
    quote: 'Every charge is now on one bill, and guests leave without waiting.',
    person: 'Sample name, Front office manager'
  }),
  story('wijaya-leisure', 'Wijaya Leisure', 'WijayaLeisure', {
    location: 'Sri Lanka', type: 'Leisure property',
    challenge: 'Rates were updated by hand on each booking site, which took hours every week.',
    uses: 'Channel manager and booking engine',
    result: { number: '8 hrs', label: 'saved each week' },
    quote: 'We change a rate once and it updates everywhere we sell.',
    person: 'Sample name, Reservations manager'
  }),
  story('coco-bay-unawatuna', 'Coco Bay Unawatuna', 'CocoBay', {
    location: 'Unawatuna', type: 'Beach hotel',
    challenge: 'Most reservations came through booking sites, and commissions kept rising.',
    uses: 'Booking engine and AI receptionist',
    result: { number: '25%', label: 'more direct bookings' },
    quote: 'Guests get answers at night and book with us directly.',
    person: 'Sample name, General manager'
  })
]