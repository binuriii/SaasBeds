export const hero = {
  firstLine: "Know what's paid,",
  secondLine: "what's owed and what's refunded",

  rotatingLines: [
    "what's owed and what's refunded",
    'with every payment tracked',
    'with clear outstanding balances',
    'with full financial visibility'
  ],

  description:
    'Every payment, balance and refund is tracked against its booking in LKR and USD. The dashboard flags payments needing attention, and reports show collections and outstanding amounts by guest, operator or channel.',

  primaryText: 'Book a demo',
  primaryHref: 'https://saasbeds.com/book-a-demo/',

  secondaryText: 'See pricing',
  secondaryHref: 'https://saasbeds.com/pricing/'
}


export const paymentsFaq = {
  title: 'Frequently Asked Questions',

  description:
    'Everything you need to know about SaaSBeds Payment Management.',

  items: [
    {
      id: 'payments-1',
      question: 'How do hotels accept online payments?',
      answer:
        'Through a payment gateway connected to the booking engine, so guests can pay a deposit or the full amount when they book. The SaaSBeds payment gateway is pending confirmation.'
    },
    {
      id: 'payments-2',
      question: 'Which payment gateways work in Sri Lanka?',
      answer:
        'The list of payment gateways supported by SaaSBeds is pending confirmation.'
    },
    {
      id: 'payments-3',
      question: 'Can I take a deposit when a guest books?',
      answer:
        'Online deposit settings are pending confirmation.'
    },
    {
      id: 'payments-4',
      question: 'How do I track outstanding balances?',
      answer:
        'The dashboard flags payments needing attention, and the Outstanding Payment report lists every balance.'
    },
    {
      id: 'payments-5',
      question: 'Can I record payments in USD and LKR?',
      answer:
        'Yes. Payments and balances are tracked in both currencies.'
    },
    {
      id: 'payments-6',
      question: 'How are refunds handled?',
      answer:
        'Record the refund against the booking; it appears in the Refund report.'
    },
    {
      id: 'payments-7',
      question: 'Can tour operators be invoiced?',
      answer:
        'Operator bookings show revenue and outstanding balances in the Tour Operator Panel. Invoicing functionality is pending confirmation.'
    },
    {
      id: 'payments-8',
      question: 'Do restaurant charges go on the guest bill?',
      answer:
        "Yes. POS room charges post to the guest's folio."
    },
    {
      id: 'payments-9',
      question: 'How do I set up taxes?',
      answer:
        'Taxes are configured in Administration.'
    },
    {
      id: 'payments-10',
      question: 'Is online payment secure?',
      answer:
        'Payment gateway security and PCI compliance details are pending confirmation.'
    }
  ]
}


export const seo = {
  title: 'Hotel Payment Management | SaaSBeds',

  description:
    'Track payments, outstanding balances and refunds per booking in LKR and USD, with payment collection and refund reports.',

  path: '/features/hotel-payment-gateway/'
}