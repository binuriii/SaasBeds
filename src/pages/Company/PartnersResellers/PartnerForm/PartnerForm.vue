<script setup>
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import { partnerFormIntro, partnerFormImage, partnerFormPrivacyHref, partnershipTypes } from './PartnerForm.js'
import './PartnerForm.css'

const root = ref(null)
const sent = ref(false)
const form = reactive({
  firstName: '', lastName: '', email: '', phone: '',
  company: '', website: '', country: '', type: '', about: '', agree: false
})

// TODO: send `form` to your backend / form service here.
const submit = () => { sent.value = true }

let observer
onMounted(() => {
  if (!root.value || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  root.value.classList.add('pms-form--animated')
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
  <section ref="root" class="pms-form section" aria-labelledby="pms-form-title">
    <div class="container">
      <header class="pms-form__head" data-reveal>
        <h2 id="pms-form-title">{{ partnerFormIntro.title }}</h2>
        <p class="lead">{{ partnerFormIntro.description }}</p>
      </header>

      <div class="pms-form__grid">
        <form class="pms-form__card" data-reveal style="--i:0" @submit.prevent="submit">
          <div class="pms-form__field">
            <label for="pf-first">First name <span aria-hidden="true">*</span></label>
            <input id="pf-first" v-model.trim="form.firstName" type="text" name="firstName" autocomplete="given-name" placeholder="Your first name" required />
          </div>
          <div class="pms-form__field">
            <label for="pf-last">Last name <span aria-hidden="true">*</span></label>
            <input id="pf-last" v-model.trim="form.lastName" type="text" name="lastName" autocomplete="family-name" placeholder="Your last name" required />
          </div>

          <div class="pms-form__field">
            <label for="pf-email">Business email <span aria-hidden="true">*</span></label>
            <input id="pf-email" v-model.trim="form.email" type="email" name="email" autocomplete="email" placeholder="you@company.com" required />
          </div>
          <div class="pms-form__field">
            <label for="pf-phone">Phone number <span aria-hidden="true">*</span></label>
            <input id="pf-phone" v-model.trim="form.phone" type="tel" name="phone" autocomplete="tel" placeholder="+94 71 234 5678" required />
          </div>

          <div class="pms-form__field">
            <label for="pf-company">Company name <span aria-hidden="true">*</span></label>
            <input id="pf-company" v-model.trim="form.company" type="text" name="company" autocomplete="organization" placeholder="Your company" required />
          </div>
          <div class="pms-form__field">
            <label for="pf-website">Company website</label>
            <input id="pf-website" v-model.trim="form.website" type="url" name="website" autocomplete="url" placeholder="https://example.com" />
          </div>

          <div class="pms-form__field">
            <label for="pf-country">Country <span aria-hidden="true">*</span></label>
            <input id="pf-country" v-model.trim="form.country" type="text" name="country" autocomplete="country-name" placeholder="Your country" required />
          </div>
          <div class="pms-form__field">
            <label for="pf-type">Partnership type <span aria-hidden="true">*</span></label>
            <div class="pms-form__select">
              <select id="pf-type" v-model="form.type" name="type" required>
                <option value="" disabled>Select partnership type</option>
                <option v-for="t in partnershipTypes" :key="t" :value="t">{{ t }}</option>
              </select>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>

          <div class="pms-form__field pms-form__field--full">
            <label for="pf-about">Tell us about your business</label>
            <textarea id="pf-about" v-model.trim="form.about" name="about" rows="4" placeholder="Who do you work with, and how would you like to partner with us?"></textarea>
          </div>

          <label class="pms-form__agree pms-form__field--full">
            <input v-model="form.agree" type="checkbox" name="agree" required />
            <span>I agree to the <a :href="partnerFormPrivacyHref">Privacy Policy</a>.</span>
          </label>

          <div class="pms-form__actions pms-form__field--full">
            <button v-if="!sent" class="pms-form__submit" type="submit">
              Submit Partnership Application
              <span class="pms-form__submit-arrow" aria-hidden="true">→</span>
            </button>
            <p v-else class="pms-form__thanks" role="status">Thank you. We have received your application and will be in touch soon.</p>
          </div>
        </form>

        <figure class="pms-form__media" data-reveal style="--i:1">
          <img v-if="partnerFormImage.src" :src="partnerFormImage.src" :alt="partnerFormImage.alt" loading="lazy" decoding="async" />
          <figcaption class="pms-form__badge">{{ partnerFormImage.badge }}</figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>