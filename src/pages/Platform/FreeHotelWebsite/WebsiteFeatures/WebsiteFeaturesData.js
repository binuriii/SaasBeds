// Local images bundled by Vite, including GitHub Pages deployments.
import modernImage from '../../../../assets/Platform/FreeHotelWebsite/ThemeModern.webp'

// Reuse your existing photographs when available; missing optional files
// fall back to the generated resort photograph.
const localPhotos = import.meta.glob([
  '../../../../assets/Platform/FreeHotelWebsite/topRight.jpeg',
  '../../../../assets/Platform/FreeHotelWebsite/feature.jpeg'
], { eager: true, query: '?url', import: 'default' })

const findPhoto = name => Object.entries(localPhotos)
  .find(([path]) => path.endsWith('/' + name))?.[1] || modernImage

export const themeImages = {
  coastal: findPhoto('topRight.jpeg'),
  garden: findPhoto('feature.jpeg'),
  modern: modernImage
}

export const heading = { title: 'Everything your hotel website needs', description: 'Themes, guest content, live booking availability, room extras and settings in one connected console.' }
export const themes = { title: 'Themes', description: 'Pick and adjust a theme from the console.', options: [{id:'coastal',label:'Coastal',color:'#b8d6c6'},{id:'garden',label:'Garden',color:'#e6edcb'},{id:'modern',label:'Modern',color:'#dce3f5'}] }
export const content = { title: 'FAQs and reviews', description: 'Manage guest questions and reviews on the site.', questions: [{q:'Where is the hotel located?',a:'Add your property location and directions.'},{q:'What are the check-in times?',a:'Add your property’s arrival and departure details.'},{q:'What facilities are available?',a:'Describe your property’s amenities.'}], review: {title:'Guest reviews',text:'Manage the reviews shown on your website.'} }
export const booking = { title: 'Booking engine built in', description: 'Live availability and rates from SaaSBeds.', rooms:[{name:'Deluxe room',rate:24000},{name:'Garden suite',rate:32000}], dates:'12 – 15 Dec', currency:'LKR' }
export const extras = { title: 'Priced extras', description: 'Offer extras by room during booking.', items:[{id:'transfer',name:'Airport transfer',price:6500,icon:'car'},{id:'spa',name:'Spa treatment',price:8500,icon:'spa'}] }
export const settings = { title: 'Settings in one place', description: 'Update details without a developer.', items:[{label:'Hotel details',value:'Property information'},{label:'Theme',value:'Selected design'},{label:'Guest content',value:'FAQs & reviews'}] }