export const featureSectionHeader = {
  eyebrow: 'CONSOLE CAPABILITIES',
  title: 'Everything your AI Receptionist handles inside the console'
}

export const featureCards = [
  {
    id: 'receptionist-mode',
    icon: 'search',
    title: 'Receptionist mode.',
    description:
      'Plain-language availability and rate questions answered from live inventory.',
    statusLabel: 'LIVE PMS INVENTORY',
    widget: {
      badge: 'Live Inventory',
      line1: 'Deluxe Double • Half Board',
      line2: 'LKR 32,000 / $105 • 4 Rooms Left'
    }
  },
  {
    id: 'reservation-drafts',
    icon: 'cursor',
    featured: true,
    title: 'Reservation drafts.',
    description:
      'Subtotal, charges and total prepared for staff to confirm; availability and price are re-checked at confirmation.',
    statusLabel: 'STAFF CONFIRMATION',
    widget: {
      badge: 'Draft #RD-204',
      line1: 'Subtotal LKR 64,000 + Taxes LKR 9,600',
      line2: 'Total LKR 73,600 • Staff Confirm'
    }
  },
  {
    id: 'business-ops-mode',
    icon: 'chart',
    title: 'Business & Ops mode.',
    description:
      'Management questions about performance and operations.',
    statusLabel: 'PERFORMANCE & OPS',
    widget: {
      badge: 'Business & Ops',
      line1: 'Occupancy 86% • ADR $118',
      line2: '14 Arrivals • 11 Departures Today'
    }
  },
  {
    id: 'controlled-access',
    icon: 'shield',
    title: 'Controlled access.',
    description:
      'Works only through approved PMS tools; answers are marked as verified PMS data.',
    statusLabel: 'VERIFIED PMS DATA',
    widget: {
      badge: 'Verified PMS Data',
      line1: 'Approved PMS Tools Only',
      line2: 'Role permissions & logs enforced'
    }
  },
  {
    id: 'on-every-page',
    icon: 'layers',
    title: 'On every page.',
    description:
      'Open it wherever you are in the console.',
    statusLabel: 'CONSOLE-WIDE ACCESS',
    widget: {
      badge: 'Always Available',
      line1: 'Tape Chart • Rate Manager • POS',
      line2: 'One click across the entire console'
    }
  }
]