<script setup>
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import TestimonialsSection from '../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../components/FAQ/FAQ.vue'
import AppShowcase from '../../components/AppShowcase/AppShowcase.vue'
import {
  seo,
  contactHeroData,
  localBusinessSchema,
  contactUsFaq
} from './ContactUs.js'

const formCardRef = ref(null)
const copied = ref(false)
const submitted = ref(false)
const submittedPayload = ref(null)

const form = reactive({
  topic: 'Sales',
  name: '',
  property: '',
  rooms: '',
  phone: '',
  message: ''
})

const errors = reactive({
  name: '',
  property: '',
  rooms: '',
  phone: '',
  message: ''
})

let schemaScript = null
let copyTimer = null

const copyPhone = async () => {
  try {
    await navigator.clipboard.writeText(contactHeroData.phone)
  } catch {
    const input = document.createElement('input')
    input.value = contactHeroData.phone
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

const selectTopicAndScroll = (topicId) => {
  form.topic = topicId
  submitted.value = false
  if (formCardRef.value) {
    formCardRef.value.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
}

const validateForm = () => {
  errors.name = form.name.trim() ? '' : 'Please enter your name.'
  errors.property = form.property.trim()
    ? ''
    : 'Please enter your property name.'
  errors.rooms =
    String(form.rooms).trim() && Number(form.rooms) > 0
      ? ''
      : 'Please enter the number of rooms.'
  errors.phone = form.phone.trim() ? '' : 'Please enter a phone number.'
  errors.message = form.message.trim() ? '' : 'Please enter your message.'

  return (
    !errors.name &&
    !errors.property &&
    !errors.rooms &&
    !errors.phone &&
    !errors.message
  )
}

const handleSubmit = () => {
  if (!validateForm()) return

  submittedPayload.value = {
    topic: form.topic,
    name: form.name.trim(),
    property: form.property.trim(),
    rooms: form.rooms,
    phone: form.phone.trim(),
    message: form.message.trim()
  }
  submitted.value = true
}

const resetForm = () => {
  form.name = ''
  form.property = ''
  form.rooms = ''
  form.phone = ''
  form.message = ''
  submitted.value = false
  submittedPayload.value = null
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

  schemaScript = document.createElement('script')
  schemaScript.type = 'application/ld+json'
  schemaScript.textContent = JSON.stringify(localBusinessSchema)
  document.head.appendChild(schemaScript)
})

onBeforeUnmount(() => {
  if (schemaScript && schemaScript.parentNode) {
    schemaScript.parentNode.removeChild(schemaScript)
  }
  clearTimeout(copyTimer)
})
</script>

<template>
  <div class="contact-page">
    <!-- Unified Contact Hero + 3 Cards + In-Page Form -->
    <section class="ct-hero" aria-labelledby="contact-hero-heading">
      <div class="ct-hero__bg" aria-hidden="true"></div>

      <div class="ct-hero__container">
        <!-- Centered H1 & Subtitle -->
        <header class="ct-hero__header">
          <span class="ct-hero__eyebrow">{{ contactHeroData.eyebrow }}</span>
          <h1 id="contact-hero-heading">{{ contactHeroData.title }}</h1>
          <p class="ct-hero__subtitle">{{ contactHeroData.subtitle }}</p>

          <!-- Direct Phone with Copy Button, Email & Hours Strip -->
          <div class="ct-meta-strip">
            <div class="ct-meta-pill">
              <span class="ct-meta-pill__label">Phone:</span>
              <span class="ct-meta-pill__value">{{ contactHeroData.phone }}</span>
              <button
                type="button"
                class="ct-copy-btn"
                :class="{ 'is-copied': copied }"
                aria-label="Copy phone number 0112 000 562"
                @click="copyPhone"
              >
                <svg
                  v-if="!copied"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                <span>{{ copied ? 'Copied' : 'Copy' }}</span>
              </button>
            </div>

            <a
              :href="`mailto:${contactHeroData.email}`"
              class="ct-meta-pill ct-meta-pill--link"
            >
              <span class="ct-meta-pill__label">Email:</span>
              <span class="ct-meta-pill__value">{{ contactHeroData.email }}</span>
            </a>

            <div class="ct-meta-pill">
              <span class="ct-meta-pill__label">Hours:</span>
              <span class="ct-meta-pill__value">{{ contactHeroData.hours }}</span>
            </div>
          </div>
        </header>

        <!-- Three Cards: Sales · Support · Partners -->
        <div class="ct-cards">
          <article
            v-for="card in contactHeroData.cards"
            :key="card.id"
            class="ct-card"
            :class="{ 'is-selected': form.topic === card.id }"
            @click="selectTopicAndScroll(card.id)"
          >
            <div class="ct-card__top">
              <div class="ct-card__icon" aria-hidden="true">
                <!-- Sales Icon -->
                <svg
                  v-if="card.icon === 'sales'"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.9"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                  <path d="m9 16 2 2 4-4" />
                </svg>

                <!-- Support Icon -->
                <svg
                  v-else-if="card.icon === 'support'"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.9"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>

                <!-- Partners Icon -->
                <svg
                  v-else
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.9"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>

              <span class="ct-card__badge">{{ card.badge }}</span>
            </div>

            <div class="ct-card__body">
              <h2>{{ card.title }}</h2>
              <p>{{ card.line1 }}</p>
              <p>{{ card.line2 }}</p>
            </div>

            <span class="ct-card__link">
              {{ card.actionText }} &rarr;
            </span>
          </article>
        </div>

        <!-- Centered Form Section (Matching Reference Lower Block) -->
        <div ref="formCardRef" class="ct-form-wrap">
          <div class="ct-form-head">
            <h2>{{ contactHeroData.formSection.title }}</h2>
            <p>{{ contactHeroData.formSection.subtitle }}</p>
          </div>

          <div class="ct-form-card">
            <!-- Confirmation State (Handled In-Page) -->
            <div
              v-if="submitted && submittedPayload"
              class="ct-form-success"
              role="status"
            >
              <div class="ct-form-success__icon" aria-hidden="true">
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
              <h3>Message Received</h3>
              <p>
                Thank you, <strong>{{ submittedPayload.name }}</strong>. Our
                <strong>{{ submittedPayload.topic }}</strong> team in Colombo
                has received your inquiry for
                <strong>{{ submittedPayload.property }}</strong> ({{
                  submittedPayload.rooms
                }}
                rooms) and will reach out to
                <strong>{{ submittedPayload.phone }}</strong> within one
                business day.
              </p>
              <button
                type="button"
                class="ct-submit-btn ct-submit-btn--secondary"
                @click="resetForm"
              >
                Send Another Message
              </button>
            </div>

            <!-- Short In-Page Form: Name, Property, Rooms, Phone, Message -->
            <form
              v-else
              class="ct-form"
              novalidate
              @submit.prevent="handleSubmit"
            >
              <!-- Inquiry Type Selector -->
              <div class="ct-topics" role="group" aria-label="Inquiry department">
                <button
                  v-for="card in contactHeroData.cards"
                  :key="card.id"
                  type="button"
                  class="ct-topic-pill"
                  :class="{ 'is-active': form.topic === card.id }"
                  @click="form.topic = card.id"
                >
                  {{ card.title }}
                </button>
              </div>

              <!-- Row 1: Name & Property -->
              <div class="ct-form__row">
                <div class="ct-field">
                  <label for="ct-name">
                    Name <span class="ct-req">*</span>
                  </label>
                  <input
                    id="ct-name"
                    v-model="form.name"
                    type="text"
                    placeholder="Your full name"
                    required
                  />
                  <span v-if="errors.name" class="ct-error">
                    {{ errors.name }}
                  </span>
                </div>

                <div class="ct-field">
                  <label for="ct-property">
                    Property <span class="ct-req">*</span>
                  </label>
                  <input
                    id="ct-property"
                    v-model="form.property"
                    type="text"
                    placeholder="Hotel, resort, or villa name"
                    required
                  />
                  <span v-if="errors.property" class="ct-error">
                    {{ errors.property }}
                  </span>
                </div>
              </div>

              <!-- Row 2: Rooms & Phone -->
              <div class="ct-form__row">
                <div class="ct-field">
                  <label for="ct-rooms">
                    Rooms <span class="ct-req">*</span>
                  </label>
                  <input
                    id="ct-rooms"
                    v-model="form.rooms"
                    type="number"
                    min="1"
                    placeholder="Number of rooms"
                    required
                  />
                  <span v-if="errors.rooms" class="ct-error">
                    {{ errors.rooms }}
                  </span>
                </div>

                <div class="ct-field">
                  <label for="ct-phone">
                    Phone <span class="ct-req">*</span>
                  </label>
                  <input
                    id="ct-phone"
                    v-model="form.phone"
                    type="tel"
                    placeholder="077 123 4567"
                    required
                  />
                  <span v-if="errors.phone" class="ct-error">
                    {{ errors.phone }}
                  </span>
                </div>
              </div>

              <!-- Row 3: Message -->
              <div class="ct-field">
                <label for="ct-message">
                  Message <span class="ct-req">*</span>
                </label>
                <textarea
                  id="ct-message"
                  v-model="form.message"
                  rows="4"
                  placeholder="Tell us about your property or how we can help..."
                  required
                ></textarea>
                <span v-if="errors.message" class="ct-error">
                  {{ errors.message }}
                </span>
              </div>

              <!-- Full-Width Submit Button -->
              <button type="submit" class="ct-submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>

        <!-- Office Addresses & Google Maps Strip -->
        <div class="ct-offices">
          <div
            v-for="office in contactHeroData.offices"
            :key="office.id"
            class="ct-office-card"
          >
            <div class="ct-office-card__icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.9"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>

            <div class="ct-office-card__info">
              <span class="ct-office-card__label">{{ office.label }}</span>
              <h3>{{ office.company }}</h3>
              <p class="ct-office-card__addr">{{ office.address }}</p>
              <div class="ct-office-card__foot">
                <span>{{ office.note }}</span>
                <a
                  v-if="office.mapHref"
                  :href="office.mapHref"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ct-office-card__map"
                >
                  {{ office.mapLabel }} &nearr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="contactUsFaq" />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap');

.ct-hero {
  --ct-navy-deep: #09183a;
  --ct-navy-mid: #102d70;
  --ct-blue-bright: #1d4ed8;
  --ct-border: rgba(16, 45, 112, 0.11);

  position: relative;
  isolation: isolate;
  width: 100%;
  padding-top: clamp(118px, 15vh, 164px);
  padding-bottom: clamp(56px, 8vh, 96px);
  background: #ffffff;
  color: var(--ct-navy-deep);
  font-family: 'Outfit', var(--font-primary), sans-serif;
}

.ct-hero *,
.ct-hero *::before,
.ct-hero *::after {
  box-sizing: border-box;
  font-family: 'Outfit', var(--font-primary), sans-serif;
}

/* Subtle SaaSBeds Top Glow */
.ct-hero__bg {
  position: absolute;
  inset: 0 0 auto 0;
  height: 460px;
  z-index: -1;
  background:
    radial-gradient(ellipse 65% 55% at 50% 0%, rgba(29, 78, 216, 0.08) 0%, transparent 72%),
    linear-gradient(180deg, #f5f8ff 0%, #ffffff 100%);
  pointer-events: none;
}

.ct-hero__container {
  width: 100%;
  max-width: 1040px;
  margin: 0 auto;
  padding-inline: clamp(20px, 4vw, 40px);
}

/* ==================================================
   1. CENTERED HERO HEADER & QUICK CONTACT STRIP
================================================== */

.ct-hero__header {
  max-width: 660px;
  margin: 0 auto clamp(34px, 4.5vw, 48px);
  text-align: center;
}

.ct-hero__eyebrow {
  display: inline-block;
  margin-bottom: 12px;
  padding: 5px 14px;
  border-radius: 999px;
  background: #eef3fb;
  color: var(--ct-navy-mid);
  font-size: 12.5px;
  font-weight: 600;
}

.ct-hero__header h1 {
  margin: 0 0 14px;
  font-size: clamp(38px, 4.8vw, 58px);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: var(--ct-navy-deep);
}

.ct-hero__subtitle {
  margin: 0 auto 24px;
  max-width: 520px;
  font-size: clamp(15px, 1.15vw, 17px);
  line-height: 1.6;
  color: #526077;
}

.ct-meta-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.ct-meta-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 13px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid var(--ct-border);
  box-shadow: 0 6px 18px -10px rgba(9, 24, 58, 0.14);
  font-size: 12.5px;
  color: var(--ct-navy-deep);
}

.ct-meta-pill--link {
  text-decoration: none;
  transition: border-color 200ms ease, background-color 200ms ease;
}

.ct-meta-pill--link:hover {
  border-color: var(--ct-blue-bright);
  background: #f8faff;
}

.ct-meta-pill__label {
  color: #64748b;
  font-weight: 500;
}

.ct-meta-pill__value {
  font-weight: 600;
  color: var(--ct-navy-deep);
  user-select: all;
}

.ct-copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border: none;
  border-radius: 999px;
  background: #eef3fb;
  color: var(--ct-navy-mid);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 200ms ease, color 200ms ease;
}

.ct-copy-btn:hover {
  background: #dce7fa;
  color: var(--ct-navy-deep);
}

.ct-copy-btn.is-copied {
  background: #dcfce7;
  color: #15803d;
}

.ct-copy-btn svg {
  width: 12px;
  height: 12px;
}

/* ==================================================
   2. THREE CARDS ROW (SALES · SUPPORT · PARTNERS)
================================================== */

.ct-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(16px, 2vw, 22px);
  margin-bottom: clamp(54px, 7vh, 80px);
}

