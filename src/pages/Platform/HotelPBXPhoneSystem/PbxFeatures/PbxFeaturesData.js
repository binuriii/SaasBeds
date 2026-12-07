import { images } from '../PbxValueIntro/PbxValueIntroData.js'
// All extension numbers, durations, statuses and call counts are fictional UI examples.
export const heading = {title:'Everything your hotel phone system needs',description:'Automated routing, room extensions, voicemail, forwarding and real-time call tracking.'}
export const profiles = {title:'Automated call routing',description:'Calls reach reception, reservations or the restaurant without a switchboard.',people:[
  {name:'Reception',initials:'RE',email:'Incoming guest request',stays:1,tone:'#d5efdd',last:'100'},
  {name:'Reservations',initials:'RS',email:'Incoming booking enquiry',stays:2,tone:'#dce5f7',last:'101'},
  {name:'Restaurant',initials:'FB',email:'Incoming restaurant enquiry',stays:3,tone:'#f7dce3',last:'102'}
]}
export const repeat = {title:'Multi-extension support',description:'An extension for every room and department.',items:[{name:'Guest rooms',count:12,extension:'201–212'},{name:'Front desk',count:2,extension:'100–101'},{name:'Restaurant',count:1,extension:'102'}]}
export const history = {title:'Real-time call tracking',description:'See call activity as it happens.',items:[{date:'10:42 AM',name:'Room 204 → Reception',nights:'Connected'},{date:'10:43 AM',name:'Outside → Reservations',nights:'Incoming'},{date:'10:44 AM',name:'Room 208 → Restaurant',nights:'Ended'}]}
export const notifications = {title:'Voicemail and call forwarding',description:'Keep booking enquiries within reach.',items:[{label:'Booking enquiry',text:'Example call forwarded to another number.',recipient:'Reservations · Ext. 101'},{label:'Voicemail',text:'Example message left by a caller.',recipient:'Reception · Ext. 100'}],steps:['Incoming','Forward / voicemail','Routed']}
export const offers = {title:'3CX phone system',description:'A business phone system supporting extensions, voicemail and call routing. Confirm SaaSBeds integration details.',items:[{name:'Room and department extensions',label:'3CX capability overview',image:images.hospitality},{name:'Voicemail and call routing',label:'3CX capability overview',image:images.feature}]}
