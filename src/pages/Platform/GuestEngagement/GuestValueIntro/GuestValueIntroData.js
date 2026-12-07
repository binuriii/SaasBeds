import resortImage from '../../../../assets/Platform/GuestEngagement/GuestResortExperience.webp'

// Optional fallback assets. Missing files will not cause Vite import errors.
const local = import.meta.glob('../../../../assets/Platform/GuestEngagement/*.{webp,png,jpg,jpeg,avif}', {
  eager: true, query: '?url', import: 'default'
})
const findImage = name => Object.entries(local).find(([path]) => path.endsWith('/' + name))?.[1] || ''
const reception = findImage('GuestReception.webp')
const escape = findImage('GuestEscape.webp')
const offerFallback = findImage('GuestOfferFallback.webp') || escape

export const intro = {
  title: 'Make every stay worth remembering',
  description: 'Keep guest contacts and every stay together, recognise returning guests and give them a reason to book direct again.',
  label: 'Know your guests', note: 'One profile. Every stay.'
}
export const returnStay = { title: 'Give guests a reason to return', description: 'See who comes back with the Repeat Guest report, and use offers and packages to win the next stay.', label: 'Build lasting connections', tags: ['Guest history', 'Repeat guests', 'Offers'] }
// Each photograph has its own URL. Replace src with any direct image URL.
export const images = {
  resort: {
    src: resortImage,
    alt: 'Guests relaxing beside a luxury resort infinity pool'
  },
  detail: {
    src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2900&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    fallback: reception,
    alt: 'Hotel employee at the reception desk',
    source: 'https://unsplash.com/photos/a-woman-standing-at-a-reception-desk-in-a-hotel-7ryf0M7O-sE'
  },
  feature: {
    src: 'https://images.unsplash.com/photo-1646319571820-6ef8025f1297?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    fallback: escape,
    alt: 'Tropical garden pool with flowering plants',
    source: 'https://unsplash.com/photos/resort-pool-with-tropical-plants-and-bamboo-hut-ukNY4w5K_PE'
  },
  guestHistory: {
    src: 'https://images.unsplash.com/photo-1683650904081-78afc08950cb?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    fallback: reception,
    alt: 'Warm hotel room, representing previous stays'
  },
  returnStay: {
    src: 'https://images.unsplash.com/photo-1656168330478-e04c9ecce834?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    fallback: escape,
    alt: 'Infinity pool overlooking a tropical ocean',
    source: 'https://unsplash.com/photos/infinity-pool-overlooking-a-tropical-ocean-with-palm-trees-V6-R6UEg7jc'
  },
  guestOffers: {
    src: 'https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4?q=80&w=927&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3Dhttps://images.unsplash.com/photo-1770232274485-b35ee5092cbe?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    fallback: offerFallback,
    alt: 'Luxury resort pool, representing a future holiday offer'
  }
}
// The label and background change together; each URL is independent.
export const returnSlides = [
  { id: 'history', label: returnStay.tags[0], image: images.guestHistory },
  { id: 'repeat', label: returnStay.tags[1], image: images.returnStay },
  { id: 'offers', label: returnStay.tags[2], image: images.guestOffers }
]
export function fallbackPhoto(event, url) {
  const img = event.currentTarget
  if (url && img.getAttribute('src') !== url) img.setAttribute('src', url)
}
