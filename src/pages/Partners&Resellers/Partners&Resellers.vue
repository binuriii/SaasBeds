<script setup>
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import InnerHero from '../../components/InnerPages/InnerHero.vue'
import CurvedSection from '../../components/InnerPages/CurvedSection.vue'
import FAQ from '../../components/FAQ/FAQ.vue'
import TestimonialsSection from '../../components/InnerPages/TestimonialsSection.vue'
import AppShowcase from '../../components/AppShowcase/AppShowcase.vue'
import {
  seo,
  hero,
  partnerTracksBento,
  partnerTracksData,
  partnerBenefitsBentoIntro,
  partnerBenefitsBentoCards as benefitCards,
  partnerApplicationData,
  partnersFaq
} from './Partners&Resellers.js'
import './Partners&Resellers.css'

const bentoRoot = ref(null)
const benefitsRoot = ref(null)
let bentoObserver = null
let benefitsObserver = null

const rowIcons = [
  'M20 12l-8 8-9-9V3h8l9 9ZM7.5 7.5h.01',
  'M3 18v-8M21 18v-8M3 15h18M5 15V7h14v8',
  'M3 8h18v13H3zM12 8v13M3 12h18M12 8C2 8 5-2 12 8M12 8C22 8 19-2 12 8',
  'M4 7h16l-1.5 12h-13L4 7ZM9 7V5a3 3 0 0 1 6 0v2'
]

const applicationSectionRef = ref(null)
const submitted = ref(false)
const submittedSummary = ref(null)

const form = reactive({
  name: '',
  company: '',
  partnerType: 'Resellers',
  email: '',
  phone: '',
  location: '',
  message: ''
})

const errors = reactive({
  name: '',
  company: '',
  email: '',
  phone: '',
  location: '',
  message: ''
})

const selectTrackAndScroll = (trackId) => {
  form.partnerType = trackId
  submitted.value = false
  if (applicationSectionRef.value) {
    applicationSectionRef.value.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }
}

const validateForm = () => {
  errors.name = form.name.trim() ? '' : 'Please enter your full name.'
  errors.company = form.company.trim()
    ? ''
    : 'Please enter your company or agency name.'

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  errors.email = emailPattern.test(form.email.trim())
    ? ''
    : 'Please enter a valid work email.'

  errors.phone = form.phone.trim() ? '' : 'Please enter your phone number.'
  errors.location = form.location.trim()
    ? ''
    : 'Please enter your city and country.'
  errors.message = form.message.trim()
    ? ''
    : 'Please tell us briefly about your business or properties.'

  return (
    !errors.name &&
    !errors.company &&
    !errors.email &&
    !errors.phone &&
    !errors.location &&
    !errors.message
  )
}

const handleSubmit = () => {
  if (!validateForm()) return

  submittedSummary.value = {
    name: form.name.trim(),
    company: form.company.trim(),
    partnerType: form.partnerType,
    email: form.email.trim(),
    phone: form.phone.trim(),
    location: form.location.trim()
  }
  submitted.value = true
}

const resetForm = () => {
  form.name = ''
  form.company = ''
  form.email = ''
  form.phone = ''
  form.location = ''
  form.message = ''
  submitted.value = false
  submittedSummary.value = null
}

onMounted(() => {
  document.title = seo.title

  let metaDescription = document.querySelector('meta[name="description"]')
  if (!metaDescription) {
    metaDescription = document.createElement('meta')
    metaDescription.setAttribute('name', 'description')
    document.head.appendChild(metaDescription)
  }
  metaDescription.setAttribute('content', seo.description)

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    bentoRoot.value
      ?.querySelectorAll('[data-pr-reveal]')
      .forEach((el) => el.classList.add('is-visible'))
    benefitsRoot.value
      ?.querySelectorAll('[data-reveal]')
      .forEach((el) => el.classList.add('is-visible', 'is-in-view'))
    return
  }

  if (bentoRoot.value) {
    const elements = bentoRoot.value.querySelectorAll('[data-pr-reveal]')
    bentoRoot.value.classList.add('pr-rmf--animated')
    bentoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting)
        })
      },
      { threshold: 0 }
    )
    elements.forEach((el) => bentoObserver.observe(el))
  }

  if (benefitsRoot.value) {
    const cards = benefitsRoot.value.querySelectorAll('[data-reveal]')
    benefitsRoot.value.classList.add('pr-fob--animated')
    benefitsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-in-view', entry.isIntersecting)
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.12 }
    )
    cards.forEach((el) => benefitsObserver.observe(el))
  }
})

