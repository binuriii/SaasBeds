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
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ],

  scrollBehavior: () => ({ top: 0 })
})
