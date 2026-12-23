import { portalUrl } from './shared.js'

export const seo = {
  title: 'SaaSBeds Feature Requests | Suggest & Vote on Ideas',
  description:
    'Share, discuss and vote on the features you want next in SaaSBeds PMS, channel manager, booking engine, POS and HRM.'
}

export const hero = {
  firstLine: 'Help shape',
  secondLine: 'what we build next',

  rotatingLines: ['what we build next'],

  description:
    'Share an idea, vote for the ones you need, and follow them from first suggestion to release.',

  primaryText: 'Submit an idea',
  primaryHref: portalUrl,

  secondaryText: 'Browse ideas',
  secondaryHref: '#browse-ideas'
}

export const featureRequestsFaq = {
  title: 'Frequently Asked Questions',
  description: 'Everything you need to know about suggesting and voting on SaaSBeds features.',
  items: [
    {
      id: 'requests-1',
      question: 'How do I request a feature in SaaSBeds?',
      answer: 'Open Feature requests from the console Help menu or go to requests.saasbeds.com, search for the idea, then vote or submit a new one.'
    },
    {
      id: 'requests-2',
      question: 'Do I need an account to vote?',
      answer: 'Yes, sign in with your SaaSBeds login. Anyone can browse ideas without one.'
    },
    {
      id: 'requests-3',
      question: 'How do I log in to the feature request portal?',
      answer: 'Open it from the SaaSBeds console and you are signed in automatically.'
    },
    {
      id: 'requests-4',
      question: 'Can my staff submit ideas?',
      answer: 'Yes, if your Super Admin gives their role access.'
    },
    {
      id: 'requests-5',
      question: 'How many votes do I get?',
      answer: 'One vote per idea.'
    },
    {
      id: 'requests-6',
      question: 'How does SaaSBeds decide what to build?',
      answer: 'We look at votes, how many properties an idea helps, and how it fits the product plan.'
    },
    {
      id: 'requests-7',
      question: 'What does "Already possible" mean?',
      answer: 'The feature already exists. The idea links to the help article that shows how.'
    },
    {
      id: 'requests-8',
      question: 'Will I be told when my idea is built?',
      answer: 'Yes, by email and in the console when its status changes.'
    },
    {
      id: 'requests-9',
      question: 'Is there a public roadmap?',
      answer: 'Ideas marked Planned and In progress show what is coming.'
    },
    {
      id: 'requests-10',
      question: 'Can I suggest an integration with another system?',
      answer: 'Yes, choose the Channel Manager & OTAs or Other category.'
    }
  ]
}
