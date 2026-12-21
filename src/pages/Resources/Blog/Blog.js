import { watchEffect, onBeforeUnmount } from 'vue'

export const seo = {
  title: 'Hotel Management Blog | SaaSBeds',
  description: 'Articles on direct bookings, AI receptionists, restaurant POS, hotel HR and running a profitable property in Sri Lanka.'
}
export const hero = {
  firstLine: 'Ideas and how-tos', secondLine: 'for hoteliers',
  rotatingLines: ['for hoteliers', 'for hotel teams', 'for growing properties'],
  description: seo.description,
  primaryText: 'Explore articles', primaryHref: '#blog-library'
}
export const blogFaq = {title: 'Frequently asked questions', description: 'Practical answers to common hotel management questions.', items: [
  {question:'How do I increase hotel bookings?',answer:'Improve your website and booking engine, sell on the right OTAs, and give past guests reasons to book direct. See the direct bookings articles.'},
  {question:'What is a good occupancy rate for a hotel?',answer:'It varies by market and season; many hotels aim for 70% or more over the year.'},
  {question:'How can hotels reduce OTA commission?',answer:'Grow direct bookings with a strong website, member offers and quick replies.'},
  {question:'How is AI changing hotels?',answer:'AI now answers guest questions, drafts bookings and summarises performance.'},
  {question:'What is hotel revenue management?',answer:'Setting prices by demand and channel to earn the most from each room.'},
  {question:'How do I improve hotel reviews?',answer:'Fix recurring complaints, respond to every review and ask happy guests to review.'},
  {question:'How do hotels get repeat guests?',answer:'Remember preferences, follow up after the stay and offer returning-guest rates.'},
  {question:'What does a hotel restaurant POS do?',answer:'Takes orders, sends them to the kitchen and posts bills to rooms.'},
  {question:'How do hotels manage staff schedules?',answer:'With rosters by department and attendance tracking.'},
  {question:'How often is the blog updated?',answer:'The planned publishing schedule is about two new articles a week.'}
].map((item,index)=>({id:`blog-${index+1}`,...item}))}

export function useBlogSeo(getSeo) {
  const oldTitle = document.title
  let meta = document.querySelector('meta[name="description"]')
  const created = !meta
  if (!meta) { meta=document.createElement('meta');meta.name='description';document.head.appendChild(meta) }
  const oldDescription=meta.getAttribute('content')
  const stop=watchEffect(()=>{const seo=getSeo();document.title=seo.title;meta.setAttribute('content',seo.description)})
  onBeforeUnmount(()=>{stop();document.title=oldTitle;if(created)meta.remove();else if(oldDescription===null)meta.removeAttribute('content');else meta.setAttribute('content',oldDescription)})
}
