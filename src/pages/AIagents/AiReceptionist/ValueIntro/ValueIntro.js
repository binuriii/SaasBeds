export const valueIntroData = {
  eyebrow: 'Why Front Desks Love It',
  heading: 'Faster answers at the front desk',
  topCards: [
    {
      id: 'no-searching',
      tone: 'blue-tint',
      title: 'No more searching screens.',
      description: 'Ask a question, get the answer.',
      mockup: {
        headerTitle: 'Live Inventory Lookup',
        status: 'Verified PMS',
        prompt: '"Is there a room on the 20th?"',
        items: [
          {
            label: 'Deluxe Ocean View • BB',
            price: 'LKR 28,500 / $95',
            tag: '3 Left'
          },
          {
            label: 'Superior Double • HB',
            price: 'LKR 34,000 / $112',
            tag: '2 Left'
          }
        ]
      }
    },
    {
      id: 'drafts-not-guesses',
      tone: 'ice-tint',
      title: 'Drafts, not guesses.',
      description:
        'Reservations are drafted from live inventory and confirmed by staff.',
      mockup: {
        badge: 'Draft #RD-108',
        query: '2 Nights • Deluxe Ocean View • HB',
        subtotal: 'LKR 68,000',
        taxes: 'LKR 10,200',
        total: 'LKR 78,200 ($260)',
        note: 'Staff confirms • Rate re-checked'
      }
    }
  ],
  bottomCard: {
    id: 'answers-for-managers',
    title: 'Answers for managers too.',
    description: 'Business & Ops mode covers performance and operations.',
    bullets: [
      'Check live occupancy, ADR and RevPAR in LKR and USD',
      'Review today’s arrivals, departures and pending balances',
      'Spot housekeeping priorities and night audit status fast',
      'Compare direct website, tour operator and OTA performance'
    ],
    consolePreview: {
      modeLabel: 'Business & Ops Mode',
      liveTag: 'Live Console Data',
      question: 'How is occupancy and revenue tracking this week?',
      kpis: [
        { label: 'Occupancy', value: '84%', delta: '+6% vs last wk' },
        { label: 'ADR', value: '$118', delta: 'LKR 35,400' },
        { label: 'RevPAR', value: '$99', delta: 'LKR 29,700' }
      ],
      breakdownTitle: 'Department Snapshot',
      breakdownRows: [
        { name: 'Arrivals / Departures', stat: '14 In • 11 Out' },
        { name: 'Housekeeping Ready', stat: '28 / 32 Clean' },
        { name: 'Direct vs OTA Share', stat: '62% Direct' }
      ]
    }
  }
}