import { createRouter, createWebHistory } from 'vue-router'

import Home from './pages/Home/Home.vue'
import PlatformOverview from './pages/Platform/PlatformOverview/PlatformOverview.vue'
import PropertyManagementSystem from './pages/Platform/PropertyManagementSystem/PropertyManagementSystem.vue'
import AllFeatures from './pages/Platform/AllFeatures/AllFeatures.vue'
import HouseKeeping from './pages/Platform/HouseKeeping/HouseKeeping.vue'
import NightAudit from './pages/Platform/NightAudit/NightAudit.vue'
import InventoryProcurement from './pages/Platform/InventoryProcurement/InventoryProcurement.vue'
import RestaurantPOS from './pages/Platform/RestaurantPOS/RestaurantPOS.vue'
import HRM from './pages/Platform/HRM/HRM.vue'
import FreeHotelWebsite from './pages/Platform/FreeHotelWebsite/FreeHotelWebsite.vue'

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
      path: '/features/hotel-hrm-software',
      alias: '/features/hotel-hrm',
      name: 'hotel-hrm-software',
      component: HRM
    },
    {
      path: '/features/hotel-website-builder/',
      name: 'hotel-website-builder',
      component: FreeHotelWebsite
    },






















    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ],

  scrollBehavior: () => ({ top: 0 })
})
