
import { createRouter, createWebHistory } from 'vue-router'
import { applyRouteSeo } from './seo.js'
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
import HotelPBX from './pages/Platform/HotelPBXPhoneSystem/HotelPBXPhoneSystem.vue'

import AIagentsOverview from './pages/AIagents/AIagentsOverview/overview.vue'
import AiReceptionist from './pages/AIagents/AiReceptionist/AiReceptionist.vue'
import AiFrontDeskManager from './pages/AIagents/AiFrontDeskManager/AiFrontDeskManager.vue'

import Hotels from './pages/Solutions/Hotels/Hotels.vue'
import Resorts from './pages/Solutions/Resorts/Resorts.vue'
import Villas from './pages/Solutions/Villas/Villas.vue'
import BoutiqueHotels from './pages/Solutions/BoutiqueHotels/BoutiqueHotels.vue'
import GuestHouses from './pages/Solutions/GuestHouses/GuestHouses.vue'
import Aparthotels from './pages/Solutions/Aparthotels/Aparthotels.vue'
import ServicedApartments from './pages/Solutions/ServicedApartments/ServicedApartments.vue'
import MultiProperty from './pages/Solutions/MultiProperty/MultiProperty.vue'
import HotelPMS from './pages/Solutions/HotelPMS/HotelPMS.vue'
import FirstHotelPMS from './pages/Solutions/FirstHotelPMS/FirstHotelPMS.vue'
import SwitchHotelSoftware from './pages/Solutions/SwitchHotelSoftware/SwitchHotelSoftware.vue'
import Onboarding from './pages/Solutions/Onboarding/Onboarding.vue'
import VacationRentals from './pages/Solutions/VacationRentals/VacationRentals.vue'
import HolidayLets from './pages/Solutions/HolidayLets/HolidayLets.vue'
import UrbanRentals from './pages/Solutions/UrbanRentals/UrbanRentals.vue'
import OutdoorStays from './pages/Solutions/OutdoorStays/OutdoorStays.vue'
import HomeRentals from './pages/Solutions/HomeRentals/HomeRentals.vue' 
import RentalPropertyManagement from './pages/Solutions/RentalPropertyManagement/RentalPropertyManagement.vue'
import RealEstatePropertyManagement from './pages/Solutions/RealEstatePropertyManagement/RealEstatePropertyManagement.vue'
import HotelWebsiteDesign from "./pages/Solutions/HotelWebsiteDesign/HotelWebsiteDesign.vue";
import HotelDigitalMarketing from "./pages/Solutions/HotelDigitalMarketing/HotelDigitalMarketing.vue";

import Blog from './pages/Resources/Blog/Blog.vue'
import BlogArticle from './pages/Resources/Blog/BlogArticle/BlogArticle.vue'
import CustomerStories from './pages/Resources/CustomerStories/CustomerStories.vue'
import Guides from './pages/Resources/Guides/Guides.vue'
import Integrations from './pages/Resources/Integrations/Integrations.vue'
import HelpCenter from './pages/Resources/HelpCenter/HelpCenter.vue'
import FAQ from "./pages/Resources/FAQ/FAQ.vue";
import ProductUpdates from './pages/Resources/ProductUpdates/ProductUpdates.vue'
import ResourcesOverview from './pages/Resources/ResourcesOverview/ResourcesOverview.vue'
import FeatureRequests from './pages/Resources/FeatureRequests/FeatureRequests.vue'
import AppDownload from './pages/Resources/AppDownload/AppDownload.vue'

import AboutUs from './pages/Company/AboutUs/AboutUs.vue'
import PartnersResellers from './pages/Company/PartnersResellers/PartnersResellers.vue'
import ContactUs from './pages/Company/ContactUs/ContactUs.vue'
import NewsPress from './pages/Company/NewsPress/NewsPress.vue'
import Careers from './pages/Company/Careers/Careers.vue'
import BookDemo from './pages/Company/BookDemo/BookDemo.vue'
import DemoThankYou from './pages/Company/BookDemo/DemoThankYou.vue'
import Pricing from "./pages/Pricing/Pricing.vue";
import PrivacyPolicy from './pages/Legal/PrivacyPolicy.vue'
import CookiePolicy from './pages/Legal/CookiePolicy.vue'

