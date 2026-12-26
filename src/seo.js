import { nextTick } from 'vue'
import { posts, articlePath } from './pages/Resources/Blog/BlogArticle/BlogArticleData.js'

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

// Agreed page titles and meta descriptions (SaaSBeds Website SEO Instructions, section 10).
// These win over any `seo` export in a page module. Format: path: [title, description]
const AGREED_SEO = {
  '/': [DEFAULT_SEO.title, DEFAULT_SEO.description],
  '/platform': ['All-in-One Hotel Management System | SaaSBeds', 'Run front desk, bookings, channels, restaurant and reports from one all-in-one hotel management system. See how the SaaSBeds modules fit. Book a demo.'],
  '/features': ['Hotel Software Features: Every Module | SaaSBeds', 'Browse all SaaSBeds hotel software features, from front desk and housekeeping to channel manager, booking engine, POS and reports. Book a demo today.'],
  '/pricing': ['Hotel Software Pricing & Price Calculator | SaaSBeds', 'See SaaSBeds hotel software pricing and use the price calculator to estimate the cost for your property and the modules you need. Then book a demo.'],
  '/book-a-demo': ['Book a Hotel Software Demo | SaaSBeds', 'Book a hotel software demo with the SaaSBeds team. See the PMS, channel manager and booking engine working for a property like yours. Pick a time now.'],
  '/demo-thank-you': ['Thank You for Your Demo Request | SaaSBeds', 'Thank you for asking for a SaaSBeds demo. We will check your details and call you to agree a time that suits you.'],

  '/features/hotel-property-management-system': ['Hotel Property Management System (PMS) | SaaSBeds', 'Handle reservations, check-ins, folios and room status in one hotel property management system built for busy front desk teams. Book a SaaSBeds demo.'],
  '/features/hotel-housekeeping-software': ['Hotel Housekeeping Software | SaaSBeds', 'Assign rooms, track cleaning status and keep the front desk informed with hotel housekeeping software connected to your SaaSBeds PMS. Book a demo.'],
  '/features/hotel-night-audit': ['Hotel Night Audit Software | SaaSBeds', 'Close each day with a guided hotel night audit. Check arrivals, payments and room charges step by step before the date rolls over. Book a SaaSBeds demo.'],
  '/features/hotel-inventory-procurement': ['Hotel Inventory & Procurement Software | SaaSBeds', 'Track stock, suppliers and purchasing across your property with hotel inventory and procurement software linked to SaaSBeds operations. Book a demo.'],
  '/features/restaurant-pos': ['Hotel Restaurant POS System | SaaSBeds', 'Take restaurant, bar and room service orders in a hotel restaurant POS system that works with your front desk and guest folios. Book a SaaSBeds demo.'],
  '/features/food-ordering-system': ['Online Food Ordering System for Restaurants | SaaSBeds', 'Take food orders from your own website with an online food ordering system that connects to the SaaSBeds restaurant POS and kitchen. Book a demo today.'],
  '/features/hotel-hrm-software': ['Hotel HR & Payroll Software (HRM) | SaaSBeds', 'Keep staff records and pay in one place with hotel HR and payroll software designed for hospitality teams and connected to SaaSBeds. Book a demo today.'],
  '/features/hotel-management-app': ['Hotel Management Mobile App for Hoteliers | SaaSBeds', 'Check bookings, arrivals and daily performance from your phone with the SaaSBeds hotel management mobile app for owners and managers. Book a demo now.'],
  '/features/hotel-channel-manager': ['Hotel Channel Manager: Sync Rates & OTAs | SaaSBeds', 'Keep rates and availability in sync across Booking.com, Agoda, Expedia and Airbnb with the SaaSBeds hotel channel manager. Avoid overbooking. Book a demo.'],
  '/features/hotel-booking-engine': ['Hotel Booking Engine: Commission-Free | SaaSBeds', 'Take direct reservations on your own website with a commission-free hotel booking engine linked to live rates and availability. Book a SaaSBeds demo.'],
  '/features/hotel-website-builder': ['Free Hotel Website with Booking Engine | SaaSBeds', 'Get a free hotel website included with SaaSBeds, with themes, FAQs and a booking engine built in, all managed from your console. Book a demo today.'],
  '/features/tour-operator-management': ['Tour Operator Management for Hotels | SaaSBeds', 'Handle contracted rates, allotments and partner reservations in one panel with tour operator management for hotels from SaaSBeds. Book a demo today.'],
  '/features/hotel-rate-management': ['Hotel Rate Management, Packages & Offers | SaaSBeds', 'Set seasonal rates by occupancy and meal plan, then add packages and offers with hotel rate management in LKR and USD. Book a SaaSBeds demo today.'],
  '/features/guest-engagement': ['Hotel Guest Engagement Software | SaaSBeds', 'Bring past guests back with hotel guest engagement software: guest profiles, booking history, repeat-guest reports and offers. Book a SaaSBeds demo.'],
  '/features/hotel-payment-gateway': ['Hotel Payment Management & Tracking | SaaSBeds', 'Track payments, balances and refunds for every booking in LKR and USD with hotel payment management built into the SaaSBeds PMS. Book a demo today.'],
  '/features/hotel-reports-analytics': ['Hotel Reporting Software & Analytics | SaaSBeds', 'Compare periods, filter results and export ready-made reports with hotel reporting software that uses your live SaaSBeds data. Book a demo today.'],
  '/features/hotel-pbx-phone-system': ['Hotel PBX Phone System | SaaSBeds', 'Connect guest calls and front desk work with a hotel PBX phone system that fits alongside your SaaSBeds property management system. Book a demo today.'],

  '/ai': ['AI for Hotels: SaaSBeds AI Agents | SaaSBeds', 'See how AI for hotels works in SaaSBeds: built-in chat on your hotel website, booking engine and console that answers questions quickly. Book a demo.'],
  '/features/ai-receptionist': ['AI Receptionist for Hotels | SaaSBeds', 'Ask about rooms, rates and availability in plain language with an AI receptionist for hotels, built into the SaaSBeds console chat. Book a demo now.'],
  '/features/ai-front-desk-manager': ['AI Front Desk Assistant for Hotel Websites | SaaSBeds', 'Answer guest questions day and night with an AI front desk assistant, a built-in chat for your hotel website and booking engine. Book a SaaSBeds demo.'],

  '/solutions/hotels': ['Hotel Management System for Hotels | SaaSBeds', 'Give your independent hotel one hotel management system for the front desk, online channels, direct bookings and restaurant. Book a SaaSBeds demo.'],
  '/solutions/resorts': ['Resort Management Software | SaaSBeds', 'Coordinate rooms, dining, packages, housekeeping and tour operators across your property with SaaSBeds resort management software. Book a demo today.'],
  '/solutions/villas': ['Villa Management Software | SaaSBeds', 'Manage one villa or several with villa management software for direct bookings, online channels, rates and guest details in one login. Book a demo.'],
  '/solutions/boutique-hotels': ['Boutique Hotel Software | SaaSBeds', 'Show your style and win direct bookings with boutique hotel software that joins your website, booking engine and guest profiles. Book a SaaSBeds demo.'],
  '/solutions/guest-houses': ['Guest House & B&B Management Software | SaaSBeds', 'Spend less time on admin with guest house management software for bookings, channels and payments, made for small B&B teams. Book a SaaSBeds demo.'],
  '/solutions/aparthotels': ['Aparthotel Management Software | SaaSBeds', 'Offer hotel-style service in every apartment with aparthotel management software for front desk, rates and housekeeping. Book a SaaSBeds demo today.'],
  '/solutions/serviced-apartments': ['Serviced Apartment Management Software | SaaSBeds', 'Handle long stays, billing and housekeeping in one place with serviced apartment management software from SaaSBeds. Book a demo to see how it works.'],
  '/solutions/multi-property': ['Multi-Property Hotel Software for Groups | SaaSBeds', 'See every hotel in your group from one login with multi-property hotel software for shared reports, stock, staff and operations. Book a SaaSBeds demo.'],
  '/solutions/vacation-rentals': ['Vacation Rental Software | SaaSBeds', 'Manage listings, calendars and direct bookings together with vacation rental software that keeps your online channels in sync. Book a SaaSBeds demo.'],
  '/solutions/holiday-lets': ['Holiday Let Management Software | SaaSBeds', 'Plan seasonal rates, payments and changeover cleaning with holiday let management software for owners and small agencies. Book a SaaSBeds demo today.'],
  '/solutions/urban-rentals': ['City Apartment Rental Software | SaaSBeds', 'Keep city apartments booked and calendars accurate with city apartment rental software for rates, channels and availability. Book a SaaSBeds demo.'],
  '/solutions/outdoor-stays': ['Glamping & Campsite Booking Software | SaaSBeds', 'Take bookings for tents, cabins and pitches with glamping and campsite booking software, seasonal rates and your own website. Book a SaaSBeds demo.'],
  '/solutions/home-rentals': ['Home Rental Management Software | SaaSBeds', 'Rent out your home with less effort using home rental management software for bookings, channels and calendars on your phone. Book a SaaSBeds demo.'],
  '/solutions/rental-property-management': ['Rental Property Management Software | SaaSBeds', 'Oversee a full rental portfolio from one login with rental property management software for units, channels and clear reports. Book a SaaSBeds demo.'],
  '/solutions/real-estate-property-management': ['Real Estate Property Management Software | SaaSBeds', 'Keep units, stays and payments organised with real estate property management software for teams who rent out property. Book a SaaSBeds demo today.'],
  '/solutions/first-hotel-pms': ["What Is a Hotel PMS? A Beginner's Guide | SaaSBeds", 'What is a hotel PMS and do you need one? Read a plain-language guide to front desk software, channel managers and booking engines, then book a demo.'],
  '/solutions/switch-hotel-software': ['Switch Hotel PMS: Move to SaaSBeds Easily | SaaSBeds', 'Planning to switch hotel PMS? See how moving your rooms, rates and bookings to SaaSBeds works, and what support your team will get. Book a demo today.'],
  '/onboarding': ['Hotel Software Onboarding & Training | SaaSBeds', 'Learn how hotel software onboarding works at SaaSBeds, from setting up rooms and rates to training your team before you go live. Book a demo today.'],
  '/services/hotel-website-design': ['Hotel Website Design in Sri Lanka | SaaSBeds', 'Get custom hotel website design in Sri Lanka, planned around your brand, your photos and direct bookings from your own site. Book a demo to begin.'],
  '/services/hotel-digital-marketing': ['Hotel Digital Marketing in Sri Lanka | SaaSBeds', 'Reach more guests and grow direct bookings with hotel digital marketing in Sri Lanka, covering search, social media and email. Book a demo to begin.'],

  '/resources': ['Hotel Management Resources & Guides | SaaSBeds', 'Find hotel management resources in one place: articles, free guides, a glossary, customer stories and product updates from SaaSBeds. Start reading.'],
  '/blog': ['Hotel Management Blog: Tips for Hoteliers | SaaSBeds', 'Read the SaaSBeds hotel management blog for practical tips on direct bookings, pricing, guest experience and daily operations. Explore the articles.'],
  '/guides': ['Free Hotel Guides & Ebooks | SaaSBeds', 'Download free hotel guides and ebooks from SaaSBeds on channel managers, hotel KPIs and running a more profitable property. Get your free copy today.'],
  '/glossary': ['Hotel Glossary: ADR, RevPAR, OTA & PMS | SaaSBeds', 'Look up ADR, RevPAR, OTA, PMS and other industry terms in the SaaSBeds hotel glossary, explained in plain language for hoteliers. Browse the terms.'],
  '/customers': ['Customer Stories & Case Studies | SaaSBeds', 'Read SaaSBeds customer stories and see how hotels, resorts and villas use the platform for bookings and daily operations. Then book your own demo.'],
  '/integrations': ['Channel Manager OTA List & Integrations | SaaSBeds', 'See the SaaSBeds channel manager OTA list and integrations, including Booking.com, Agoda, Expedia and Airbnb. Check your channels, then book a demo.'],
  '/product-updates': ['Product Updates & Release Notes | SaaSBeds', 'Follow SaaSBeds product updates and release notes to see new features and improvements across the hotel platform. Read what changed most recently.'],

  '/about-us': ['About SaaSBeds: Hotel Technology from Sri Lanka', 'Learn about SaaSBeds, the team behind hotel technology from Sri Lanka for hotels, resorts and villas, and how we work. Contact us or book a demo.'],
  '/contact-us': ['Contact SaaSBeds: Phone, Email & Offices', 'Contact SaaSBeds by phone or email, or find our offices in Sri Lanka and the USA. Ask about hotel software, support or pricing, or book a demo today.'],
  '/partners': ['Hotel Software Reseller & Partner Programme | SaaSBeds', 'Join the SaaSBeds hotel software reseller programme and offer a complete hotel platform to your own clients. See how it works and get in touch today.'],
  '/careers': ['Careers at SaaSBeds', 'Explore careers at SaaSBeds and help build software that hotels rely on every day. See open roles in engineering, sales and support, and apply today.'],
  '/news': ['News & Press | SaaSBeds', 'Read SaaSBeds news and press, including company announcements and product milestones. Find the latest stories and contact our team for media requests.'],

  '/privacy-policy': ['Privacy Policy | SaaSBeds', 'Read the SaaSBeds privacy policy to see what personal information we collect, why we use it, who we share it with and how to ask for a change or copy.'],
  '/cookie-policy': ['Cookie Policy | SaaSBeds', 'Read the SaaSBeds cookie policy to see which cookies this website uses, what each one does, how long it lasts and how to accept or reject analytics.'],
}

