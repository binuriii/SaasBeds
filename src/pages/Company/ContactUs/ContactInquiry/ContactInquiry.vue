<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { contactInquiryContent, referralOptions } from './ContactInquiryData.js'
import './ContactInquiry.css'

const root = ref(null)
const form = ref({
  email: '',
  phone: '',
  company: '',
  description: '',
  referral: '',
  file: null,
  captcha: false
})
const statusMessage = ref('')

function handleFileChange(event) {
  form.value.file = event.target.files?.[0] || null
}

// TODO: connect `form` to your submission service.
function handleSubmit() {
  statusMessage.value =
    'Please connect your form to a submission service before accepting enquiries.'
}

let observer
onMounted(() => {
  if (!root.value || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  root.value.classList.add('ci-section--animated')
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-in-view', entry.isIntersecting)
      if (entry.isIntersecting) entry.target.classList.add('is-visible')
    })
  }, { threshold: 0.12 })
  root.value.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el))
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section ref="root" class="ci-section section" id="contact-inquiry" aria-labelledby="ci-title">
    <div class="container">
      <header class="ci-header" data-reveal>
        <h2 id="ci-title">{{ contactInquiryContent.title }}</h2>
        <p class="lead">{{ contactInquiryContent.description }}</p>
      </header>

      <div class="ci-grid">
        <!-- FORM CARD -->
        <form class="ci-card ci-form" data-reveal style="--i:0" @submit.prevent="handleSubmit">
          <div class="ci-field">
            <label for="ci-email">Email address <span class="ci-required" aria-hidden="true">*</span></label>
            <input id="ci-email" v-model.trim="form.email" type="email" name="email" placeholder="you@example.com" autocomplete="email" required />
          </div>

          <div class="ci-field">
            <label for="ci-phone">Phone <span class="ci-required" aria-hidden="true">*</span></label>
            <input id="ci-phone" v-model.trim="form.phone" type="tel" name="phone" placeholder="Your phone number" autocomplete="tel" required />
          </div>

          <div class="ci-field ci-field--full">
            <label for="ci-company">Company</label>
            <input id="ci-company" v-model.trim="form.company" type="text" name="company" placeholder="Your company name" autocomplete="organization" />
          </div>

          <div class="ci-field ci-field--full">
            <label for="ci-description">Description <span class="ci-required" aria-hidden="true">*</span></label>
            <textarea id="ci-description" v-model.trim="form.description" name="description" rows="4" placeholder="Tell us how we can help..." required></textarea>
          </div>

          <div class="ci-field ci-field--full">
            <label for="ci-referral">How did you hear about us? <span class="ci-required" aria-hidden="true">*</span></label>
            <div class="ci-select">
              <select id="ci-referral" v-model="form.referral" name="referral" required>
                <option value="" disabled>How did you hear about us?</option>
                <option v-for="option in referralOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
              </select>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>

          <div class="ci-field ci-field--full">
            <label for="ci-file">File upload</label>
            <input id="ci-file" class="ci-file" type="file" name="file" @change="handleFileChange" />
          </div>

          <label class="ci-captcha ci-field--full">
            <input v-model="form.captcha" type="checkbox" name="captcha" />
            <span>I'm not a robot</span>
            <span class="ci-captcha-logo" aria-hidden="true">
              <svg viewBox="0 0 40 40" fill="none">
                <path d="M20 4a16 16 0 0 1 14 8h-8a8 8 0 0 0-13-2l5 5H5V4l5 5A16 16 0 0 1 20 4Z" fill="#4285F4" />
                <path d="M34 12a16 16 0 0 1-7 21l-4-7a8 8 0 0 0 3-12l-2 7-7-12h14l-2 3Z" fill="#34A853" />
                <path d="M27 33a16 16 0 0 1-23-13h8a8 8 0 0 0 13 5l-7-1 12-7 1 14-4-3Z" fill="#FBBC05" />
              </svg>
              <small>reCAPTCHA</small>
            </span>
          </label>

          <div class="ci-actions ci-field--full">
            <button class="ci-cta" type="submit">
              Send Enquiry
              <span aria-hidden="true">→</span>
            </button>
            <p v-if="statusMessage" class="ci-status" role="status">{{ statusMessage }}</p>
          </div>
        </form>

        <!-- MAP CARD -->
        <aside class="ci-card ci-map-card" data-reveal style="--i:1">
          <iframe
            class="ci-map"
            :src="contactInquiryContent.mapUrl"
            :title="contactInquiryContent.mapTitle"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          ></iframe>

          <div class="ci-map-overlay">
            <h3>{{ contactInquiryContent.mapTitle }}</h3>
            <p>{{ contactInquiryContent.mapAddress }}</p>
            <a class="ci-cta" :href="contactInquiryContent.directionsUrl" target="_blank" rel="noopener noreferrer">
              Get Directions
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>