const router = createRouter({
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
      path: '/features',
      name: 'all-features',
      component: AllFeatures
    },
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
      path: '/features/hotel-rate-management',
      name: 'hotel-rate-management',
      component: RateManager
    },
    {
      path: '/features/hotel-payment-gateway',
      name: 'hotel-payment-gateway',
      component: Payments
    },
    {
      path: '/features/hotel-reports-analytics',
      name: 'hotel-reports-analytics',
      component: ReportsAnalytics
    },
    {
      path: '/features/hotel-pbx-phone-system',
      name: 'hotel-pbx',
      component: HotelPBX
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
      path: "/ai",
      name: "ai-agents-overview",
      component: AIagentsOverview,
    },

    {
      path: "/features/ai-receptionist",
      name: "ai-receptionist",
      component: AiReceptionist,
    },

    {
      path: "/features/ai-front-desk-manager",
      name: "ai-front-desk-manager",
      component: AiFrontDeskManager,
    },

    {
      path: '/solutions/hotels',
      name: 'hotels',
      component: Hotels
    },
    {
      path: '/solutions/resorts',
      name: 'resorts',
      component: Resorts
    },
    {
      path: '/solutions/villas',
      name: 'villas',
      component: Villas
    },
    {
      path: '/solutions/boutique-hotels',
      name: 'boutique-hotels',
      component: BoutiqueHotels
    },
    {
      path: '/solutions/guest-houses',
      name: 'guest-houses',
      component: GuestHouses
    },
    {
      path: '/solutions/aparthotels',
      name: 'aparthotels',
      component: Aparthotels
    },
    {
      path: '/solutions/serviced-apartments',
      name: 'serviced-apartments',
      component: ServicedApartments
    },
    {
      path: '/solutions/multi-property',
      name: 'multi-property',
      component: MultiProperty
    },
    {
      path: '/solutions/hotel-pms',
      name: 'hotel-pms',
      component: HotelPMS
    },
    {
      path: '/solutions/first-hotel-pms',
      name: 'first-hotel-pms',
      component: FirstHotelPMS
    },
    {
      path: '/solutions/switch-hotel-software',
      name: 'switch-hotel-software',
      component: SwitchHotelSoftware
    },
    {
      path: '/onboarding',
      name: 'onboarding',
      component: Onboarding
    },
    {
      path: '/solutions/vacation-rentals',
      name: 'vacation-rentals',
      component: VacationRentals
    },
    {
      path: '/solutions/holiday-lets',
      name: 'holiday-lets',
      component: HolidayLets
    },
    {
      path: '/solutions/urban-rentals',
      name: 'urban-rentals',
      component: UrbanRentals
    },
    {
      path: '/solutions/outdoor-stays',
      name: 'outdoor-stays',
      component: OutdoorStays
    },
    {
      path: '/solutions/home-rentals',
      name: 'home-rentals',
      component: HomeRentals
    },
    {
      path: '/solutions/rental-property-management',
      name: 'rental-property-management',
      component: RentalPropertyManagement
    },
    {
      path: '/solutions/real-estate-property-management',
      name: 'real-estate-property-management',
      component: RealEstatePropertyManagement
    },

    {
      path: '/blog/',
      name: 'blog',
      component: Blog,
    },
    {
      path: '/blog/:slug',
      name: 'blog-article',
      component: BlogArticle,
    },
        {
      path: '/customers/',
      name: 'customer-stories',
      component: CustomerStories,
    },

    {
      path: '/guides/',
      name: 'guides',
      component: Guides,
    },
    {
      path: '/integrations/',
      name: 'integrations',
      component: Integrations,
    },

    {
      path: '/help',
      name: 'help-centre',
      component: HelpCenter,
    },

    {
      path: "/faq/",
      name: "faq",
      component: FAQ,
    },
   {
      path: '/product-updates/',
      name: 'product-updates',
      component: ProductUpdates,
    },
     {
      path: '/feature-requests/',
      name: 'feature-requests',
      component: FeatureRequests
    },
    {
      path: '/app/',
      name: 'app-download',
      component: AppDownload
    },

    {
      path: '/resources/',
      name: 'resources-overview',
      component: ResourcesOverview,
    },

    {
      path: '/about-us',
      name: 'about',
      component: AboutUs
    },

     {
      path: '/partners',
      alias: '/partners',
      name: 'partners',
      component: PartnersResellers
    },

    {
      path: '/contact-us',
      name: 'contact',
      component: ContactUs
    },

    {
      path: '/news',
      name: 'press',
      component: NewsPress
    },


    {
      path: '/careers',
      name: 'careers',
      component: Careers
    },

    {
      path: '/book-a-demo',
      name: 'demo',
      component: BookDemo
    },
    {
      path: "/services/hotel-website-design/",
      name: "hotel-website-design",
      component: HotelWebsiteDesign,
    },
    {
      path: "/services/hotel-digital-marketing/",
      name: "hotel-digital-marketing",
      component: HotelDigitalMarketing,
    },
    {
      path: "/pricing",
      alias: "/pricing",
      name: "pricing",
      component: Pricing,
    },

    { path: '/demo-thank-you', name: 'demo-thank-you', component: DemoThankYou },
    { path: '/privacy-policy', name: 'privacy-policy', component: PrivacyPolicy },
    { path: '/cookie-policy', name: 'cookie-policy', component: CookiePolicy },

    // Old addresses. The server should also send a 301 for each of these.
    { path: '/about', redirect: '/about-us/' },
    { path: '/contact', redirect: '/contact-us/' },
    { path: '/press', redirect: '/news/' },
    { path: '/demo', redirect: '/book-a-demo/' },
    { path: '/solutions/onboarding', redirect: '/onboarding/' },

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

    return {
      top: 0
    }
  }
})

router.afterEach((to) => {
  applyRouteSeo(to)
})

export default router
