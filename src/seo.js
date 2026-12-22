const SITE_URL = 'https://saasbeds.com'

const DEFAULT_SEO = {
  title: 'SaaSBeds | Hotel PMS, Booking Engine & Channel Manager',
  description:
    'SaaSBeds is an all-in-one hotel platform: PMS, booking engine, channel manager and hotel website. For hotels, resorts, villas and guesthouses. Book a demo.',
}

const normalizePath = (p) => {
  if (!p || p === '/') return '/'
  return p.endsWith('/') ? p.slice(0, -1) : p
}

// Automatically collect all `export const seo = { title, description, path }` across src/pages
const pageModules = import.meta.glob('./pages/**/*.js', { eager: true })
const seoByPath = new Map()

for (const mod of Object.values(pageModules)) {
  if (mod?.seo?.path && mod?.seo?.title) {
    seoByPath.set(normalizePath(mod.seo.path), mod.seo)
  }
  if (mod?.homeMeta?.title) {
    seoByPath.set('/', {
      title: mod.homeMeta.title,
      description: mod.homeMeta.description || DEFAULT_SEO.description,
      path: '/',
    })
  }
}

// Fallbacks for routes whose page module doesn't export `seo`
const FALLBACK_SEO = {
  '/contact-us': seoByPath.get('/contact') || {
    title: 'Contact SaaSBeds | Sales & Support',
    description: 'Get in touch with SaaSBeds sales and support in Sri Lanka and the USA.',
  },
  '/platform': {
    title: 'All-in-One Hotel Platform Overview | SaaSBeds',
    description:
      'Explore the complete SaaSBeds hospitality platform: PMS, booking engine, channel manager, POS, housekeeping, and AI agents.',
  },
  '/features': {
    title: 'Hotel Software Features | SaaSBeds',
    description:
      'Discover all SaaSBeds features including front desk PMS, housekeeping, channel manager, booking engine, POS, and analytics.',
  },
  '/features/hotel-property-management-system': {
    title: 'Hotel Property Management System (PMS) | SaaSBeds',
    description:
      'Streamline reservations, check-ins, billing, and room operations with the SaaSBeds cloud Hotel PMS.',
  },
  '/features/hotel-housekeeping-software': {
    title: 'Hotel Housekeeping Software | SaaSBeds',
    description:
      'Coordinate room turnover, inspection checklists, and real-time housekeeping status from one dashboard.',
  },
  '/features/hotel-night-audit': {
    title: 'Automated Hotel Night Audit Software | SaaSBeds',
    description:
      'Close the day accurately in minutes with automated room postings, reconciliation, and financial summaries.',
  },
  '/features/restaurant-pos': {
    title: 'Hotel Restaurant POS System | SaaSBeds',
    description:
      'Connect dining, bar, and room-service charges directly to guest folios with SaaSBeds Restaurant POS.',
  },
  '/features/food-ordering-system': {
    title: 'QR & Online Food Ordering System for Hotels | SaaSBeds',
    description:
      'Let guests order room service and dining directly from their phone with instant kitchen and folio sync.',
  },
  '/features/hotel-management-app': {
    title: 'Mobile App for Hoteliers | SaaSBeds',
    description:
      'Manage bookings, check-ins, housekeeping, and daily revenue from anywhere with the SaaSBeds mobile app.',
  },
  '/features/hotel-channel-manager': {
    title: 'Hotel Channel Manager | SaaSBeds',
    description:
      'Sync rates and availability in real time across Booking.com, Agoda, Expedia, Airbnb, and 100+ OTAs.',
  },
  '/features/hotel-booking-engine': {
    title: 'Commission-Free Hotel Booking Engine | SaaSBeds',
    description:
      'Convert website visitors into direct bookings with a fast, mobile-friendly hotel booking engine.',
  },
  '/features/tour-operator-management': {
    title: 'Tour Operator & B2B Allotment Panel | SaaSBeds',
    description:
      'Manage contracted tour operator rates, allotments, and partner bookings effortlessly in SaaSBeds.',
  },
  '/resources': {
    title: 'Hospitality Resources, Guides & Blog | SaaSBeds',
    description:
      'Explore guides, case studies, glossary terms, and hospitality insights from the SaaSBeds team.',
  },
  '/product-updates': {
    title: 'Product Updates & New Releases | SaaSBeds',
    description:
      'See the latest features, improvements, and platform updates released on SaaSBeds.',
  },
}

const upsertMeta = (attr, key, content) => {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

const upsertCanonical = (url) => {
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', url)
}

export function applyRouteSeo(to) {
  const normalized = normalizePath(to.path)
  const meta = seoByPath.get(normalized) || FALLBACK_SEO[normalized] || DEFAULT_SEO
  const title = meta.title || DEFAULT_SEO.title
  const description = meta.description || DEFAULT_SEO.description
  const canonicalUrl = `${SITE_URL}${to.path === '/' ? '/' : to.path}`

  document.title = title
  upsertMeta('name', 'description', description)
  upsertCanonical(canonicalUrl)

  upsertMeta('property', 'og:title', title)
  upsertMeta('property', 'og:description', description)
  upsertMeta('property', 'og:url', canonicalUrl)

  upsertMeta('name', 'twitter:title', title)
  upsertMeta('name', 'twitter:description', description)
}
