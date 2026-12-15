/* =========================================
   SECTION INTRODUCTION
========================================= */

export const directory = {
  title: 'The language of hospitality.',

  description:
    'Explore essential hotel terms and discover how they relate to your everyday operations.',

  placeholder: 'Search a hotel term...'
}

/* =========================================
   RELATED FEATURES
========================================= */

const feature = (name, slug) => ({
  name,
  href: '/features/' + slug
})

const reports = feature(
  'Reports & Analytics',
  'hotel-reports-analytics'
)

const rates = feature(
  'Rate Manager',
  'hotel-rate-manager'
)

const pms = feature(
  'Property Management System',
  'hotel-property-management-system'
)

const channels = feature(
  'Channel Manager',
  'hotel-channel-manager'
)

const booking = feature(
  'Booking Engine',
  'hotel-booking-engine'
)

const tours = feature(
  'Tour Operator Panel',
  'tour-operator-panel'
)

const audit = feature(
  'Night Audit',
  'hotel-night-audit'
)

/* =========================================
   GLOSSARY TERMS
========================================= */

export const terms = [

  // A

  {
    id: 'adr',

    term: 'ADR',

    fullName: 'Average Daily Rate',

    definition:
      'ADR measures the average room revenue earned per room sold. Divide total room revenue by the number of rooms sold during the period.',

    feature: reports
  },

  // B

  {
    id: 'meal-plans',

    term: 'BB / HB / FB',

    fullName: 'Meal plans',

    definition:
      'BB means bed and breakfast, HB means half board and FB means full board. Half board includes breakfast and another meal, while full board includes breakfast, lunch and dinner.',

    feature: rates
  },

  {
    id: 'booking-engine',

    term: 'Booking engine',

    fullName: 'Direct reservations',

    definition:
      'A booking engine lets guests reserve rooms directly through a hotel website. It displays available rooms, rates and booking options.',

    feature: booking
  },

  // C

  {
    id: 'channel-manager',

    term: 'Channel manager',

    fullName: 'Online distribution',

    definition:
      'A channel manager connects a hotel’s room rates and availability with online booking channels. It helps keep inventory and reservations synchronised.',

    feature: channels
  },

  {
    id: 'check-in-check-out',

    term: 'Check-in / check-out',

    fullName: 'Guest arrivals and departures',

    definition:
      'Check-in records a guest’s arrival and assigns their accommodation. Check-out completes the stay, including settling the guest’s bill.',

    feature: pms
  },

  // D

  {
    id: 'dmc',

    term: 'DMC',

    fullName: 'Destination Management Company',

    definition:
      'A DMC organises local travel services such as accommodation, transport and activities. Hotels may work with DMCs to arrange stays for groups and travellers.',

    feature: tours
  },

  // F

  {
    id: 'folio',

    term: 'Folio',

    fullName: 'Guest account',

    definition:
      'A folio is a record of a guest’s room charges, additional expenses, payments and adjustments. It is used to prepare the final bill at check-out.',

    feature: pms
  },

  // N

  {
    id: 'night-audit',

    term: 'Night audit',

    fullName: 'Daily financial reconciliation',

    definition:
      'Night audit is the process of checking and reconciling a hotel’s daily transactions. It closes the business day and prepares records for the next one.',

    feature: audit
  },

  {
    id: 'no-show',

    term: 'No-show',

    fullName: 'Unfulfilled reservation',

    definition:
      'A no-show is a guest who makes a reservation but does not arrive or cancel. The property may charge a fee depending on its booking policy.',

    feature: pms
  },

  // O

  {
    id: 'occupancy',

    term: 'Occupancy',

    fullName: 'Room occupancy rate',

    definition:
      'Occupancy measures the percentage of available rooms that are occupied. Divide occupied rooms by available rooms and multiply by 100.',

    feature: reports
  },

  {
    id: 'ota',

    term: 'OTA',

    fullName: 'Online Travel Agency',

    definition:
      'An OTA is an online platform where travellers can search for and book accommodation. Booking.com, Agoda and Expedia are examples.',

    feature: channels
  },

  // P

  {
    id: 'pms',

    term: 'PMS',

    fullName: 'Property Management System',

    definition:
      'A PMS is software that helps hotels manage reservations, rooms, guest records and daily operations. It gives property teams a central place to manage their work.',

    feature: pms
  },

  // R

  {
    id: 'rack-rate',

    term: 'Rack rate',

    fullName: 'Standard room price',

    definition:
      'The rack rate is a hotel’s standard, undiscounted room price. It provides a reference before promotions, negotiated rates or other discounts are applied.',

    feature: rates
  },

  {
    id: 'rate-parity',

    term: 'Rate parity',

    fullName: 'Consistent channel pricing',

    definition:
      'Rate parity means offering the same room price across channels for equivalent booking conditions. It helps maintain consistency between direct bookings and third-party platforms.',

    feature: channels
  },

  {
    id: 'revpar',

    term: 'RevPAR',

    fullName: 'Revenue Per Available Room',

    definition:
      'RevPAR measures room revenue across all available rooms, including unsold rooms. Divide total room revenue by available rooms to calculate it.',

    feature: reports
  },

  // S

  {
    id: 'split-stay',

    term: 'Split stay',

    fullName: 'Stay across multiple rooms',

    definition:
      'A split stay divides a guest’s visit between different rooms or booking segments. It allows accommodation to be arranged when the same room is not available for the entire stay.',

    feature: pms
  },

  // T

  {
    id: 'tour-operator',

    term: 'Tour operator',

    fullName: 'Travel package organiser',

    definition:
      'A tour operator arranges travel packages that can include accommodation, transport and activities. Hotels may work with tour operators to secure individual and group bookings.',

    feature: tours
  },

  // W

  {
    id: 'walk-in',

    term: 'Walk-in',

    fullName: 'Guest without a reservation',

    definition:
      'A walk-in guest arrives at a property without an advance booking. The front desk checks room availability and creates a reservation if a room is available.',

    feature: pms
  }
]

/* =========================================
   ALPHABET
========================================= */

export const alphabet =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')