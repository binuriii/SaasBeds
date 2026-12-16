import { createRouter, createWebHistory } from 'vue-router'

// =========================================
// HOME
// =========================================

import Home from './pages/Home/Home.vue'

// =========================================
// PLATFORM
// =========================================

import PlatformOverview from './pages/Platform/PlatformOverview/PlatformOverview.vue'
import PropertyManagementSystem from './pages/Platform/PropertyManagementSystem/PropertyManagementSystem.vue'
import AllFeatures from './pages/Platform/AllFeatures/AllFeatures.vue'
import HouseKeeping from './pages/Platform/HouseKeeping/HouseKeeping.vue'
import NightAudit from './pages/Platform/NightAudit/NightAudit.vue'
import InventoryProcurement from './pages/Platform/InventoryProcurement/InventoryProcurement.vue'
import RestaurantPOS from './pages/Platform/RestaurantPOS/RestaurantPOS.vue'
import FoodOrderingSystem from './pages/Platform/FoodOrderingSystem/FoodOrderingSystem.vue'
import MobileAppForHoteliers from './pages/Platform/MobileAppForHoteliers/MobileAppForHoteliers.vue'
import ChannelManager from './pages/Platform/ChannelManager/ChannelManager.vue'
import BookingEngine from './pages/Platform/BookingEngine/BookingEngine.vue'
import TourOperatorPanel from './pages/Platform/TourOperatorPanel/TourOperatorPanel.vue'
import FreeHotelWebsite from './pages/Platform/FreeHotelWebsite/FreeHotelWebsite.vue'
import HRM from './pages/Platform/HRM/HRM.vue'
import GuestEngagement from './pages/Platform/GuestEngagement/GuestEngagement.vue'

// =========================================
// RESOURCES
// =========================================

import ResourcesOverview from './pages/Resources/ResourcesOverview/ResourcesOverview.vue'
import Integrations from './pages/Resources/Integrations/Integrations.vue'
import IntegrationDetails from './pages/Resources/Integrations/IntegrationDetails/IntegrationDetails.vue'
import Glossary from './pages/Resources/Glossary/Glossary.vue'
import ProductUpdates from './pages/Resources/ProductUpdates/ProductUpdates.vue'
import CustomerStories from './pages/Resources/CustomerStories/CustomerStories.vue'

// =========================================
// BLOG
// =========================================

import Blog from './pages/Resources/Blog/Blog.vue'
import BlogArticle from './pages/Resources/Blog/BlogArticle/BlogArticle.vue'

// =========================================
// GUIDES & EBOOKS
// =========================================

import Guides from './pages/Resources/Guides/Guides.vue'
import GuideDetails from './pages/Resources/Guides/GuideDetails/GuideDetails.vue'