.ct-card {
  padding: 24px 22px;
  border-radius: 18px;
  background: #ffffff;
  border: 1px solid var(--ct-border);
  box-shadow: 0 12px 30px -18px rgba(9, 24, 58, 0.14);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
  cursor: pointer;
  transition:
    transform 220ms ease,
    border-color 220ms ease,
    box-shadow 220ms ease;
}

.ct-card:hover {
  transform: translateY(-3px);
  border-color: rgba(29, 78, 216, 0.35);
  box-shadow: 0 18px 36px -18px rgba(9, 24, 58, 0.22);
}

.ct-card.is-selected {
  border-color: var(--ct-blue-bright);
  box-shadow: 0 18px 38px -16px rgba(29, 78, 216, 0.22);
}

.ct-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.ct-card__icon {
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: #eef3fb;
  color: var(--ct-navy-mid);
  display: grid;
  place-items: center;
}

.ct-card.is-selected .ct-card__icon {
  background: var(--ct-navy-deep);
  color: #ffffff;
}

.ct-card__icon svg {
  width: 19px;
  height: 19px;
}

.ct-card__badge {
  padding: 4px 10px;
  border-radius: 999px;
  background: #f4f6fa;
  color: #526077;
  font-size: 11px;
  font-weight: 600;
}

.ct-card__body h2 {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 700;
  color: var(--ct-navy-deep);
}

