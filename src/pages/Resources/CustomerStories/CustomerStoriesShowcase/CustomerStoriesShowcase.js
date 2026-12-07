// ==========================================
// TEMPORARY HOTEL IMAGES
// ==========================================

const unsplash = (id) => {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`
}

const images = {

  luxuryHotel: unsplash(
    'photo-1566073771259-6a8506099945'
  ),

  hotelPool: unsplash(
    'photo-1571896349842-33c89424de2d'
  ),

  hotelRoom: unsplash(
    'photo-1611892440504-42a792e24d32'
  ),

  resort: unsplash(
    'photo-1542314831-068cd1dbfeeb'
  ),

  boutiqueHotel: unsplash(
    'photo-1564501049412-61c2a3083791'
  ),

  beachResort: unsplash(
    'photo-1571003123894-1f0594d2b5d9'
  ),

  villa: unsplash(
    'photo-1613490493576-7fde63acd811'
  ),

  hotelInterior: unsplash(
    'photo-1618773928121-c32242e63f39'
  ),

  hotelExterior: unsplash(
    'photo-1551882547-ff40c63fe5fa'
  )

}


// ==========================================
// SECTION CONTENT
// ==========================================

export const showcaseIntro = {

  title:
    'Real properties. Real customer stories.',

 

}


// ==========================================
// CUSTOMER APPROVAL
// ==========================================

export const customersApproved = false


// ==========================================
// CUSTOMER STORIES
// ==========================================

const stories = [

  // ========================================
  // 01 — GRAND KANDYAN
  // ========================================

  {
    id: 'grand-kandyan',

    slug: 'grand-kandyan',

    name: 'Grand Kandyan',

    location: 'Kandy, Sri Lanka',

    type: 'Hotel',

    image: images.luxuryHotel,

    headline:
      'A more connected hotel experience.',

    description:
      'SaaSBeds connects reservations, front office and housekeeping, simplifying daily operations and enhancing guest experiences.',

    solutions: [
      'Property Management System',
      'Front Office',
      'Reservations',
      'Housekeeping',
      'Reports & Analytics'
    ],

    metric: {
      value: '35%',

      label:
        'Reduction in administrative time'
    },

    quote:
      'One connected platform makes everyday hotel operations simpler and gives teams more time to focus on their guests.',

    quoteAuthor: '',

    photos: [
      images.luxuryHotel,
      images.hotelRoom,
      images.hotelPool
    ],

    isDemo: true
  },


  // ========================================
  // 02 — WIJAYA LEISURE
  // ========================================

  {
    id: 'wijaya-leisure',

    slug: 'wijaya-leisure',

    name: 'Wijaya Leisure',

    location: 'Sri Lanka',

    type: 'Hospitality property',

    image: images.boutiqueHotel,

    headline:
      'Less administration. More hospitality.',

    description:
      'SaaSBeds centralises bookings, guest profiles and financial reporting, reducing administrative work and improving efficiency.',

    solutions: [
      'Property Management System',
      'Reservation Management',
      'Guest Profiles',
      'Financial Reporting'
    ],

    metric: {
      value: '2 hrs',

      label:
        'Saved on daily administrative tasks'
    },

    quote:
      'Simplifying everyday operations means having more time for what matters most — hospitality.',

    quoteAuthor: '',

    photos: [
      images.boutiqueHotel,
      images.hotelInterior,
      images.hotelExterior
    ],

    isDemo: true
  },


  // ========================================
  // 03 — COCO BAY UNAWATUNA
  // ========================================

  {
    id: 'coco-bay-unawatuna',

    slug: 'coco-bay-unawatuna',

    name: 'Coco Bay Unawatuna',

    location: 'Unawatuna, Sri Lanka',

    type: 'Beach resort',

    image: images.beachResort,

    headline:
      'More time for memorable guest experiences.',

    description:
      'SaaSBeds connects resort operations, from reservations to restaurant management, creating a seamless guest experience.',

    solutions: [
      'Front Office',
      'Reservation Management',
      'Housekeeping',
      'Restaurant POS',
      'Guest Management'
    ],

    metric: {
      value: '40%',

      label:
        'Improvement in check-in efficiency'
    },

    quote:
      'Connected operations help hospitality teams create a more relaxed and memorable experience for every guest.',

    quoteAuthor: '',

    photos: [
      images.beachResort,
      images.hotelPool,
      images.hotelRoom
    ],

    isDemo: true
  },


  // ========================================
  // 04 — HOTEL TREE OF LIFE
  // ========================================

  {
    id: 'hotel-tree-of-life',

    slug: 'hotel-tree-of-life',

    name: 'Hotel Tree of Life',

    location: 'Kandy, Sri Lanka',

    type: 'Nature resort',

    image: images.resort,

    headline:
      'Technology that feels naturally connected.',

    description:
      'SaaSBeds simplifies reservations, housekeeping and reporting, helping teams focus on personalised hospitality.',

    solutions: [
      'Property Management System',
      'Housekeeping',
      'Reservations',
      'Reports & Analytics'
    ],

    metric: {
      value: '30%',

      label:
        'Reduction in manual operational tasks'
    },

    quote:
      'When everyday operations work together seamlessly, teams can focus on creating a welcoming environment for their guests.',

    quoteAuthor: '',

    photos: [
      images.resort,
      images.villa,
      images.hotelInterior
    ],

    isDemo: true
  },


  // ========================================
  // 05 — SIGIRIYA VANANTHARA
  // ========================================

  {
    id: 'sigiriya-vananthara',

    slug: 'sigiriya-vananthara',

    name: 'Sigiriya Vananthara',

    location: 'Sigiriya, Sri Lanka',

    type: 'Hospitality property',

    image: images.villa,

    headline:
      'Simpler operations. Exceptional stays.',

    description:
      'SaaSBeds streamlines property management and daily operations, allowing teams to focus on exceptional guest experiences.',

    solutions: [
      'Reservation Management',
      'Front Office',
      'Guest Management',
      'Financial Reporting'
    ],

    metric: {
      value: '25%',

      label:
        'Improvement in operational efficiency'
    },

    quote:
      'Simpler property management creates more opportunities to deliver exceptional hospitality.',

    quoteAuthor: '',

    photos: [
      images.villa,
      images.hotelExterior,
      images.hotelRoom
    ],

    isDemo: true
  }

]


// ==========================================
// EXPORT CUSTOMER STORIES
// ==========================================

export const customerStories = import.meta.env.DEV
  ? stories
  : customersApproved
    ? stories.filter(story => !story.isDemo)
    : []