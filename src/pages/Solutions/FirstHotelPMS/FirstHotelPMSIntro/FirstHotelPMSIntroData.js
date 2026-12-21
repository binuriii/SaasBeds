const local = import.meta.glob(
  '../../../../assets/Solutions/FirstHotelPMS/*.{png,jpg,jpeg,webp,avif,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default'
  }
)

const resolveImage = (name) => {
  const stem = (value) => value.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()
  const key = Object.keys(local).find((k) => stem(k) === stem(name))
  return key ? local[key] : ''
}

export const firstPmsIntro = {
  title: 'What hotel software actually does, explained in plain language',
  image: resolveImage('FirstPMSIntroMain'),
  alt: 'Hotel owner moving from notebooks and spreadsheets to SaaSBeds',
  primaryText: 'Book a demo',
  primaryHref: 'https://saasbeds.com/book-a-demo/'
}

export const firstPmsFeatures = [
  {
    id: '01',
    title: 'What a PMS does',
    description:
      'A Property Management System runs daily operations inside your property: reservations, check-ins, check-outs, room status, guest billing and reports on one shared calendar.',
    image: resolveImage('FirstPMSIntro1'),
    alt: 'Front desk calendar replacing paper notebooks'
  },
  {
    id: '02',
    title: 'What a channel manager & booking engine do',
    description:
      'The channel manager sends live availability and rates to OTAs like Booking.com and Agoda, while the booking engine takes 0% commission bookings on your own website.',
    image: resolveImage('FirstPMSIntro2'),
    alt: 'Channel manager and commission-free website booking engine'
  },
  {
    id: '03',
    title: 'How SaaSBeds sets you up',
    description:
      'You do not need new computers or technical skills. Our team configures your rooms and rates, imports existing bookings, trains your staff and supports you from Colombo.',
    image: resolveImage('FirstPMSIntro3'),
    alt: 'SaaSBeds onboarding and local Colombo support team'
  }
]