.ct-card__body p {
  margin: 0 0 4px;
  font-size: 13px;
  line-height: 1.5;
  color: #526077;
}

.ct-card__link {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ct-blue-bright);
}

/* ==================================================
   3. CENTERED IN-PAGE FORM SECTION
================================================== */

.ct-form-wrap {
  max-width: 740px;
  margin: 0 auto clamp(40px, 5vh, 56px);
}

.ct-form-head {
  text-align: center;
  margin-bottom: clamp(24px, 3vw, 34px);
}

.ct-form-head h2 {
  margin: 0 0 10px;
  font-size: clamp(30px, 3.4vw, 44px);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.025em;
  color: var(--ct-navy-deep);
}

.ct-form-head p {
  margin: 0 auto;
  max-width: 480px;
  font-size: 14.5px;
  line-height: 1.6;
  color: #526077;
}

.ct-form-card {
  padding: clamp(24px, 4vw, 38px);
  border-radius: 22px;
  background: #ffffff;
  border: 1px solid var(--ct-border);
  box-shadow: 0 22px 48px -22px rgba(9, 24, 58, 0.16);
}

.ct-topics {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 22px;
}

.ct-topic-pill {
  padding: 7px 16px;
  border-radius: 999px;
  border: 1px solid var(--ct-border);
  background: #f8fafd;
  color: #526077;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 200ms ease;
}

