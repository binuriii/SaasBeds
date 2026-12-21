import heroImage from '../../../../assets/Resources/Glossary/GlossaryPMS.webp'
import reportImage from '../../../../assets/Platform/NightAudit/ValueIntro3.jpg'
import { terms } from '../GlossaryDirectory/GlossaryDirectoryData.js'
export const heading = {title:'Hotel terms in practice',description:'Five essential concepts for running your property with confidence.'}
const term = id => terms.find(item=>item.id===id)
export const cards = [
  {...term('pms'),number:'01',title:'Property management system',copy:'Keep daily hotel operations connected.',image:heroImage},
  {...term('ota'),number:'02',title:'Online travel agencies',copy:'Understand where online reservations come from.',channels:['Booking.com','Agoda','Expedia']},
  {...term('adr'),number:'03',title:'Average daily rate',copy:'Room revenue per room sold.',amount:'18,000',label:'LKR · Example ADR'},
  {...term('occupancy'),number:'04',title:'Occupancy',copy:'The share of available rooms sold.',amount:'70%',stats:[{label:'Available',value:'20'},{label:'Sold',value:'14'},{label:'Unsold',value:'6'}]},
  {...term('revpar'),number:'05',title:'Revenue per available room',copy:'Measure room revenue against available rooms.',image:reportImage,amount:'12,600',label:'LKR · Example RevPAR'}
]
