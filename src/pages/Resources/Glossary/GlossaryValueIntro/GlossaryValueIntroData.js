// Replace these direct imports with your dedicated Glossary photos if desired.
import mainImage from '../../../../assets/Platform/NightAudit/ValueIntroMain.jpg'
import revenueImage from '../../../../assets/Platform/NightAudit/ValueIntro1.jpg'
import distributionImage from '../../../../assets/Platform/NightAudit/ValueIntro2.jpg'
import operationsImage from '../../../../assets/Platform/NightAudit/ValueIntro3.jpg'
export const valueIntro = {
  title: 'Understand the language of hospitality',
  image: mainImage,
  alt: 'City skyline and hospitality buildings',
  note: 'From room rates to daily operations, understand the terms your hotel team uses every day.'
}
export const features = [
  {id:'01',title:'Revenue and rates',description:'Understand ADR, RevPAR and occupancy.',image:revenueImage,alt:'',hash:'#adr'},
  {id:'02',title:'Bookings and distribution',description:'Know the difference between OTAs, booking engines and channel managers.',image:distributionImage,alt:'',hash:'#channel-manager'},
  {id:'03',title:'Daily hotel operations',description:'Get familiar with PMS, folios and night audit.',image:operationsImage,alt:'',hash:'#pms'}
]
