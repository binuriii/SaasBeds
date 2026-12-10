import { createRouter, createWebHistory } from 'vue-router'

import Home from './pages/Home/Home.vue'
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
import RateManager from './pages/Platform/RateManager/RateManager.vue'
import Payments from './pages/Platform/Payments/Payments.vue'
import ReportsAnalytics from './pages/Platform/ReportsAnalytics/ReportsAnalytics.vue'
import HotelPBXPhoneSystem from './pages/Platform/HotelPBXPhoneSystem/HotelPBXPhoneSystem.vue'
import AIagentsOverview from './pages/AIagents/AIagentsOverview/overview.vue'
import AiReceptionist from './pages/AIagents/AiReceptionist/AiReceptionist.vue'
import AiFrontDeskManager from './pages/AIagents/AiFrontDeskManager/AiFrontDeskManager.vue'
import AboutUs from './pages/AboutUs/AboutUs.vue'
import ContactUs from './pages/ContactUs/ContactUs.vue'
import BookADemo from './pages/BookADemo/BookADemo.vue'
import PartnersAndResellers from './pages/Partners&Resellers/Partners&Resellers.vue'
import Careers from './pages/Careers/Careers.vue'
import NewsAndPress from './pages/News&Press/News&Press.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: "/",
      name: "home",
      component: Home,
    },
    {
      path: "/platform",
      name: "platform-overview",
      component: PlatformOverview,
    },
    {
      path: "/features/hotel-property-management-system",
      name: "hotel-property-management-system",
      component: PropertyManagementSystem,
    },
    {
      path: "/features",
      name: "all-features",
      component: AllFeatures,
    },
    {
      path: "/features/hotel-housekeeping-software",
      name: "hotel-housekeeping-software",
      component: HouseKeeping,
    },
    {
      path: "/features/hotel-night-audit",
      name: "hotel-night-audit",
      component: NightAudit,
    },
    {
      path: "/features/hotel-inventory-procurement",
      name: "hotel-inventory-procurement",
      component: InventoryProcurement,
    },
    {
      path: "/features/restaurant-pos",
      name: "restaurant-pos",
      component: RestaurantPOS,
    },
    {
      path: "/features/food-ordering-system",
      name: "food-ordering-system",
      component: FoodOrderingSystem,
    },
    {
      path: "/features/hotel-management-app",
      name: "hotel-management-app",
      component: MobileAppForHoteliers,
    },
    {
      path: "/features/hotel-channel-manager",
      name: "hotel-channel-manager",
      component: ChannelManager,
    },
    {
      path: "/features/hotel-booking-engine",
      name: "hotel-booking-engine",
      component: BookingEngine,
    },
    {
      path: "/features/tour-operator-management/",
      name: "tour-operator-management",
      component: TourOperatorPanel,
    },
    {
      path: "/features/hotel-website-builder",
      name: "free-hotel-website",
      component: FreeHotelWebsite,
    },
    {
      path: "/features/hotel-hrm-software",
      name: "hotel-hrm-software",
      component: HRM,
    },

    {
      path: "/features/guest-engagement",
      name: "guest-engagement",
      component: GuestEngagement,
    },

    {
      path: "/features/hotel-pbx-phone-system/",
      name: "hotel-pbx-phone-system",
      component: HotelPBXPhoneSystem,
    },

    {
      path: "/features/hotel-rate-management",
      name: "hotel-rate-management",
      component: RateManager,
    },

    {
      path: "/features/hotel-payment-gateway",
      name: "hotel-payment-gateway",
      component: Payments,
    },

    {
      path: "/features/hotel-reports-analytics",
      name: "hotel-reports-analytics",
      component: ReportsAnalytics,
    },
    {
      path: "/solutions/hotels",
      name: "hotels",
      component: Hotels,
    },
    {
      path: "/solutions/resorts",
      name: "resorts",
      component: Resorts,
    },
    {
      path: "/solutions/villas",
      name: "villas",
      component: Villas,
    },
    
    {
      path: '/ai',
      name: 'ai-agents-overview',
      component: AIagentsOverview
    },

    {
      path: '/features/ai-receptionist',
      name: 'ai-receptionist',
      component: AiReceptionist
    },

    {
      path: '/features/ai-front-desk-manager',
      name: 'ai-front-desk-manager',
      component: AiFrontDeskManager
    },

    {
      path: '/about',
      alias: '/about-us',
      name: 'about',
      component: AboutUs
    },

    {
      path: '/contact',
      alias: '/contact-us',
      name: 'contact',
      component: ContactUs
    },

    {
      path: '/demo',
      alias: '/book-a-demo',
      name: 'book-a-demo',
      component: BookADemo
    },

    {
      path: '/partners',
      alias: '/partners-and-resellers',
      name: 'partners',
      component: PartnersAndResellers
    },

    {
      path: '/careers',
      name: 'careers',
      component: Careers
    },

    {
      path: '/press',
      alias: ['/news', '/news-and-press'],
      name: 'press',
      component: NewsAndPress
    },
    





















    {
      path: "/:pathMatch(.*)*",
      redirect: "/",
    },
  ],

  scrollBehavior: () => ({ top: 0 }),
});