// Pages not on the agreed list keep the `export const seo` from their own module.
// Page modules use either `path` or `url` for their address, so accept both.
const pageModules = import.meta.glob('./pages/**/*.js', { eager: true })
const seoByPath = new Map()

for (const mod of Object.values(pageModules)) {
  const address = mod?.seo?.path || mod?.seo?.url
  if (address && mod.seo.title) {
    seoByPath.set(normalizePath(address), mod.seo)
  }
}

for (const post of posts) {
  seoByPath.set(normalizePath(articlePath(post)), { title: `${post.title} | SaaSBeds`, description: post.description })
}

for (const [path, [title, description]] of Object.entries(AGREED_SEO)) {
  seoByPath.set(path, { title, description })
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

// Many page components set document.title themselves when they mount, and put the
// old title back when they unmount. Applying again after the update keeps the agreed one.
let latest = 0
export function applyRouteSeo(to) {
  const call = ++latest
  writeSeo(to)
  if (!seoByPath.has(normalizePath(to.path))) return
  nextTick(() => {
    if (call === latest) writeSeo(to)
  })
}

function writeSeo(to) {
  const normalized = normalizePath(to.path)
  const meta = seoByPath.get(normalized) || DEFAULT_SEO
  const title = meta.title || DEFAULT_SEO.title
  const description = meta.description || DEFAULT_SEO.description
  // Every canonical URL ends in a slash, matching the sitemap.
  const canonicalUrl = `${SITE_URL}${normalized === '/' ? '/' : `${normalized}/`}`

  document.title = title
  upsertMeta('name', 'description', description)
  upsertCanonical(canonicalUrl)

  upsertMeta('property', 'og:title', title)
  upsertMeta('property', 'og:description', description)
  upsertMeta('property', 'og:url', canonicalUrl)

  upsertMeta('name', 'twitter:title', title)
  upsertMeta('name', 'twitter:description', description)
}