.ct-topic-pill:hover {
  border-color: var(--ct-navy-mid);
  color: var(--ct-navy-deep);
}

.ct-topic-pill.is-active {
  background: var(--ct-navy-deep);
  border-color: var(--ct-navy-deep);
  color: #ffffff;
}

.ct-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.ct-form__row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.ct-field {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.ct-field label {
  font-size: 13px;
  font-weight: 600;
  color: var(--ct-navy-deep);
}

.ct-req {
  color: #dc2626;
}

.ct-field input,
.ct-field textarea {
  width: 100%;
  padding: 12px 14px;
  border-radius: 11px;
  border: 1px solid rgba(16, 45, 112, 0.16);
  background: #ffffff;
  color: var(--ct-navy-deep);
  font-size: 14px;
  transition: border-color 200ms ease, box-shadow 200ms ease;
}

.ct-field input::placeholder,
.ct-field textarea::placeholder {
  color: #94a3b8;
}

.ct-field input:focus,
.ct-field textarea:focus {
  outline: none;
  border-color: var(--ct-blue-bright);
  box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.12);
}

.ct-field textarea {
  resize: vertical;
  min-height: 112px;
}

.ct-error {
  font-size: 12px;
  font-weight: 500;
  color: #dc2626;
}

/* Full-Width Dark-Blue Gradient Submit Button */
.ct-submit-btn {
  width: 100%;
  min-height: 48px;
  margin-top: 4px;
  padding: 13px 24px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #1d4ed8 0%, #09183a 100%);
  color: #ffffff;
  font-size: 14.5px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 14px 28px -12px rgba(9, 24, 58, 0.45);
  transition: transform 200ms ease, box-shadow 200ms ease;
}

