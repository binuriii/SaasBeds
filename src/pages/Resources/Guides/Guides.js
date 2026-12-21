import { watchEffect, onBeforeUnmount } from 'vue'

export const seo = {
  title: 'Free Hotel Guides & Ebooks | SaaSBeds',
  description: "Free downloads for hoteliers, including a channel manager buyer's guide and a hotel KPI handbook."
}
export const hero = {
  firstLine: 'Free guides', secondLine: 'for hoteliers',
  rotatingLines: ['for hoteliers', 'for hotel teams', 'for growing properties'],
  description: 'Practical checklists and handbooks to help you choose hotel software and understand your performance.',
  primaryText: 'Explore guides', primaryHref: '#guides-collection'
}
export const guidesFaq = {
  title: 'Frequently asked questions',
  description: 'Everything you need to know about our hotel guides.',
  items: [
    ['Are the guides free?', 'Yes. Both guides are free to download.'],
    ['How do I choose a channel manager?', 'Check OTA connections, ease of use, pricing and support. The buyer’s guide includes a checklist.'],
    ['What are the most important hotel KPIs?', 'Occupancy, ADR, RevPAR, revenue by source and cancellation rate.'],
    ['What is a channel manager buyer’s guide?', 'A checklist of features and questions to compare channel managers.'],
    ['Do I need to give my email?', 'Yes. The download form asks for your name, property and email.'],
    ['Will you send me marketing emails?', 'Marketing emails are optional and require your separate agreement.'],
    ['Are the guides relevant to Sri Lanka?', 'Yes. They include examples relevant to local properties.'],
    ['Can I share the guides with my team?', 'Yes. Share them with your hotel team.'],
    ['Will you add more guides?', 'More guides are planned.'],
    ['Can I get help applying the guide?', 'Book a demo and discuss how to apply the guide to your property.']
  ].map(([question,answer],i)=>({id:`guide-faq-${i+1}`,question,answer}))
}
export function useGuidesSeo(getSeo) {
  const oldTitle = document.title
  let meta = document.querySelector('meta[name="description"]')
  const created = !meta
  if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta) }
  const oldDescription = meta.getAttribute('content')
  const stop = watchEffect(() => { const data = getSeo(); document.title = data.title; meta.setAttribute('content', data.description) })
  onBeforeUnmount(() => { stop(); document.title = oldTitle; if (created) meta.remove(); else if (oldDescription === null) meta.removeAttribute('content'); else meta.setAttribute('content', oldDescription) })
}