onBeforeUnmount(() => {
  bentoObserver?.disconnect()
  benefitsObserver?.disconnect()
})
</script>

<template>
  <div class="pr-page">
    <!-- 1. Hero Section (Unchanged) -->
    <InnerHero v-bind="hero" />

    <!-- 2. Curved Section: Partner Tracks Bento (Unchanged) -->
    <CurvedSection tone="white">
      <section class="pr-rmf-section" aria-labelledby="pr-rmf-title">
        <div class="pr-container">
          <div ref="bentoRoot" class="pr-rmf">
            <header class="pr-rmf__heading" data-pr-reveal>
              <h2 id="pr-rmf-title">
                {{ partnerTracksBento.heading.title }}
              </h2>
              <p class="lead">
                {{ partnerTracksBento.heading.description }}
              </p>
            </header>

            <div class="pr-rmf__grid">
              <!-- 01 RESELLERS & REGIONAL PARTNERS (Dark) -->
              <article
                class="pr-rmf-card pr-rmf-pricing"
                data-pr-reveal
                style="--delay: 0ms"
              >
                <div class="pr-rmf-card__head">
                  <div>
                    <h3>{{ partnerTracksBento.overviewCard.title }}</h3>
                    <p>{{ partnerTracksBento.overviewCard.description }}</p>
                  </div>
                </div>

                <div class="pr-rmf-pricing__controls">
                  <div class="pr-rmf-seg">
                    <span
                      v-for="(track, index) in partnerTracksBento.overviewCard.tracks"
                      :key="track"
                      class="pr-rmf-seg__item pr-rmf-stagger"
                      :class="{ 'is-active': index === 0 }"
                      :style="{ '--index': index }"
                    >
                      {{ track }}
                    </span>
                  </div>

                  <div class="pr-rmf-seg pr-rmf-seg--small">
                    <span
                      v-for="(currency, index) in partnerTracksBento.overviewCard.currencies"
                      :key="currency"
                      class="pr-rmf-seg__item"
                      :class="{ 'is-active': index === 0 }"
                    >
                      {{ currency }}
                    </span>
                  </div>
                </div>

                <div
                  class="pr-rmf-rates"
                  role="table"
                  aria-label="Partner program capabilities"
                >
                  <div
                    class="pr-rmf-rates__row pr-rmf-rates__row--head"
                    role="row"
                  >
                    <span role="columnheader"></span>
                    <span
                      v-for="col in partnerTracksBento.overviewCard.columns"
                      :key="col.short"
                      role="columnheader"
                      :title="col.label"
                    >
                      {{ col.short }}
                    </span>
                  </div>

                  <div
                    v-for="(row, index) in partnerTracksBento.overviewCard.rows"
                    :key="row.label"
                    class="pr-rmf-rates__row pr-rmf-stagger"
                    :style="{ '--index': index }"
                    role="row"
                  >
                    <strong role="rowheader">{{ row.label }}</strong>
                    <span
                      v-for="(value, i) in row.values"
                      :key="i"
                      role="cell"
                    >
                      {{ value }}
                    </span>
                  </div>
                </div>
              </article>

              <!-- 02 HOTEL CONSULTANTS & AGENCIES -->
              <article
                class="pr-rmf-card pr-rmf-packages"
                data-pr-reveal
                style="--delay: 100ms"
              >
                <div class="pr-rmf-card__head">
                  <div>
                    <h3>{{ partnerTracksBento.agenciesCard.title }}</h3>
                    <p>{{ partnerTracksBento.agenciesCard.description }}</p>
                  </div>

                  <ul class="pr-rmf-chips">
                    <li
                      v-for="chip in partnerTracksBento.agenciesCard.chips"
                      :key="chip"
                      class="pr-rmf-pill"
                    >
                      {{ chip }}
                    </li>
                  </ul>
                </div>

                <div
                  class="pr-rmf-bundle pr-rmf-stagger"
                  :style="{ '--index': 0 }"
                >
                  <span class="pr-rmf-bundle__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.6"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path
                        d="M3 8h18v13H3zM12 8v13M3 12h18M12 8C2 8 5-2 12 8M12 8C22 8 19-2 12 8"
                      />
                    </svg>
                  </span>
                  <div>
                    <strong>
                      {{ partnerTracksBento.agenciesCard.bundle.name }}
                    </strong>
                    <small>
                      {{ partnerTracksBento.agenciesCard.bundle.includes }}
                    </small>
                  </div>
                </div>

                <div class="pr-rmf-prices">
                  <div
                    v-for="(item, index) in partnerTracksBento.agenciesCard.highlights"
                    :key="item.label"
                    class="pr-rmf-price pr-rmf-stagger"
                    :class="`pr-rmf-tone--${item.tone}`"
                    :style="{ '--index': index + 1 }"
                  >
                    <small>{{ item.label }}</small>
                    <strong>{{ item.value }}</strong>
                  </div>
                </div>
              </article>

              <!-- 03 TECHNOLOGY PARTNERS -->
              <article
                class="pr-rmf-card pr-rmf-extras"
                data-pr-reveal
                style="--delay: 0ms"
              >
                <div class="pr-rmf-extras__body">
                  <h3>{{ partnerTracksBento.techCard.title }}</h3>
                  <p>{{ partnerTracksBento.techCard.description }}</p>

                  <div class="pr-rmf-extras__rows">
                    <div
                      v-for="(row, index) in partnerTracksBento.techCard.rows"
                      :key="row.label"
                      class="pr-rmf-extras__row pr-rmf-stagger"
                      :style="{ '--index': index }"
                    >
                      <span>{{ row.label }}</span>
                      <strong>{{ row.value }}</strong>
                    </div>
                  </div>

                  <span class="pr-rmf-pill pr-rmf-pill--dark">
                    {{ partnerTracksBento.techCard.note }}
                  </span>
                </div>
              </article>

              <!-- 04 TOUR OPERATORS -->
              <article
                class="pr-rmf-card pr-rmf-website"
                data-pr-reveal
                style="--delay: 100ms"
              >
                <div class="pr-rmf-website__head">
                  <div>
                    <h3>{{ partnerTracksBento.operatorsCard.title }}</h3>
                    <p>{{ partnerTracksBento.operatorsCard.description }}</p>
                  </div>
                </div>

                <span class="pr-rmf-pill pr-rmf-website__room">
                  {{ partnerTracksBento.operatorsCard.badge }}
                </span>

                <div class="pr-rmf-website__list">
                  <div
                    v-for="(item, index) in partnerTracksBento.operatorsCard.items"
                    :key="item.name"
                    class="pr-rmf-website__item pr-rmf-stagger"
                    :style="{ '--index': index }"
                  >
                    <span>{{ item.name }}</span>
                    <strong>{{ item.status }}</strong>
                  </div>
                </div>
              </article>

              <!-- 05 CHOOSE YOUR PARTNER TRACK (Directory) -->
              <article
                class="pr-rmf-card pr-rmf-builtin"
                data-pr-reveal
                style="--delay: 100ms"
              >
                <div class="pr-rmf-card__head">
                  <div>
                    <h3>{{ partnerTracksBento.tracksDirectory.title }}</h3>
                    <p>{{ partnerTracksBento.tracksDirectory.description }}</p>
                  </div>

                  <span class="pr-rmf-pill">
                    {{ partnerTracksBento.tracksDirectory.badge }}
                  </span>
                </div>

                <div class="pr-rmf-builtin__list">
                  <div
                    v-for="(row, index) in partnerTracksBento.tracksDirectory.rows"
                    :key="row.id"
                    class="pr-rmf-builtin__row pr-rmf-stagger"
                    :style="{ '--index': index }"
                    role="button"
                    tabindex="0"
                    @click="selectTrackAndScroll(row.id)"
                    @keydown.enter.prevent="selectTrackAndScroll(row.id)"
                  >
                    <span class="pr-rmf-builtin__index">
                      {{ String(index + 1).padStart(2, '0') }}
                    </span>

                    <span
                      class="pr-rmf-builtin__icon"
                      :class="`pr-rmf-builtin__icon--${index}`"
                      aria-hidden="true"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path :d="rowIcons[index]" />
                      </svg>
                    </span>

                    <span class="pr-rmf-builtin__name">{{ row.name }}</span>

                    <span class="pr-rmf-builtin__status">
                      {{ row.status }}
                    </span>
                  </div>
                </div>

                <p class="pr-rmf-builtin__footer">
                  <span class="pr-rmf-dot" aria-hidden="true"></span>
                  {{ partnerTracksBento.tracksDirectory.footer }}
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </CurvedSection>

    <!-- 3. Partner Benefits & How It Works (FoodOrderingFeatureRows Layout) -->
    <section
      ref="benefitsRoot"
      class="pr-fob-section"
      aria-labelledby="pr-fob-title"
    >
      <div class="pr-container">
        <div class="pr-fob">
          <header class="pr-fob__head" data-reveal>
            <span class="pr-fob__eyebrow">
              {{ partnerBenefitsBentoIntro.eyebrow }}
            </span>
            <h2 id="pr-fob-title">{{ partnerBenefitsBentoIntro.title }}</h2>
            <p class="lead">{{ partnerBenefitsBentoIntro.description }}</p>
          </header>

          <div class="pr-fob__grid">
            <!-- 01 HOW THE PARTNER PROGRAM WORKS (Hero Card with Userschecking.webp) -->
            <article
              class="pr-fob__card pr-fob__hero"
              data-reveal
              style="--i: 0"
            >
              <img
                v-if="benefitCards.program.image"
                class="pr-fob__hero-image"
                :src="benefitCards.program.image"
                :alt="benefitCards.program.alt"
                loading="lazy"
                decoding="async"
              />
              <div class="pr-fob__hero-shade" aria-hidden="true"></div>

              <div class="pr-fob__hero-copy">
                <h3>{{ benefitCards.program.title }}</h3>
                <p>{{ benefitCards.program.description }}</p>
              </div>

              <div class="pr-fob__hero-foot">
                <ul class="pr-fob__glass-pills">
                  <li
                    v-for="pill in benefitCards.program.pills"
                    :key="pill"
                  >
                    {{ pill }}
                  </li>
                </ul>

                <button
                  type="button"
                  class="pr-fob__cta"
                  @click="selectTrackAndScroll('Resellers')"
                >
                  {{ benefitCards.program.cta }}<span aria-hidden="true">→</span>
                </button>
              </div>
            </article>

            <!-- 02 FOUR-STEP PARTNER PATH (Teal Card) -->
            <article
              class="pr-fob__card pr-fob__website"
              data-reveal
              style="--i: 1"
            >
              <div>
                <h3>{{ benefitCards.workflow.title }}</h3>
                <p>{{ benefitCards.workflow.description }}</p>
              </div>

              <div class="pr-fob-feed">
                <div
                  v-for="(item, index) in benefitCards.workflow.feed"
                  :key="item.id"
                  class="pr-fob-feed__row"
                  :style="{ '--n': index }"
                >
                  <div class="pr-fob-feed__info">
                    <strong>{{ item.id }}</strong>
                    <small>{{ item.time }}</small>
                  </div>
                  <span
                    class="pr-fob-status"
                    :class="`pr-fob-tone--${item.tone}`"
                  >
                    {{ item.status }}
                  </span>
                </div>
              </div>

              <div class="pr-fob__website-foot">
                <span class="pr-fob-pill">
                  {{ benefitCards.workflow.note }} <span aria-hidden="true">✓</span>
                </span>

                <div class="pr-fob-stat">
                  <strong>{{ benefitCards.workflow.value }}</strong>
                  <small>{{ benefitCards.workflow.suffix }}</small>
                </div>
              </div>
            </article>

            <!-- 03 RECURRING COMMISSION -->
            <article
              class="pr-fob__card pr-fob__market"
              data-reveal
              style="--i: 2"
            >
              <div class="pr-fob-title-row">
                <h3>{{ benefitCards.commission.title }}</h3>
              </div>

              <p>{{ benefitCards.commission.description }}</p>

              <span class="pr-fob-chip">{{ benefitCards.commission.chip }}</span>

              <div class="pr-fob-listing">
                <span class="pr-fob-listing__avatar" aria-hidden="true">
                  {{ benefitCards.commission.listing.initial }}
                </span>
                <div class="pr-fob-listing__info">
                  <strong>{{ benefitCards.commission.listing.name }}</strong>
                  <small>{{ benefitCards.commission.listing.meta }}</small>
                </div>
                <span class="pr-fob-status pr-fob-tone--green">
                  {{ benefitCards.commission.listing.status }}
                </span>
              </div>

              <small class="pr-fob__footnote">
                {{ benefitCards.commission.footnote }}
              </small>
            </article>

            <!-- 04 DEDICATED PRODUCT TRAINING -->
            <article
              class="pr-fob__card pr-fob__kitchen"
              data-reveal
              style="--i: 3"
            >
              <div class="pr-fob-title-row">
                <h3>{{ benefitCards.training.title }}</h3>
              </div>

              <p>{{ benefitCards.training.description }}</p>

              <div class="pr-fob-tickets">
                <div
                  v-for="(ticket, index) in benefitCards.training.tickets"
                  :key="ticket.id"
                  class="pr-fob-ticket"
                  :style="{ '--n': index }"
                >
                  <div class="pr-fob-ticket__head">
                    <span
                      class="pr-fob-status"
                      :class="`pr-fob-tone--${ticket.tone}`"
                    >
                      {{ ticket.channel }}
                    </span>
                    <small>{{ ticket.id }}</small>
                  </div>

                  <ul>
                    <li v-for="line in ticket.lines" :key="line">
                      {{ line }}
                    </li>
                  </ul>
                </div>
              </div>

              <div class="pr-fob-outputs">
                <div
                  v-for="item in benefitCards.training.outputs"
                  :key="item.label"
                >
                  <strong>{{ item.label }}</strong>
                  <small>{{ item.value }}</small>
                </div>
              </div>
            </article>

            <!-- 05 CO-MARKETING & SALES KITS -->
            <article
              class="pr-fob__card pr-fob__reports"
              data-reveal
              style="--i: 4"
            >
              <div class="pr-fob-title-row">
                <h3>{{ benefitCards.marketing.title }}</h3>
              </div>

              <p>{{ benefitCards.marketing.description }}</p>

              <div
                class="pr-fob-chart"
                role="img"
                aria-label="Partner enablement and co-marketing resources"
              >
                <div
                  v-for="(day, index) in benefitCards.marketing.week"
                  :key="day.label"
                  class="pr-fob-chart__col"
                >
                  <div class="pr-fob-chart__bars">
                    <span
                      class="pr-fob-chart__bar pr-fob-chart__bar--dine"
                      :style="{ '--h': `${day.dineIn}%`, '--n': index }"
                    ></span>
                    <span
                      class="pr-fob-chart__bar pr-fob-chart__bar--online"
                      :style="{ '--h': `${day.online}%`, '--n': index }"
                    ></span>
                  </div>
                  <small>{{ day.label }}</small>
                </div>
              </div>

              <div class="pr-fob__reports-foot">
                <ul class="pr-fob-legend">
                  <li
                    v-for="(item, index) in benefitCards.marketing.legend"
                    :key="item"
                  >
                    <i
                      :class="
                        index === 0
                          ? 'pr-fob-chart__bar--dine'
                          : 'pr-fob-chart__bar--online'
                      "
                    ></i>
                    {{ item }}
                  </li>
                </ul>

                <div class="pr-fob-history">
                  <small>{{ benefitCards.marketing.note }}</small>
                  <strong>{{ benefitCards.marketing.headline }}</strong>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. In-Page Partner Application Form -->
    <section
      ref="applicationSectionRef"
      class="pr-apply"
      aria-labelledby="partner-apply-heading"
    >
      <div class="pr-container">
        <div class="pr-apply__box">
          <div class="pr-apply__info">
            <span class="pr-eyebrow-light">
              + {{ partnerApplicationData.eyebrow }}
            </span>
            <h2 id="partner-apply-heading">
              {{ partnerApplicationData.heading }}
            </h2>
            <p>{{ partnerApplicationData.subtitle }}</p>

            <div class="pr-apply__contact-box">
              <p>{{ partnerApplicationData.contactPrompt }}</p>
              <router-link
                :to="partnerApplicationData.contactLinkHref"
                class="pr-contact-link"
              >
                <span>{{ partnerApplicationData.contactLinkText }}</span>
                <span aria-hidden="true">&rarr;</span>
              </router-link>
            </div>
          </div>

          <div class="pr-form-card">
            <!-- Confirmation State -->
            <div
              v-if="submitted && submittedSummary"
              class="pr-success"
              role="status"
            >
              <div class="pr-success__icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <h3>Partner Application Received</h3>
              <p>
                Thank you, <strong>{{ submittedSummary.name }}</strong>. Our
                Colombo partnership team has received your
                <strong>{{ submittedSummary.partnerType }}</strong> application
                for <strong>{{ submittedSummary.company }}</strong> ({{
                  submittedSummary.location
                }}) and will reach out to
                <strong>{{ submittedSummary.email }}</strong> within two
                business days.
              </p>
              <button
                type="button"
                class="pr-submit-btn"
                @click="resetForm"
              >
                Submit Another Application
              </button>
            </div>

            <!-- Partner Application Form -->
            <form
              v-else
              class="pr-form"
              novalidate
              @submit.prevent="handleSubmit"
            >
              <div class="pr-form__row">
                <div class="pr-field">
                  <label for="pr-name">Full Name</label>
                  <input
                    id="pr-name"
                    v-model="form.name"
                    type="text"
                    placeholder="Your full name"
                    required
                  />
                  <span v-if="errors.name" class="pr-error">
                    {{ errors.name }}
                  </span>
                </div>

                <div class="pr-field">
                  <label for="pr-company">Company / Agency Name</label>
                  <input
                    id="pr-company"
                    v-model="form.company"
                    type="text"
                    placeholder="Your company name"
                    required
                  />
                  <span v-if="errors.company" class="pr-error">
                    {{ errors.company }}
                  </span>
                </div>
              </div>

              <div class="pr-form__row">
                <div class="pr-field">
                  <label for="pr-type">Partner Type</label>
                  <select id="pr-type" v-model="form.partnerType">
                    <option
                      v-for="track in partnerTracksData.partnerTypes"
                      :key="track.id"
                      :value="track.id"
                    >
                      {{ track.title }}
                    </option>
                  </select>
                </div>

                <div class="pr-field">
                  <label for="pr-location">City &amp; Country</label>
                  <input
                    id="pr-location"
                    v-model="form.location"
                    type="text"
                    placeholder="Colombo, Sri Lanka"
                    required
                  />
                  <span v-if="errors.location" class="pr-error">
                    {{ errors.location }}
                  </span>
                </div>
              </div>

              <div class="pr-form__row">
                <div class="pr-field">
                  <label for="pr-email">Work Email</label>
                  <input
                    id="pr-email"
                    v-model="form.email"
                    type="email"
                    placeholder="you@company.com"
                    required
                  />
                  <span v-if="errors.email" class="pr-error">
                    {{ errors.email }}
                  </span>
                </div>

                <div class="pr-field">
                  <label for="pr-phone">Phone Number</label>
                  <input
                    id="pr-phone"
                    v-model="form.phone"
                    type="tel"
                    placeholder="077 123 4567"
                    required
                  />
                  <span v-if="errors.phone" class="pr-error">
                    {{ errors.phone }}
                  </span>
                </div>
              </div>

              <div class="pr-field">
                <label for="pr-message">
                  Tell Us About Your Business &amp; Hospitality Network
                </label>
                <textarea
                  id="pr-message"
                  v-model="form.message"
                  rows="4"
                  placeholder="Share the properties you work with, your region, or the integration you plan to build..."
                  required
                ></textarea>
                <span v-if="errors.message" class="pr-error">
                  {{ errors.message }}
                </span>
              </div>

              <button type="submit" class="pr-submit-btn">
                <span>Submit Partner Application</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="partnersFaq" />
  </div>
</template>