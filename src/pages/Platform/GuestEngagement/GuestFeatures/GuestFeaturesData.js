// Example records, counts and names below are illustrative only.
import escape from '../../../../assets/Platform/GuestEngagement/GuestEscape.webp'
// Independent photos for the two offer slides.
export const offerImages = {
  paradise: {
    src: 'https://images.unsplash.com/photo-1639622831600-13455a4fa3c7?q=80&w=1055&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    fallback: escape,
    alt: 'Resort pool with lounge area and palm trees',
    source: 'https://unsplash.com/photos/resort-swimming-pool-with-lounge-area-and-palm-trees-xJ_BsRfQMTQ'
  },
  escape: {
    src: 'https://images.unsplash.com/photo-1768047845974-a1830dfb186a?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    fallback: escape,
    alt: 'Hotel bedroom overlooking the ocean',
    source: 'https://unsplash.com/photos/a-bedroom-with-a-view-of-the-ocean-AMDFVRlTlAU'
  }
}
export const heading = {title:'Everything you need to bring guests back',description:'Guest profiles, repeat-guest reports, booking history, notifications and offers in one connected console.'}
export const profiles = {title:'Guest profiles',description:'Contacts and full booking history.', people:[
  {name:'Amaya Perera',initials:'AP',email:'amaya@example.com',stays:4,tone:'#d5efdd',last:'12 Oct 2026'},
  {name:'Daniel Silva',initials:'DS',email:'daniel@example.com',stays:2,tone:'#dce5f7',last:'24 Sep 2026'},
  {name:'Maya Fernando',initials:'MF',email:'maya@example.com',stays:3,tone:'#f7dce3',last:'8 Nov 2026'}
]}
export const repeat = {title:'Repeat Guest report',description:'See who comes back and how often.', items:[{name:'Amaya Perera',count:4},{name:'Maya Fernando',count:3},{name:'Daniel Silva',count:2}]}
export const history = {title:'Guest History report',description:'Every stay for every guest.',items:[{date:'12 Oct 2026',name:'Deluxe room',nights:3},{date:'18 Jun 2026',name:'Garden suite',nights:2},{date:'2 Feb 2026',name:'Deluxe room',nights:4}]}
export const notifications = {title:'Booking notifications',description:'Emails sent through your own email settings.',items:[{label:'Booking confirmed',text:'Your reservation is confirmed.',recipient:'amaya@example.com'},{label:'Booking confirmed',text:'Your reservation is confirmed.',recipient:'daniel@example.com'}],steps:['Booking','Email settings','Notification']}
export const offers = {title:'Offers and packages',description:'Reasons for past guests to book direct again.',items:[{name:'Return to paradise',label:'Example returning-guest offer',image:offerImages.paradise},{name:'A relaxing escape',label:'Example stay package',image:offerImages.escape}]}