// =========================================
// ROUTER
// =========================================

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [

    // =========================================
    // HOME
    // =========================================

    {
      path: '/',
      name: 'home',
      component: Home
    },

    // =========================================
    // PLATFORM OVERVIEW
    // =========================================

    {
      path: '/platform',
      name: 'platform-overview',
      component: PlatformOverview
    },

    {
      path: '/features',
      name: 'all-features',
      component: AllFeatures
    },

    // =========================================
    // PLATFORM FEATURES
    // =========================================

    {
      path: '/features/hotel-property-management-system',
      name: 'hotel-property-management-system',
      component: PropertyManagementSystem
    },

    {
      path: '/features/hotel-housekeeping-software',
      name: 'hotel-housekeeping-software',
      component: HouseKeeping
    },

    {
      path: '/features/hotel-night-audit',
      name: 'hotel-night-audit',
      component: NightAudit
    },

    {
      path: '/features/hotel-inventory-procurement',
      name: 'hotel-inventory-procurement',
      component: InventoryProcurement
    },

    {
      path: '/features/restaurant-pos',
      name: 'restaurant-pos',
      component: RestaurantPOS
    },

    {
      path: '/features/food-ordering-system',
      name: 'food-ordering-system',
      component: FoodOrderingSystem
    },

    {
      path: '/features/hotel-management-app',
      name: 'hotel-management-app',
      component: MobileAppForHoteliers
    },

    {
      path: '/features/hotel-channel-manager',
      name: 'hotel-channel-manager',
      component: ChannelManager
    },

    {
      path: '/features/hotel-booking-engine',
      name: 'hotel-booking-engine',
      component: BookingEngine
    },

    {
      path: '/features/tour-operator-management/',
      name: 'tour-operator-management',
      component: TourOperatorPanel
    },

    {
      path: '/features/hotel-website-builder',
      name: 'free-hotel-website',
      component: FreeHotelWebsite
    },

    {
      path: '/features/hotel-hrm-software',
      name: 'hotel-hrm-software',
      component: HRM
    },

    {
      path: '/features/guest-engagement',
      name: 'guest-engagement',
      component: GuestEngagement
    },

    // =========================================
    // RESOURCES OVERVIEW
    // =========================================

    {
      path: '/resources',
      name: 'resources-overview',
      component: ResourcesOverview,

      meta: {
        title: 'Hotel Management Resources | SaaSBeds',

        description:
          'Guides, articles, customer stories, integrations and help for hotels, resorts and villas using SaaSBeds.',

        canonical: 'https://saasbeds.com/resources/'
      }
    },

    // =========================================
    // BLOG
    // =========================================

    {
      path: '/blog',
      name: 'Blog',
      alias: '/resources/blog',
      component: Blog,

      meta: {
        title: 'Hotel Management Blog | SaaSBeds',

        description:
          'Articles on direct bookings, AI receptionists, restaurant POS, hotel HR and running a profitable property in Sri Lanka.',

        canonical: 'https://saasbeds.com/blog/',

        robots: 'index, follow'
      }
    },

    // INDIVIDUAL BLOG ARTICLES

    {
      path: '/blog/:slug',
      name: 'BlogArticle',
      alias: '/resources/blog/:slug',
      component: BlogArticle
    },

    // =========================================
    // GUIDES & EBOOKS
    // =========================================

    {
      path: '/guides',
      name: 'guides',
      alias: '/resources/guides',
      component: Guides,

      meta: {
        title: 'Free Hotel Guides & Ebooks | SaaSBeds',

        description:
          "Free downloads for hoteliers, including a channel manager buyer's guide and a hotel KPI handbook.",

        canonical: 'https://saasbeds.com/guides/',

        robots: 'index, follow'
      }
    },

    // CHANNEL MANAGER BUYER'S GUIDE

    {
      path: '/guides/channel-manager-buyers-guide',
      name: 'channel-manager-buyers-guide',
      component: GuideDetails,

      alias: '/resources/guides/channel-manager-buyers-guide',

      props: {
        slug: 'channel-manager-buyers-guide'
      },

      meta: {
        title: "Free Channel Manager Buyer's Guide | SaaSBeds",

        description:
          'Compare channel managers with a practical checklist covering OTA connections, ease of use, pricing and support.',

        canonical:
          'https://saasbeds.com/guides/channel-manager-buyers-guide/',

        robots: 'index, follow'
      }
    },

    // HOTEL KPI HANDBOOK

    {
      path: '/guides/hotel-kpi-handbook',
      name: 'hotel-kpi-handbook',
      component: GuideDetails,

      alias: '/resources/guides/hotel-kpi-handbook',

      props: {
        slug: 'hotel-kpi-handbook'
      },

      meta: {
        title: 'Free Hotel KPI Handbook | SaaSBeds',

        description:
          'Learn how to measure occupancy, ADR, RevPAR, revenue by source and cancellation rates with the free hotel KPI handbook.',

        canonical:
          'https://saasbeds.com/guides/hotel-kpi-handbook/',

        robots: 'index, follow'
      }
    },
// =========================================
// CUSTOMER STORIES
// =========================================

{
  path: '/customers/',
  alias: '/resources/customers',
  name: 'customer-stories',
  component: CustomerStories,

  meta: {
    title: 'SaaSBeds Customer Stories | SaaSBeds',

    description:
      'How hotels, resorts and villas in Sri Lanka run their properties with SaaSBeds.',

    canonical: 'https://saasbeds.com/customers/',

    robots: 'index, follow'
  }
},

// =========================================
// INDIVIDUAL CUSTOMER STORIES
// =========================================

{
  path: '/customers/:hotel',
  name: 'customer-story-detail',
  alias: '/resources/customers/:hotel',

  component: () =>
    import('./pages/Resources/CustomerStories/CustomerStoryDetails/CustomerStoryDetails.vue')
},

    // =========================================
    // INTEGRATIONS
    // =========================================

    {
      path: '/integrations',
      name: 'integrations',
      component: Integrations,

      meta: {
        title: 'Channel Manager Integrations & OTA List | SaaSBeds',

        description:
          'The OTAs and tools SaaSBeds connects to, including Booking.com, Agoda, Expedia, Airbnb, 3CX and SappyEats.'
      }
    },

    // BOOKING.COM

    {
      path: '/integrations/booking-com',
      name: 'integration-booking-com',
      component: IntegrationDetails,

      props: {
        channel: 'booking-com'
      },

      meta: {
        title: 'Booking.com Channel Manager Integration | SaaSBeds',

        description:
          'Explore Booking.com connectivity with SaaSBeds, rates and availability, booking sync, setup requirements and channel tips.'
      }
    },

    // AGODA

    {
      path: '/integrations/agoda',
      name: 'integration-agoda',
      component: IntegrationDetails,

      props: {
        channel: 'agoda'
      },

      meta: {
        title: 'Agoda Channel Manager Integration | SaaSBeds',

        description:
          'Explore Agoda connectivity with SaaSBeds, rates and availability, booking sync, setup requirements and channel tips.'
      }
    },

    // EXPEDIA

    {
      path: '/integrations/expedia',
      name: 'integration-expedia',
      component: IntegrationDetails,

      props: {
        channel: 'expedia'
      },

      meta: {
        title: 'Expedia Channel Manager Integration | SaaSBeds',

        description:
          'Explore Expedia connectivity with SaaSBeds, rates and availability, booking sync, setup requirements and channel tips.'
      }
    },

    // AIRBNB

    {
      path: '/integrations/airbnb',
      name: 'integration-airbnb',
      component: IntegrationDetails,

      props: {
        channel: 'airbnb'
      },

      meta: {
        title: 'Airbnb Channel Manager Integration | SaaSBeds',

        description:
          'Explore Airbnb connectivity with SaaSBeds, listing availability, booking sync, setup requirements and channel tips.'
      }
    },

    // =========================================
    // GLOSSARY
    // =========================================

    {
      path: '/glossary',
      name: 'glossary',
      component: Glossary,

      meta: {
        title: 'Hotel Terms Glossary: ADR, RevPAR, OTA, PMS | SaaSBeds',

        description:
          'Plain-language definitions of hotel industry terms, from ADR and RevPAR to channel manager, night audit and rate parity.'
      }
    },

    // =========================================
    // PRODUCT UPDATES
    // =========================================

    {
      path: '/product-updates',
      name: 'product-updates',
      component: ProductUpdates,

      meta: {
        title: 'SaaSBeds Product Updates & Release Notes',

        description:
          'The latest SaaSBeds features and improvements, released month by month.'
      }
    },

    // =========================================
    // FALLBACK — ALWAYS KEEP LAST
    // =========================================

    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ],

  // =========================================
  // SCROLL BEHAVIOUR
  // =========================================

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    if (to.hash) {
      const target = document.getElementById(
        to.hash.slice(1)
      )

      if (target) {
        const reducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches

        return {
          el: target,
          top: 115,
          behavior: reducedMotion ? 'auto' : 'smooth'
        }
      }
    }

    return {
      top: 0
    }
  }
})