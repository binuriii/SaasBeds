const local = import.meta.glob('../../../../assets/PropertyManagementSystem/*.{png,jpg,jpeg,webp,avif,svg}', { eager:true, query:'?url', import:'default' })
const resolveImage = name => {
  const stem = value => value.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()
  const key = Object.keys(local).find(k => stem(k) === stem(name))
  return key ? local[key] : ''
}
export const pmsValueIntro = {
  title: 'Your front desk, without the paperwork',
  image: resolveImage('PmsValueIntroMain'),
  alt: 'Hotel front desk running on the SaaSBeds PMS',
  primaryText: 'Book a demo', primaryHref:'https://saasbeds.com/book-a-demo/'
}
export const pmsFeatures = [
  { id:'01', title:'One live picture', description:"The property dashboard shows today's arrivals and departures, pending reviews and payments needing attention.", image:resolveImage('PmsValueIntro1'), alt:'Live property dashboard' },
  { id:'02', title:'Fewer mistakes', description:'Every booking from the front desk, website, OTAs and tour operators lands on the same calendar.', image:resolveImage('PmsValueIntro2'), alt:'All booking channels on one calendar' },
  { id:'03', title:'Numbers you trust', description:'Revenue, occupancy, ADR and RevPAR from today to five years, in both currencies.', image:resolveImage('PmsValueIntro3'), alt:'Revenue, occupancy, ADR and RevPAR in LKR and USD' }
]