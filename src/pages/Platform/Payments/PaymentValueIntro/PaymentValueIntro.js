const local = import.meta.glob(
  '/src/assets/Payments/*.{png,jpg,jpeg,webp,avif,svg,PNG,JPG,JPEG,WEBP,AVIF,SVG}',
  {
    eager: true,
    query: '?url',
    import: 'default'
  }
)

const stem = (value) =>
  value.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()

const resolveImage = (name) => {
  const key = Object.keys(local).find(
    (k) => stem(k) === stem(name)
  )

  if (!key && import.meta.env.DEV) {
    console.warn(`[PaymentValueIntro] Image not found: ${name}`)
  }

  return key ? local[key] : ''
}

export const payValueIntro = {
  title: 'Every payment, accounted for',

  image: resolveImage('PaymentValueIntroMain'),

  alt: 'Hotel payment management with SaaSBeds',

  primaryText: 'Book a demo',
  primaryHref: 'https://saasbeds.com/book-a-demo/'
}

export const payFeatures = [
  {
    id: '01',

    title: 'Every payment tracked',

    description:
      'Track payments, outstanding balances and refunds against each booking in LKR and USD.',

    image: resolveImage('PaymentValueIntro1'),

    alt: 'Booking payments and refunds in LKR and USD'
  },

  {
    id: '02',

    title: 'Payments needing attention',

    description:
      'The dashboard highlights payments that need attention, making it easier to manage outstanding balances.',

    image: resolveImage('PaymentValueIntro2'),

    alt: 'Payment dashboard and outstanding balances'
  },

  {
    id: '03',

    title: 'Clear collection reports',

    description:
      'View collections and outstanding amounts by guest, operator or channel.',

    image: resolveImage('PaymentValueIntro3'),

    alt: 'Hotel payment collection reports'
  }
]