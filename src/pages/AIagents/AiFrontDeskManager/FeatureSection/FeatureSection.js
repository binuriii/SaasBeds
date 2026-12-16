export const featuresHeading = {
  title: 'Built around your property and booking engine',
  description:
    'Answer guest questions around the clock using your live SaaSBeds rooms, rates, and policies—then hand off ready-to-book stays directly to checkout.'
}

export const propertyKnowledge = {
  title: 'Knows your property.',
  text: 'Answers from your rooms, facilities and policies.',
  pill: 'Live property data',
  steps: [
    { label: 'Rooms & suites', who: 'Beds, occupancy & views', time: 'Synced', status: 'Done' },
    { label: 'Facilities & dining', who: 'Pool, spa & restaurant hours', time: 'Synced', status: 'Done' },
    { label: 'Property policies', who: 'Check-in, children & cancellation', time: 'Synced', status: 'Done' },
    { label: '24/7 Guest Reply', who: 'Website & booking engine', time: 'Instant', status: 'Open' }
  ]
}

export const liveRates = {
  title: 'Live availability and prices.',
  text: 'Reads rates from SaaSBeds.',
  pill: 'SaaSBeds sync',
  roomTypes: ['Deluxe', 'Ocean Suite', 'Family Villa', 'Standard'],
  mealPlans: ['Room Only', 'Bed & Breakfast', 'Half Board', 'Full Board'],
  items: [
    { name: 'Deluxe Double · 20 Oct', roomType: 'Deluxe', mealPlan: 'Half Board' },
    { name: 'Ocean View Suite · 22 Oct', roomType: 'Ocean Suite', mealPlan: 'Bed & Breakfast' },
    { name: 'Garden Family Villa · 25 Oct', roomType: 'Family Villa', mealPlan: 'Full Board' }
  ]
}

export const bookingGuide = {
  title: 'Guides guests to book.',
  text: 'Hands over to the booking engine.',
  pill: 'Direct booking',
  items: [
    { name: 'Date & Room Match', detail: 'Pre-fills selected dates & room type', history: [45, 68, 60, 85, 92] },
    { name: 'Rate & Meal Selection', detail: 'Applies direct website rate plan', history: [35, 52, 64, 78, 88] },
    { name: 'Booking Engine Handover', detail: '0% OTA commission direct checkout', history: [50, 70, 76, 90, 96] }
  ]
}

export const suggestExtras = {
  title: 'Suggests extras.',
  text: 'Packages, meal plans and transfers.',
  pill: 'Direct upsells',
  from: 'Room stay',
  to: 'Booking engine',
  moved: { item: 'Packages, meal plans & transfers', qty: '3' },
  highlight: {
    item: 'Airport pickup & Half Board upgrade',
    baseLabel: 'Room',
    finalLabel: '+ Extras',
    badge: 'Added direct'
  }
}

export const staffEscalation = {
  title: 'Passes complex requests to staff.',
  text: 'Routes multi-room events, custom itineraries, and special requests straight to your team.',
  pill: 'Smart handover',
  items: [
    { name: 'Standard room & rate Q&A', level: 94, threshold: 40, badge: 'AI handled' },
    { name: 'Custom dietary & late check-in', level: 52, threshold: 40, badge: 'Staff notified' },
    { name: 'Wedding group & buyout inquiry', level: 18, threshold: 40, badge: 'Sent to staff' }
  ]
}