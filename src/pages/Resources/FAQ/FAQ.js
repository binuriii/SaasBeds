
import { watchEffect, onBeforeUnmount } from 'vue'

export const seo = {
  title: 'SaaSBeds FAQs: Pricing, Setup, Features & Support',
  description:
    'Answers to common questions about SaaSBeds hotel software: pricing, setup time, features, OTAs, data and support.'
}

export const hero = {
  firstLine: 'Frequently',
  secondLine: 'asked questions',
  rotatingLines: [
    'asked questions',
    'about SaaSBeds',
    'about hotel software'
  ],
  description:
    'Find answers about SaaSBeds pricing, setup, features, integrations, security and support.'
}

export const faqGroups = [
  {
    id: 'general',
    title: 'General',
    items: [
      ['What is SaaSBeds?', 'SaaSBeds is a cloud hotel management platform with PMS, channel manager, booking engine, POS, HRM and AI agents, built in Sri Lanka.'],
      ['Does SaaSBeds work on mobile?', 'Yes. SaaSBeds works through your mobile browser and the mobile app.'],
      ['Do I need to install anything?', 'No. SaaSBeds runs in your browser, so you can access the platform online.']
    ]
  },
  {
    id: 'pricing',
    title: 'Pricing & Billing',
    items: [
      ['How much does SaaSBeds cost?', 'Pricing depends on the number of rooms and the package you choose. Contact our team for pricing details.'],
      ['Is there a free trial?', 'Free trial availability is pending confirmation. Contact our team for available options.'],
      ['Which currencies are supported?', 'SaaSBeds supports LKR and USD.'],
      ['Can I cancel anytime?', 'Cancellation terms depend on your package and agreement. Contact our team for confirmation.']
    ]
  },
  {
    id: 'setup',
    title: 'Setup & Switching',
    items: [
      ['How long does setup take?', 'Setup time depends on your property size and requirements. The typical setup timeframe is pending confirmation.'],
      ['Can I switch from my current PMS?', 'Yes. Our team helps transfer your room details, rates and future bookings from your existing system.']
    ]
  },
  {
    id: 'features',
    title: 'Features',
    items: [
      ['What features does SaaSBeds offer?', 'SaaSBeds includes PMS, housekeeping, channel management, booking engine, restaurant POS, HRM, reporting and AI agents.'],
      ['Can I manage room rates and availability?', 'Yes. Manage room rates and availability through the Rate Manager and connected booking channels.'],
      ['Can guests book directly through my website?', 'Yes. The booking engine allows guests to check availability and make direct reservations through your website.']
    ]
  },
  {
    id: 'integrations',
    title: 'Integrations',
    items: [
      ['Can SaaSBeds connect with OTAs?', 'Yes. The channel manager connects your property with supported online travel agencies to manage rates and availability.'],
      ['Can I manage multiple booking channels?', 'Yes. Manage your connected booking channels from one central platform.']
    ]
  },
  {
    id: 'security',
    title: 'Security & Data',
    items: [
      ['Is my data safe?', 'Yes. SaaSBeds stores data in the cloud and supports role-based access to help manage access to your property information.']
    ]
  },
  {
    id: 'support',
    title: 'Support',
    items: [
      ['How do I contact SaaSBeds support?', 'Call our support team on 0112 000 562 or visit our Help Centre for guides and assistance.'],
      ['Is training available for new staff?', 'Yes. Staff can use Help Centre guides and onboarding sessions to learn how to use SaaSBeds.']
    ]
  }
]

export const faq = {
  title: 'Frequently Asked Questions',
  description: 'Everything you need to know about SaaSBeds hotel software, pricing, setup and support.',
  items: faqGroups.flatMap((group, groupIndex) =>
    group.items.map(([question, answer], index) => ({
      id: `faq-${groupIndex + 1}-${index + 1}`,
      question,
      answer
    }))
  )
}

export function useGuidesSeo(getSeo) {
  const oldTitle = document.title
  let meta = document.querySelector('meta[name="description"]')
  const created = !meta

  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'description'
    document.head.appendChild(meta)
  }

  const oldDescription = meta.getAttribute('content')

  const stop = watchEffect(() => {
    const data = getSeo()
    document.title = data.title
    meta.setAttribute('content', data.description)
  })

  onBeforeUnmount(() => {
    stop()
    document.title = oldTitle

    if (created) {
      meta.remove()
    } else if (oldDescription === null) {
      meta.removeAttribute('content')
    } else {
      meta.setAttribute('content', oldDescription)
    }
  })
}
