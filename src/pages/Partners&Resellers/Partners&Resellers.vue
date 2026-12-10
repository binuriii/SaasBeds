<script setup>
import { ref, reactive, onMounted } from 'vue'
import InnerHero from '../../components/InnerPages/InnerHero.vue'
import CurvedSection from '../../components/InnerPages/CurvedSection.vue'
import FAQ from '../../components/FAQ/FAQ.vue'
import TestimonialsSection from '../../components/InnerPages/TestimonialsSection.vue'
import AppShowcase from '../../components/AppShowcase/AppShowcase.vue'
import {
  seo,
  hero,
  partnerTracksData,
  partnerBenefitsData,
  partnerApplicationData,
  partnersFaq
} from './Partners&Resellers.js'
import './Partners&Resellers.css'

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
})
</script>

<template>
  <div class="pr-page">
    <!-- 1. Hero Section with Title & Book a Demo Button -->
    <InnerHero v-bind="hero" />

    <!-- 2. Curved Section: Four Ways To Partner With SaaSBeds -->
    <CurvedSection tone="white">
      <div class="pr-showcase-wrap">
        <section class="pr-showcase" aria-labelledby="partner-tracks-heading">
          <header class="pr-showcase__header">
            <span class="pr-showcase__eyebrow">
              <span class="pr-showcase__eyebrow-dots" aria-hidden="true">
                <span></span>
                <span></span>
              </span>
              <span>{{ partnerTracksData.eyebrow }}</span>
            </span>

            <h2 id="partner-tracks-heading">
              <span>{{ partnerTracksData.headingLine1 }}</span>
              <span>{{ partnerTracksData.headingLine2 }}</span>
            </h2>

            <p class="pr-showcase__subtitle">
              {{ partnerTracksData.subtitle }}
            </p>
          </header>

          <!-- 4 Partner Type Cards with Alternating Visual Rhythm & Featured Card -->
          <div class="pr-tracks">
            <article
              v-for="track in partnerTracksData.partnerTypes"
              :key="track.id"
              class="pr-track-card"
              :class="{ 'pr-track-card--featured': track.featured }"
              @click="selectTrackAndScroll(track.id)"
            >
              <!-- Top Visual Frame (for media-top cards) -->
              <div
                v-if="track.layout === 'media-top'"
                class="pr-track-card__visual"
                aria-hidden="true"
              >
                <div class="pr-ui-bar">
                  <span class="pr-ui-tag">{{ track.title }}</span>
                  <span class="pr-ui-dots">
                    <span></span>
                    <span></span>
                  </span>
                </div>

                <div v-if="track.visual === 'resellers'" class="pr-ui-rows">
                  <div class="pr-ui-row">
                    <span>PMS + Channel Sync</span>
                    <span class="pr-ui-pill">Active</span>
                  </div>
                  <div class="pr-ui-row">
                    <span>LKR &amp; USD Billing</span>
                    <span class="pr-ui-pill">Ready</span>
                  </div>
                </div>

                <div v-else class="pr-ui-rows">
                  <div class="pr-ui-row">
                    <span>OTA &amp; Payment APIs</span>
                    <span class="pr-ui-pill">Connected</span>
                  </div>
                  <div class="pr-ui-row">
                    <span>Hotel PBX &amp; POS</span>
                    <span class="pr-ui-pill">Synced</span>
                  </div>
                </div>
              </div>

              <!-- Copy Block -->
              <div class="pr-track-card__body">
                <div>
                  <h3>{{ track.title }}</h3>
                  <p>{{ track.description }}</p>
                </div>
                <span class="pr-track-card__cta">
                  <span>{{ track.ctaText }}</span>
                  <span aria-hidden="true">&rarr;</span>
                </span>
              </div>

              <!-- Bottom Visual Frame (for media-bottom cards) -->
              <div
                v-if="track.layout === 'media-bottom'"
                class="pr-track-card__visual"
                aria-hidden="true"
              >
                <div class="pr-ui-bar">
                  <span class="pr-ui-tag">{{ track.title }}</span>
                  <span class="pr-ui-dots">
                    <span></span>
                    <span></span>
                  </span>
                </div>

                <div v-if="track.visual === 'agencies'" class="pr-ui-rows">
                  <div class="pr-ui-row">
                    <span>Direct Booking Engine</span>
                    <span class="pr-ui-pill">0% Commission</span>
                  </div>
                  <div class="pr-ui-row">
                    <span>Colombo Setup Team</span>
                    <span class="pr-ui-pill">Included</span>
                  </div>
                </div>

                <div v-else class="pr-ui-rows">
                  <div class="pr-ui-row">
                    <span>Contracted Room Rates</span>
                    <span class="pr-ui-pill">Live</span>
                  </div>
                  <div class="pr-ui-row">
                    <span>Instant Allotment Sync</span>
                    <span class="pr-ui-pill">Confirmed</span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>
      </div>
    </CurvedSection>

    <!-- 3. Partner Benefits & How It Works -->
    <section class="pr-program" aria-labelledby="partner-benefits-heading">
      <div class="pr-container">
        <div class="pr-section-head">
          <span class="pr-eyebrow-light">
            + {{ partnerBenefitsData.eyebrow }}
          </span>
          <h2 id="partner-benefits-heading">
            {{ partnerBenefitsData.heading }}
          </h2>
        </div>

        <div class="pr-benefits-grid">
          <article
            v-for="benefit in partnerBenefitsData.benefits"
            :key="benefit.id"
            class="pr-benefit-card"
          >
            <div class="pr-benefit-card__icon" aria-hidden="true">
              <svg
                v-if="benefit.icon === 'commission'"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.9"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>

              <svg
                v-else-if="benefit.icon === 'training'"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.9"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>

              <svg
                v-else
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.9"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="m3 11 18-5v12L3 14v-3z" />
                <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
              </svg>
            </div>

            <h3>{{ benefit.title }}</h3>
            <p>{{ benefit.description }}</p>
          </article>
        </div>

        <!-- How It Works: Apply · Onboard · Sell · Earn -->
        <div class="pr-steps-box">
          <h3>{{ partnerBenefitsData.stepsHeading }}</h3>
          <div class="pr-steps-grid">
            <div
              v-for="step in partnerBenefitsData.steps"
              :key="step.number"
              class="pr-step-item"
            >
              <span class="pr-step-item__num">{{ step.number }}</span>
              <h4>{{ step.title }}</h4>
              <p>{{ step.description }}</p>
            </div>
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