export const terms = [
  {
    "id": "adr",
    "term": "ADR",
    "meaning": "Average daily rate",
    "category": "Revenue",
    "definition": "Average daily rate is room revenue divided by the number of rooms sold. It shows the average room revenue earned per sold room.",
    "feature": "Property Management System",
    "href": "/features/hotel-property-management-system"
  },
  {
    "id": "bb-hb-fb",
    "term": "BB/HB/FB",
    "meaning": "Meal plans",
    "category": "Operations",
    "definition": "BB is bed and breakfast, HB is half board (breakfast and one other meal), and FB is full board (breakfast, lunch and dinner). These abbreviations tell guests which meals are included in their room rate.",
    "feature": "Booking Engine",
    "href": "/features/hotel-booking-engine"
  },
  {
    "id": "booking-engine",
    "term": "Booking engine",
    "meaning": "Direct reservations",
    "category": "Distribution",
    "definition": "A booking engine lets guests check room availability and reserve accommodation online. It enables direct bookings through a hotel’s own website.",
    "feature": "Booking Engine",
    "href": "/features/hotel-booking-engine"
  },
  {
    "id": "channel-manager",
    "term": "Channel manager",
    "meaning": "Online distribution",
    "category": "Distribution",
    "definition": "A channel manager distributes room rates and availability to online booking channels. It brings reservations from connected channels back into the hotel system.",
    "feature": "Channel Manager",
    "href": "/features/hotel-channel-manager"
  },
  {
    "id": "check-in-check-out",
    "term": "Check-in/check-out",
    "meaning": "Guest arrivals and departures",
    "category": "Operations",
    "definition": "Check-in records a guest’s arrival and assigns their stay, while check-out records their departure. These steps help the front desk manage rooms and guest bills.",
    "feature": "Property Management System",
    "href": "/features/hotel-property-management-system"
  },
  {
    "id": "dmc",
    "term": "DMC",
    "meaning": "Destination management company",
    "category": "Distribution",
    "definition": "A destination management company organises local travel services for visitors and travel partners. It can arrange accommodation, transfers and activities for groups or individual travellers.",
    "feature": "Tour Operator Panel",
    "href": "/features/tour-operator-management/"
  },
  {
    "id": "folio",
    "term": "Folio",
    "meaning": "Guest bill",
    "category": "Operations",
    "definition": "A folio is a guest’s bill listing room charges and other charges during a stay. It also records payments and the balance due.",
    "feature": "Property Management System",
    "href": "/features/hotel-property-management-system"
  },
  {
    "id": "night-audit",
    "term": "Night audit",
    "meaning": "Daily close",
    "category": "Operations",
    "definition": "The night audit is the daily review and close of a hotel’s accounts. It checks arrivals, departures and charges before the system moves to the next business date.",
    "feature": "Night Audit",
    "href": "/features/hotel-night-audit"
  },
  {
    "id": "no-show",
    "term": "No-show",
    "meaning": "Unarrived reservation",
    "category": "Operations",
    "definition": "A no-show is a guest who has booked but does not arrive or cancel the reservation. The hotel reviews the booking and applies its no-show policy.",
    "feature": "Night Audit",
    "href": "/features/hotel-night-audit"
  },
  {
    "id": "occupancy",
    "term": "Occupancy",
    "meaning": "Rooms sold as a percentage",
    "category": "Revenue",
    "definition": "Occupancy measures the percentage of available rooms that are sold over a period. Divide rooms sold by rooms available and multiply by 100.",
    "feature": "Property Management System",
    "href": "/features/hotel-property-management-system"
  },
  {
    "id": "ota",
    "term": "OTA",
    "meaning": "Online travel agency",
    "category": "Distribution",
    "definition": "An online travel agency is a website or service where travellers can book accommodation. Booking.com, Agoda and Expedia are examples of OTAs.",
    "feature": "Channel Manager",
    "href": "/features/hotel-channel-manager"
  },
  {
    "id": "pms",
    "term": "PMS",
    "meaning": "Property management system",
    "category": "Operations",
    "definition": "A property management system manages a hotel’s day-to-day operations. It connects tasks such as reservations, room assignments, check-in, check-out and billing.",
    "feature": "Property Management System",
    "href": "/features/hotel-property-management-system"
  },
  {
    "id": "rack-rate",
    "term": "Rack rate",
    "meaning": "Standard room price",
    "category": "Revenue",
    "definition": "The rack rate is a hotel’s standard, undiscounted room price. It serves as a reference for offers, packages and negotiated rates.",
    "feature": "Property Management System",
    "href": "/features/hotel-property-management-system"
  },
  {
    "id": "rate-parity",
    "term": "Rate parity",
    "meaning": "Consistent channel pricing",
    "category": "Distribution",
    "definition": "Rate parity means offering the same price across booking channels for comparable room and booking conditions. Hotels monitor parity when managing their distribution rates.",
    "feature": "Channel Manager",
    "href": "/features/hotel-channel-manager"
  },
  {
    "id": "revpar",
    "term": "RevPAR",
    "meaning": "Revenue per available room",
    "category": "Revenue",
    "definition": "RevPAR is room revenue divided by the total number of available rooms. It can also be calculated by multiplying ADR by occupancy expressed as a decimal.",
    "feature": "Property Management System",
    "href": "/features/hotel-property-management-system"
  },
  {
    "id": "split-stay",
    "term": "Split stay",
    "meaning": "Reservation across rooms or stay segments",
    "category": "Operations",
    "definition": "A split stay divides a guest’s visit into separate room or reservation segments. This may happen when a guest changes room type during the same visit.",
    "feature": "Property Management System",
    "href": "/features/hotel-property-management-system"
  },
  {
    "id": "tour-operator",
    "term": "Tour operator",
    "meaning": "Travel packages",
    "category": "Distribution",
    "definition": "A tour operator puts travel services such as accommodation and transport together into packages. Hotels can work with tour operators to receive reservations from these packages.",
    "feature": "Tour Operator Panel",
    "href": "/features/tour-operator-management/"
  },
  {
    "id": "walk-in",
    "term": "Walk-in",
    "meaning": "Guest without a reservation",
    "category": "Operations",
    "definition": "A walk-in is a guest who arrives at a hotel without an advance booking. The front desk checks availability and creates a reservation if a suitable room is available.",
    "feature": "Property Management System",
    "href": "/features/hotel-property-management-system"
  }
]

export const directoryHeading = {
  title: 'Hotel glossary, A–Z',
  description: 'Find the meaning of everyday hotel terms.'
}

export const categories = [
  { name: 'Revenue', tone: 'blue' },
  { name: 'Distribution', tone: 'lime' },
  { name: 'Operations', tone: 'pink' }
]
