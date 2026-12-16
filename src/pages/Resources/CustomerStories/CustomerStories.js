export const seo = {
  title: 'SaaSBeds Customer Stories | SaaSBeds',
  description: 'How hotels, resorts and villas in Sri Lanka run their properties with SaaSBeds.',
  canonical: 'https://saasbeds.com/customers/'
}
export const hero = {
  firstLine: 'Hotels running on', secondLine: 'SaaSBeds',
  rotatingLines: ['SaaSBeds'], description: seo.description,
  primaryText: 'Explore customer stories', primaryHref: '#customer-stories',
  secondaryText: 'Book a demo', secondaryHref: 'https://saasbeds.com/book-a-demo/'
}
export const demoHref = 'https://saasbeds.com/book-a-demo/'
export const contactHref = 'tel:+94112000562'
// Local development shows drafts. Set VITE_CUSTOMER_STORIES_PREVIEW=true only on a private staging build.
export const preview = import.meta.env.DEV || import.meta.env.VITE_CUSTOMER_STORIES_PREVIEW === 'true'
export const customerFaq = {
  title: 'Frequently Asked Questions',
  description: 'Find out more about SaaSBeds customer stories.',
  items: [
    { id:'cs-1', question:'Which hotels use SaaSBeds?', answer:'Customer names are shared here once permission to publish has been confirmed.' },
    { id:'cs-2', question:'Is SaaSBeds used in Sri Lanka?', answer:'Yes, it is built and supported in Sri Lanka.' },
    { id:'cs-3', question:'Does SaaSBeds work for resorts?', answer:'Yes.' },
    { id:'cs-4', question:'Does it work for villas?', answer:'Yes.' },
    { id:'cs-5', question:'What results do hotels see?', answer:'Measured results will be shared in approved customer stories.' },
    { id:'cs-6', question:'Can I speak to a current customer?', answer:'Contact our team to ask whether a customer reference call can be arranged.' },
    { id:'cs-7', question:'How long did customers take to go live?', answer:'Customer-specific go-live timelines will be included when confirmed.' },
    { id:'cs-8', question:'Do customers use the restaurant POS?', answer:'Customer-specific Restaurant POS use will be confirmed in the published stories.' },
    { id:'cs-9', question:'Can my hotel be featured?', answer:'Yes. Contact us.' },
    { id:'cs-10', question:'How do I start?', answer:'Book a demo.' }
  ]
}