.ct-submit-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 18px 34px -12px rgba(29, 78, 216, 0.5);
}

.ct-submit-btn--secondary {
  max-width: 240px;
  margin: 18px auto 0;
}

/* In-Page Success Confirmation */
.ct-form-success {
  text-align: center;
  padding-block: 16px;
}

.ct-form-success__icon {
  width: 52px;
  height: 52px;
  margin: 0 auto 16px;
  border-radius: 50%;
  background: #dcfce7;
  color: #15803d;
  display: grid;
  place-items: center;
}

.ct-form-success__icon svg {
  width: 24px;
  height: 24px;
}

.ct-form-success h3 {
  margin: 0 0 10px;
  font-size: 22px;
  font-weight: 700;
  color: var(--ct-navy-deep);
}

.ct-form-success p {
  margin: 0 auto;
  max-width: 500px;
  font-size: 14.5px;
  line-height: 1.6;
  color: #526077;
}

/* ==================================================
   4. OFFICE ADDRESSES & GOOGLE MAPS STRIP
================================================== */

.ct-offices {
  max-width: 740px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.ct-office-card {
  padding: 20px;
  border-radius: 16px;
  background: #f8fafd;
  border: 1px solid var(--ct-border);
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.ct-office-card__icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: #eef3fb;
  color: var(--ct-navy-mid);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.ct-office-card__icon svg {
  width: 18px;
  height: 18px;
}

.ct-office-card__label {
  display: block;
  margin-bottom: 3px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ct-blue-bright);
}

.ct-office-card__info h3 {
  margin: 0 0 4px;
  font-size: 15.5px;
  font-weight: 700;
  color: var(--ct-navy-deep);
}

.ct-office-card__addr {
  margin: 0 0 8px;
  font-size: 13px;
  line-height: 1.45;
  color: #475569;
}

.ct-office-card__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  color: #64748b;
}

.ct-office-card__map {
  font-weight: 600;
  color: var(--ct-navy-mid);
  text-decoration: none;
}

.ct-office-card__map:hover {
  color: var(--ct-blue-bright);
  text-decoration: underline;
}

/* ==================================================
   RESPONSIVE
================================================== */

@media (max-width: 860px) {
  .ct-cards {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .ct-form__row,
  .ct-offices {
    grid-template-columns: 1fr;
  }
}
</style>