export const hero = {
  firstLine: 'OTA prices that react daily,',
  secondLine: 'direct rates that stay steady',

  rotatingLines: [
    'direct rates that stay steady',
    'rates that adapt to demand',
    'bookings that stay connected',
    'channels that work together'
  ],

  description:
    'SaaSBeds keeps your OTA prices in their own CM Rate table, separate from your seasonal direct rates. Change prices day by day, update a whole range at once, and see every OTA booking arrive on the same calendar as your direct guests.',

  primaryText: 'Book a demo',
  primaryHref: 'https://saasbeds.com/book-a-demo/',

  secondaryText: 'See pricing',
  secondaryHref: 'https://saasbeds.com/pricing/'
}


export const channelManagerFaq = {
  title: 'Frequently Asked Questions',

  description:
    'Everything you need to know about SaaSBeds Channel Manager.',

  items: [
    {
      id: 'channel-manager-1',
      question: 'Why are OTA rates separate from direct rates?',
      answer:
        'Direct rates usually follow seasons, while OTA prices change with demand day to day. Keeping them in two tables means you can move OTA prices without disturbing the rates on your website and front desk.'
    },
    {
      id: 'channel-manager-2',
      question: 'Which channels are supported?',
      answer:
        'Channels include Booking.com, Agoda, Expedia and Airbnb. The complete list of supported channels is pending confirmation.'
    },
    {
      id: 'channel-manager-3',
      question: 'Can I update many dates at once?',
      answer:
        'Yes. Select a range in the rate calendar and bulk-update it.'
    },
    {
      id: 'channel-manager-4',
      question: 'What is a channel manager in a hotel?',
      answer:
        "A tool that connects your hotel to OTAs such as Booking.com and Agoda. It sends rates and availability to each channel and brings bookings back, so you don't update each extranet by hand."
    },
    {
      id: 'channel-manager-5',
      question: 'How does a hotel channel manager work?',
      answer:
        'You map your rooms to each OTA once. After that, prices and availability set in SaaSBeds go out to every channel, and OTA bookings arrive in the OTA register and on the calendar.'
    },
    {
      id: 'channel-manager-6',
      question: 'Does a channel manager prevent overbooking?',
      answer:
        "It reduces the risk by keeping every channel's bookings on one calendar and updating availability as bookings arrive."
    },
    {
      id: 'channel-manager-7',
      question: 'How much does a channel manager cost?',
      answer:
        'SaaSBeds has a Channel Manager package and a Booking Engine with Channel Manager package, priced by number of rooms. See the Pricing page for more details.'
    },
    {
      id: 'channel-manager-8',
      question: 'What is a split stay?',
      answer:
        "A booking where a guest's stay is split across rooms or rate plans. SaaSBeds shows split stays in the OTA register."
    },
    {
      id: 'channel-manager-9',
      question: 'What is rate parity?',
      answer:
        'Keeping your room price the same across OTAs and your own website. Separate CM Rate and Rate Manager tables let you decide where prices differ and where they match.'
    },
    {
      id: 'channel-manager-10',
      question: 'Do I still need OTA extranets?',
      answer:
        'Day-to-day rates and bookings run through SaaSBeds. You may still use extranets for reviews, photos and promotions.'
    }
  ]
}