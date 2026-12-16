import { createRouter, createWebHistory } from "vue-router";

import Home from "./pages/Home/Home.vue";
import PlatformOverview from "./pages/Platform/PlatformOverview/PlatformOverview.vue";
import PropertyManagementSystem from "./pages/Platform/PropertyManagementSystem/PropertyManagementSystem.vue";
import AllFeatures from "./pages/Platform/AllFeatures/AllFeatures.vue";
import HouseKeeping from "./pages/Platform/HouseKeeping/HouseKeeping.vue";
import NightAudit from "./pages/Platform/NightAudit/NightAudit.vue";
import InventoryProcurement from "./pages/Platform/InventoryProcurement/InventoryProcurement.vue";
import RestaurantPOS from "./pages/Platform/RestaurantPOS/RestaurantPOS.vue";
import FoodOrderingSystem from "./pages/Platform/FoodOrderingSystem/FoodOrderingSystem.vue";
import MobileAppForHoteliers from "./pages/Platform/MobileAppForHoteliers/MobileAppForHoteliers.vue";
import ChannelManager from "./pages/Platform/ChannelManager/ChannelManager.vue";
import BookingEngine from "./pages/Platform/BookingEngine/BookingEngine.vue";
import TourOperatorPanel from "./pages/Platform/TourOperatorPanel/TourOperatorPanel.vue";
import FreeHotelWebsite from "./pages/Platform/FreeHotelWebsite/FreeHotelWebsite.vue";
import HRM from "./pages/Platform/HRM/HRM.vue";
import GuestEngagement from "./pages/Platform/GuestEngagement/GuestEngagement.vue";
import RateManager from "./pages/Platform/RateManager/RateManager.vue";
import Payments from "./pages/Platform/Payments/Payments.vue";
import ReportsAnalytics from "./pages/Platform/ReportsAnalytics/ReportsAnalytics.vue";
import HotelPBXPhoneSystem from "./pages/Platform/HotelPBXPhoneSystem/HotelPBXPhoneSystem.vue";
import Hotels from "./pages/Solutions/Hotels/Hotels.vue";
import Resorts from "./pages/Solutions/Resorts/Resorts.vue";
import Villas from "./pages/Solutions/Villas/Villas.vue";
import BoutiqueHotels from "./pages/Solutions/BoutiqueHotels/BoutiqueHotels.vue";
import GuestHouses from "./pages/Solutions/GuestHouses/GuestHouses.vue";
import Aparthotels from "./pages/Solutions/Aparthotels/Aparthotels.vue";
import ServicedApartments from "./pages/Solutions/ServicedApartments/ServicedApartments.vue";
import MultiProperty from "./pages/Solutions/MultiProperty/MultiProperty.vue";
import HotelPMS from "./pages/Solutions/HotelPMS/HotelPMS.vue";
import FirstHotelPMS from "./pages/Solutions/FirstHotelPMS/FirstHotelPMS.vue";
import SwitchHotelSoftware from "./pages/Solutions/SwitchHotelSoftware/SwitchHotelSoftware.vue";
import Onboarding from "./pages/Solutions/Onboarding/Onboarding.vue";
import VacationRentals from "./pages/Solutions/VacationRentals/VacationRentals.vue";
import HolidayLets from "./pages/Solutions/HolidayLets/HolidayLets.vue";
import UrbanRentals from "./pages/Solutions/UrbanRentals/UrbanRentals.vue";
import OutdoorStays from "./pages/Solutions/OutdoorStays/OutdoorStays.vue";
import HomeRentals from "./pages/Solutions/HomeRentals/HomeRentals.vue";
import RentalPropertyManagement from "./pages/Solutions/RentalPropertyManagement/RentalPropertyManagement.vue";
import RealEstatePropertyManagement from "./pages/Solutions/RealEstatePropertyManagement/RealEstatePropertyManagement.vue";
import AIagentsOverview from './pages/AIagents/AIagentsOverview/overview.vue'
import AiReceptionist from './pages/AIagents/AiReceptionist/AiReceptionist.vue'
import AiFrontDeskManager from './pages/AIagents/AiFrontDeskManager/AiFrontDeskManager.vue'
import AboutUs from './pages/Company/AboutUs/AboutUs.vue'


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
      path: "/",
      name: "home",
      component: Home,
    },

    // =========================================
    // PLATFORM OVERVIEW
    // =========================================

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

    // =========================================
    // PLATFORM FEATURES
    // =========================================

    {
      path: '/features/hotel-property-management-system',
      name: 'hotel-property-management-system',
      component: PropertyManagementSystem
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
      path: "/solutions/Villas",
      name: "Villas",
      component: Villas,
    },
    {
      path: "/solutions/boutique-hotels",
      name: "boutique-hotels",
      component: BoutiqueHotels,
    },
    {
      path: "/solutions/guest-houses",
      name: "guest-houses",
      component: GuestHouses,
    },
    {
      path: "/solutions/aparthotels",
      name: "aparthotels",
      component: Aparthotels,
    },
    {
      path: "/solutions/serviced-apartments",
      name: "serviced-apartments",
      component: ServicedApartments,
    },
    {
      path: "/solutions/multi-property",
      name: "multi-property",
      component: MultiProperty,
    },
    {
      path: "/solutions/hotel-pms",
      name: "hotel-pms",
      component: HotelPMS,
    },
    {
      path: "/solutions/first-hotel-pms/",
      name: "first-hotel-pms",
      component: FirstHotelPMS,
    },
    {
      path: "/solutions/switch-hotel-software/",
      name: "switch-hotel-software",
      component: SwitchHotelSoftware,
    },
    {
      path: "/solutions/onboarding/",
      name: "onboarding",
      component: Onboarding,
    },
    {
      path: "/solutions/vacation-rentals/",
      name: "vacation-rentals",
      component: VacationRentals,
    },
    {
      path: "/solutions/holiday-lets/",
      name: "holiday-lets",
      component: HolidayLets,
    },
    {
      path: "/solutions/urban-rentals/",
      name: "urban-rentals",
      component: UrbanRentals,
    },
    {
      path: "/solutions/outdoor-stays/",
      name: "outdoor-stays",
      component: OutdoorStays,
    },
    {
      path: "/solutions/home-rentals/",
      name: "home-rentals",
      component: HomeRentals,
    },
    {
      path: "/solutions/rental-property-management/",
      name: "rental-property-management",
      component: RentalPropertyManagement,
    },
    {
      path: "/solutions/real-estate-property-management/",
      name: "real-estate-property-management",
      component: RealEstatePropertyManagement,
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
      path: "/:pathMatch(.*)*",
      redirect: "/",
    },
  ],

  scrollBehavior: () => ({ top: 0 }),
});
