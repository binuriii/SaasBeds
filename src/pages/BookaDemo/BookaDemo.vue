<script setup>
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import InnerHero from '../../components/InnerPages/InnerHero.vue'
import CurvedSection from '../../components/InnerPages/CurvedSection.vue'
import TestimonialsSection from '../../components/InnerPages/TestimonialsSection.vue'
import AppShowcase from '../../components/AppShowcase/AppShowcase.vue'
import FAQ from '../../components/FAQ/FAQ.vue'
import {
  seo,
  hero,
  bookDemoSectionData,
  propertyTypes,
  moduleCheckboxes,
  demoRightColumnData,
  bookDemoFaq
} from './BookaDemo.js'
import './BookaDemo.css'

const sectionRef = ref(null)
const visible = ref(false)
const copied = ref(false)
const submitted = ref(false)
const submittedSummary = ref(null)
let observer = null
let copyTimer = null

const form = reactive({
  name: '',
  propertyName: '',
  propertyType: 'Hotel',
  rooms: '',
  city: '',
  phone: '',
  email: '',
  interestedIn: [
    'Property Management System (PMS)',
    'Channel Manager',
    'Booking Engine & Free Website'
  ]
})

const errors = reactive({
  name: '',
  propertyName: '',
  rooms: '',
  city: '',
  phone: '',
  email: '',
  interestedIn: ''
})

const copyPhone = async (value) => {
  try {
    await navigator.clipboard.writeText(value)
  } catch {
    const input = document.createElement('input')
    input.value = value
    document.body.appendChild(input)
    input.select()
    document.execCommand('copy')
    document.body.removeChild(input)
  }

  copied.value = true
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copied.value = false
  }, 2000)
}

const validateForm = () => {
  errors.name = form.name.trim() ? '' : 'Please enter your name.'
  errors.propertyName = form.propertyName.trim()
    ? ''
    : 'Please enter your property name.'
  errors.rooms =
    String(form.rooms).trim() && Number(form.rooms) > 0
      ? ''
      : 'Please enter the number of rooms.'
  errors.city = form.city.trim() ? '' : 'Please enter your city or location.'
  errors.phone = form.phone.trim() ? '' : 'Please enter your phone number.'

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  errors.email = emailPattern.test(form.email.trim())
    ? ''
    : 'Please enter a valid email address.'

  errors.interestedIn =
    form.interestedIn.length > 0
      ? ''
      : 'Please select at least one module to see in the demo.'

  return (
    !errors.name &&
    !errors.propertyName &&
    !errors.rooms &&
    !errors.city &&
    !errors.phone &&
    !errors.email &&
    !errors.interestedIn
  )
}

const handleSubmit = () => {
  if (!validateForm()) return

  submittedSummary.value = {
    name: form.name.trim(),
    propertyName: form.propertyName.trim(),
    propertyType: form.propertyType,
    rooms: form.rooms,
    city: form.city.trim(),
    phone: form.phone.trim(),
    email: form.email.trim(),
    interestedIn: [...form.interestedIn]
  }
  submitted.value = true

  if (typeof window !== 'undefined' && Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: 'demo_booking_submitted',
      property_type: form.propertyType,
      room_count: Number(form.rooms)
    })
  }
}

const resetForm = () => {
  form.name = ''
  form.propertyName = ''
  form.propertyType = 'Hotel'
  form.rooms = ''
  form.city = ''
  form.phone = ''
  form.email = ''
  form.interestedIn = [
    'Property Management System (PMS)',
    'Channel Manager',
    'Booking Engine & Free Website'
  ]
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

  if (!sectionRef.value) return

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    visible.value = true
    return
  }

  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        visible.value = true
      }
    },
    { threshold: 0.08 }
  )

  observer.observe(sectionRef.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  clearTimeout(copyTimer)
})
</script>

