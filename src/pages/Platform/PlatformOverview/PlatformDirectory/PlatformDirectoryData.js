import chefImg from '../../../../assets/PlatformOverview/chef.avif'

const feature = (name, slug) => ({
  name,
  href: `/features/${slug}`
})

export const directoryHeading = {
  title: 'Every department, one console',
  description:
    'Explore the connected areas of SaaSBeds, from the daily front desk to property-wide reporting and administration.'
}

export const moduleImage = {
  src: chefImg,
  alt: 'SaaSBeds HRM and Restaurant POS'
}

export const featureGroups = [
  {
    id: 'operations',
    title: 'Overview & daily operations',
    features: [
      feature('Property dashboard', 'hotel-property-management-system'),
      feature('OTA analytics', 'hotel-reports-analytics'),
      feature('Front desk calendar', 'hotel-property-management-system'),
      feature('Bookings', 'hotel-property-management-system'),
      feature('OTA bookings', 'hotel-channel-manager'),
      feature('POS orders', 'restaurant-pos'),
      feature('Housekeeping', 'hotel-housekeeping'),
      feature('Night audit', 'hotel-night-audit')
    ]
  },
  {
    id: 'distribution',
    title: 'Rooms & rates',
    features: [
      feature('Room manager', 'hotel-property-management-system'),
      feature('Rate Manager', 'hotel-rate-manager'),
      feature('CM Rate', 'hotel-channel-manager'),
      feature('Inventory & procurement', 'hotel-inventory-procurement')
    ]
  },
  {
    id: 'ai',
    title: 'Add-on modules',
    features: [
      feature('SaaSBeds HRM', 'hotel-hrm'),
      feature('SaaSBeds Restaurant POS', 'restaurant-pos')
    ]
  },
  {
    id: 'administration',
    title: 'Administration',
    features: [
      feature('Activity & login logs', 'activity-login-logs'),
      feature('Currencies', 'currencies'),
      feature('Taxes', 'taxes'),
      feature('Bank details', 'bank-details'),
      feature('Themes', 'themes'),
      feature('Email settings', 'email-settings'),
      feature('Booking notifications', 'booking-notifications')
    ]
  },
  {
    id: 'revenue',
    title: 'Guests, sales & insights',
    features: [
      feature('Customers', 'hotel-guest-engagement'),
      feature('Offers & packages', 'hotel-packages-offers'),
      feature('Tour operators', 'tour-operator-panel'),
      feature('Hotel website', 'free-hotel-website'),
      feature('Reports dashboard', 'hotel-reports-analytics'),
      feature('27 ready-made reports', 'hotel-reports-analytics')
    ]
  }
]