import phone from '../../../../assets/Platform/HotelPBXPhoneSystem/PbxPhone.avif'
import reception from '../../../../assets/Platform/HotelPBXPhoneSystem/PbxReception.jpg'
import frontDesk from '../../../../assets/Platform/HotelPBXPhoneSystem/PbxFrontDesk.avif'
import office from '../../../../assets/Platform/HotelPBXPhoneSystem/PbxOffice.avif'
import resort from '../../../../assets/Platform/HotelPBXPhoneSystem/PbxResort.webp'
import cutout from '../../../../assets/Platform/HotelPBXPhoneSystem/PbxResortCutout.png'
import room from '../../../../assets/Platform/HotelPBXPhoneSystem/PbxRoom.avif'

// Each src is independently editable. All default assets are local and bundled.
export const images = {
  detail: {src:phone, alt:'Illustration of a hotel desk telephone'},
  feature: {src:reception, alt:'Hotel receptionist at a desk'},
  routing: {src:frontDesk, alt:'Hotel front desk staff at work'},
  extensions: {
  src: room,
  alt: 'Luxury hotel room'
},
  forwarding: {src:office, alt:'Office workspace for handling hotel enquiries'},
  resort: {src:cutout, alt:'Guests relaxing at a tropical resort'},
  hospitality: {src:resort, alt:'Hotel villa and swimming pool'}
}
// Editorial intro derived from the PBX feature list on page 33.
export const intro = {
  title:'Keep every hotel call connected',
  description:'Handle guest requests, internal calls and reservations with a phone system built for hotels.',
  label:'Connected hotel communications', note:'Room and department extensions in one phone system.'
}
export const returnStay = {
  title:'The right call, the right team',
  description:'Route calls to reception, reservations or the restaurant, with voicemail and call forwarding for booking enquiries.',
  label:'Hotel PBX phone system', tags:['Call routing','Extensions','Forwarding']
}
export const returnSlides = [
  {id:'routing',label:returnStay.tags[0],image:images.routing},
  {id:'extensions',label:returnStay.tags[1],image:images.extensions},
  {id:'forwarding',label:returnStay.tags[2],image:images.forwarding}
]
export function fallbackPhoto(event,url){
  const img=event.currentTarget
  if(url && img.getAttribute('src')!==url) img.setAttribute('src',url)
}