<template>
  <div class="demo-page">
    <!-- 1. Hero Section -->
    <InnerHero v-bind="hero" />

    <!-- 2. Curved Section: Quick Contact Strip + Demo Booking Form & Next Steps -->
    <CurvedSection tone="white">
      <section
        id="demo-form-section"
        ref="sectionRef"
        class="dm-sec"
        :class="{ 'dm-sec--visible': visible }"
        aria-labelledby="book-demo-section-heading"
      >
        <div class="dm-sec__container">
          <!-- Section Header -->
          <header class="dm-sec__header dm-reveal">
            <span class="dm-sec__eyebrow">
              + {{ bookDemoSectionData.eyebrow }}
            </span>
            <h2 id="book-demo-section-heading">
              {{ bookDemoSectionData.heading }}
            </h2>
            <p class="dm-sec__subtitle">{{ bookDemoSectionData.subtitle }}</p>
          </header>

          <!-- 3 Top Info Cards -->
          <div class="dm-top-cards dm-reveal">
            <template
              v-for="card in bookDemoSectionData.topCards"
              :key="card.id"
            >
              <a
                v-if="card.actionType !== 'copy'"
                :href="card.href"
                :target="card.actionType === 'external' ? '_blank' : undefined"
                :rel="
                  card.actionType === 'external'
                    ? 'noopener noreferrer'
                    : undefined
                "
                class="dm-top-card"
              >
                <div class="dm-top-card__head">
                  <span class="dm-top-card__label">{{ card.label }}</span>
                  <span class="dm-top-card__arrow" aria-hidden="true">&nearr;</span>
                </div>
                <p class="dm-top-card__value">{{ card.value }}</p>
              </a>

              <button
                v-else
                type="button"
                class="dm-top-card dm-top-card--btn"
                :aria-label="`Copy phone number ${card.value}`"
                @click="copyPhone(card.value)"
              >
                <div class="dm-top-card__head">
                  <span class="dm-top-card__label">{{ card.label }}</span>
                  <span
                    class="dm-top-card__copy-tag"
                    :class="{ 'is-copied': copied }"
                  >
                    {{ copied ? 'Copied' : 'Copy ↗' }}
                  </span>
                </div>
                <p class="dm-top-card__value">{{ card.value }}</p>
              </button>
            </template>
          </div>

          <!-- Split Container: Form Left · Next Steps, Logos & Quote Right -->
          <div class="dm-split-box dm-reveal">
            <!-- LEFT COLUMN: White Form Card -->
            <div class="dm-form-card">
              <div
                v-if="submitted && submittedSummary"
                class="dm-thankyou"
                role="status"
              >
                <div class="dm-thankyou__badge" aria-hidden="true">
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
                <h3>Demo Request Confirmed</h3>
                <p>
                  Thank you, <strong>{{ submittedSummary.name }}</strong>. Our
                  Colombo team has received your demo request for
                  <strong>{{ submittedSummary.propertyName }}</strong> ({{
                    submittedSummary.rooms
                  }}
                  rooms, {{ submittedSummary.city }}).
                </p>
                <p class="dm-thankyou__next">
                  We will call <strong>{{ submittedSummary.phone }}</strong> to
                  confirm your 30-minute walkthrough covering
                  <strong>{{ submittedSummary.interestedIn.join(', ') }}</strong>.
                </p>

                <div class="dm-thankyou__actions">
                  <a href="/features" class="dm-btn-primary">
                    <span>Explore All Features</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                  <button
                    type="button"
                    class="dm-btn-ghost"
                    @click="resetForm"
                  >
                    Book Another Demo
                  </button>
                </div>
              </div>

              <form
                v-else
                class="dm-form"
                novalidate
                @submit.prevent="handleSubmit"
              >
                <div class="dm-form__row">
                  <div class="dm-field">
                    <label for="dm-name">Name</label>
                    <input
                      id="dm-name"
                      v-model="form.name"
                      type="text"
                      placeholder="Your full name"
                      required
                    />
                    <span v-if="errors.name" class="dm-error">
                      {{ errors.name }}
                    </span>
                  </div>

                  <div class="dm-field">
                    <label for="dm-property">Property Name</label>
                    <input
                      id="dm-property"
                      v-model="form.propertyName"
                      type="text"
                      placeholder="Hotel, resort, or villa name"
                      required
                    />
                    <span v-if="errors.propertyName" class="dm-error">
                      {{ errors.propertyName }}
                    </span>
                  </div>
                </div>

                <div class="dm-form__row">
                  <div class="dm-field">
                    <label for="dm-type">Property Type</label>
                    <select id="dm-type" v-model="form.propertyType">
                      <option
                        v-for="type in propertyTypes"
                        :key="type"
                        :value="type"
                      >
                        {{ type }}
                      </option>
                    </select>
                  </div>

                  <div class="dm-field">
                    <label for="dm-rooms">Rooms</label>
                    <input
                      id="dm-rooms"
                      v-model="form.rooms"
                      type="number"
                      min="1"
                      placeholder="Number of rooms"
                      required
                    />
                    <span v-if="errors.rooms" class="dm-error">
                      {{ errors.rooms }}
                    </span>
                  </div>
                </div>

                <div class="dm-form__row">
                  <div class="dm-field">
                    <label for="dm-city">City</label>
                    <input
                      id="dm-city"
                      v-model="form.city"
                      type="text"
                      placeholder="Colombo, Kandy, Galle, Ella..."
                      required
                    />
                    <span v-if="errors.city" class="dm-error">
                      {{ errors.city }}
                    </span>
                  </div>

                  <div class="dm-field">
                    <label for="dm-phone">Phone</label>
                    <input
                      id="dm-phone"
                      v-model="form.phone"
                      type="tel"
                      placeholder="077 123 4567"
                      required
                    />
                    <span v-if="errors.phone" class="dm-error">
                      {{ errors.phone }}
                    </span>
                  </div>
                </div>

                <div class="dm-field">
                  <label for="dm-email">Email</label>
                  <input
                    id="dm-email"
                    v-model="form.email"
                    type="email"
                    placeholder="you@yourhotel.com"
                    required
                  />
                  <span v-if="errors.email" class="dm-error">
                    {{ errors.email }}
                  </span>
                </div>

                <div class="dm-field">
                  <span class="dm-field__group-label">Interested In</span>
                  <div class="dm-checks">
                    <label
                      v-for="mod in moduleCheckboxes"
                      :key="mod"
                      class="dm-check"
                      :class="{ 'is-checked': form.interestedIn.includes(mod) }"
                    >
                      <input
                        v-model="form.interestedIn"
                        type="checkbox"
                        :value="mod"
                      />
                      <span class="dm-check__box" aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="3"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </span>
                      <span class="dm-check__text">{{ mod }}</span>
                    </label>
                  </div>
                  <span v-if="errors.interestedIn" class="dm-error">
                    {{ errors.interestedIn }}
                  </span>
                </div>

                <button type="submit" class="dm-btn-primary">
                  <span>Book my demo</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </form>
            </div>

            <!-- RIGHT COLUMN: What Happens Next + 3 Customer Logos + 1 Quote -->
            <div class="dm-info-col">
              <div class="dm-next">
                <h3>{{ demoRightColumnData.heading }}</h3>
                <p class="dm-next__sub">{{ demoRightColumnData.subheading }}</p>

                <ol class="dm-steps">
                  <li
                    v-for="step in demoRightColumnData.steps"
                    :key="step.number"
                    class="dm-step"
                  >
                    <span class="dm-step__num">{{ step.number }}</span>
                    <div>
                      <h4>{{ step.title }}</h4>
                      <p>{{ step.description }}</p>
                    </div>
                  </li>
                </ol>
              </div>

              <div class="dm-logos">
                <span class="dm-logos__label">
                  {{ demoRightColumnData.logosLabel }}
                </span>
                <div class="dm-logos__row">
                  <span
                    v-for="logo in demoRightColumnData.customerLogos"
                    :key="logo"
                    class="dm-logo-pill"
                  >
                    {{ logo }}
                  </span>
                </div>
              </div>

              <blockquote class="dm-quote">
                <div class="dm-quote__stars" aria-label="5 out of 5 stars">
                  <span v-for="n in 5" :key="n" aria-hidden="true">&#9733;</span>
                </div>
                <p class="dm-quote__text">{{ demoRightColumnData.quote.text }}</p>
                <footer class="dm-quote__author">
                  <strong>{{ demoRightColumnData.quote.author }}</strong>
                  <span>, {{ demoRightColumnData.quote.role }}</span>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>
    </CurvedSection>

    <!-- 3. Testimonials, App CTA & FAQ -->
    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="bookDemoFaq" />
  </div>
</template>