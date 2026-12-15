import { createRouter, createWebHistory } from 'vue-router'

import Home from './pages/Home/Home.vue'
import PlatformOverview from './pages/Platform/PlatformOverview/PlatformOverview.vue'
import PropertyManagementSystem from './pages/Platform/PropertyManagementSystem/PropertyManagementSystem.vue'
import AllFeatures from './pages/Platform/AllFeatures/AllFeatures.vue'
import HouseKeeping from './pages/Platform/HouseKeeping/HouseKeeping.vue'
import NightAudit from './pages/Platform/NightAudit/NightAudit.vue'
import InventoryProcurement from './pages/Platform/InventoryProcurement/InventoryProcurement.vue'
import RestaurantPOS from './pages/Platform/RestaurantPOS/RestaurantPOS.vue'
import ResourcesOverview from './pages/Resources/ResourcesOverview/ResourcesOverview.vue'
import Integrations from './pages/Resources/Integrations/Integrations.vue'
import IntegrationDetails from './pages/Resources/Integrations/IntegrationDetails/IntegrationDetails.vue'
import Glossary from './pages/Resources/Glossary/Glossary.vue'
import ProductUpdates from './pages/Resources/ProductUpdates/ProductUpdates.vue'
import CustomerStories from './pages/Resources/CustomerStories/CustomerStories.vue'
import FoodOrderingSystem from './pages/Platform/FoodOrderingSystem/FoodOrderingSystem.vue'
import MobileAppForHoteliers from './pages/Platform/MobileAppForHoteliers/MobileAppForHoteliers.vue'
import ChannelManager from './pages/Platform/ChannelManager/ChannelManager.vue'
import BookingEngine from './pages/Platform/BookingEngine/BookingEngine.vue'
import TourOperatorPanel from './pages/Platform/TourOperatorPanel/TourOperatorPanel.vue'
import { tourOperatorFaq } from './pages/Platform/TourOperatorPanel/TourOperatorPanel.js'
import FreeHotelWebsite from './pages/Platform/FreeHotelWebsite/FreeHotelWebsite.vue'
import HRM from './pages/Platform/HRM/HRM.vue'
import GuestEngagement from './pages/Platform/GuestEngagement/GuestEngagement.vue' 

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/platform',
      name: 'platform-overview',
      component: PlatformOverview
    },
        {
      path: '/features/hotel-property-management-system',
      name: 'hotel-property-management-system',
      component: PropertyManagementSystem
    },
    {
      path: '/features',
      name: 'all-features',
      component: AllFeatures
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

    {
      path: '/customers/',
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

    // =========================================
    // BOOKING.COM
    // =========================================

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

    // =========================================
    // AGODA
    // =========================================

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

    // =========================================
    // EXPEDIA
    // =========================================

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

    // =========================================
    // AIRBNB
    // =========================================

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
    
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ],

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

    return { top: 0 }
  }
})
