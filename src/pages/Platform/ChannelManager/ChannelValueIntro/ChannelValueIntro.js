// Local images from src/assets/Platform/ChannelManager
const local = import.meta.glob(
  '../../../../assets/Platform/ChannelManager/*.{png,jpg,jpeg,webp,avif,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
)

const isRemote = (v) =>
  /^(https?:)?\/\//i.test(v) || /^(data|blob):/i.test(v)

const resolveImage = (value) => {
  if (!value) return ''

  if (isRemote(value)) return value

  if (value.startsWith('/')) {
    return `${import.meta.env.BASE_URL}${value.slice(1)}`
  }

  const name = value.split('/').pop()

  return local[
    `../../../../assets/Platform/ChannelManager/${name}`
  ] || ''
}

export const channelValueIntro = {
  title: 'Sell on every channel without losing control',

  note: 'Manage daily OTA prices in a dedicatedrate table, bulk-update any date range and receive every OTA booking in one register.',

  image: resolveImage('ValueIntroMain.jpg'),

  alt: 'Hotel channel manager and OTA distribution'
}

export const channelFeatures = [
  {
    id: '01',
    title: 'Two rate tables',
    description:
      'Direct rates stay stable by season while OTA prices respond to demand.',
    image: resolveImage('ValueIntro1.jpg'),
    alt: 'Direct and OTA rate tables'
  },
  {
    id: '02',
    title: 'No double bookings',
    description:
      'OTA bookings land on the same front desk calendar as everything else.',
    image: resolveImage('ValueIntro2.jpg'),
    alt: 'Unified front desk calendar'
  },
  {
    id: '03',
    title: 'Know your best channels',
    description:
      'OTA analytics and the OTA Performance report compare channels.',
    image: resolveImage('ValueIntro3.jpg'),
    alt: 'OTA performance report'
  }
]