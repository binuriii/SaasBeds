<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import {
  demoIntro, demoPrivacyHref, demoThankYouPath, demoEndpoint,
  propertyTypes, interests, nextSteps, customerQuote, sideImage
} from './DemoForm.js'
import './DemoForm.css'

const router = useRouter()
const sending = ref(false)
const error = ref('')
const form = reactive({
  name: '', property: '', type: '', rooms: '', city: '', phone: '', email: '', interests: [], agree: false, extra: ''
})

const fields = [
  { key: 'name', label: 'Your name', auto: 'name' },
  { key: 'property', label: 'Property name', auto: 'organization' },
  { key: 'type', label: 'Property type', options: propertyTypes },
  { key: 'rooms', label: 'Number of rooms', type: 'number' },
  { key: 'city', label: 'City', auto: 'address-level2' },
  { key: 'phone', label: 'Phone', type: 'tel', auto: 'tel' },
  { key: 'email', label: 'Email', type: 'email', auto: 'email', full: true }
]

const submit = async () => {
  if (sending.value) return
  sending.value = true
  error.value = ''
  try {
    if (demoEndpoint) {
      const res = await fetch(demoEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!res.ok) throw new Error(res.statusText)
    } else if (!import.meta.env.DEV) {
      throw new Error('demoEndpoint is not set')
    }
    sessionStorage.setItem('demoSubmitted', '1')
    router.push(demoThankYouPath)
  } catch {
    error.value = 'Sorry, your request was not sent. Please try again or call 0112 000 562.'
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <CurvedSection tone="white">
    <div class="df">
      <header class="df__head">
        <h2 id="demo-form-title">{{ demoIntro.title }}</h2>
        <p class="lead">{{ demoIntro.description }}</p>
      </header>

      <div class="df__grid">
        <form class="df__card" aria-labelledby="demo-form-title" @submit.prevent="submit">
          <div v-for="f in fields" :key="f.key" class="df__field" :class="{ 'df__full': f.full }">
            <label :for="`df-${f.key}`">{{ f.label }} *</label>
            <select v-if="f.options" :id="`df-${f.key}`" v-model="form[f.key]" required>
              <option value="" disabled>Select type</option>
              <option v-for="o in f.options" :key="o" :value="o">{{ o }}</option>
            </select>
            <input v-else :id="`df-${f.key}`" v-model="form[f.key]" :type="f.type || 'text'" :autocomplete="f.auto" :min="f.type === 'number' ? 1 : undefined" required />
          </div>

          <!-- Hidden from people. Bots fill it in and are ignored. -->
          <input v-model="form.extra" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" style="display: none" />
          <fieldset class="df__full df__checks">
            <legend>Interested in</legend>
            <label v-for="item in interests" :key="item">
              <input v-model="form.interests" type="checkbox" :value="item" />
              <span>{{ item }}</span>
            </label>
          </fieldset>

          <label class="df__full df__agree">
            <input v-model="form.agree" type="checkbox" required />
            <span>I agree to the <a :href="demoPrivacyHref">Privacy Policy</a>.</span>
          </label>

          <div class="df__full">
            <button class="df__submit" type="submit" :disabled="sending">
              {{ sending ? 'Sending…' : 'Book my demo' }}
              <span aria-hidden="true">→</span>
            </button>
            <p v-if="error" class="df__error" role="alert">{{ error }}</p>
          </div>
        </form>

        <aside class="df__side" :class="{ 'df__side--photo': sideImage.src }">
          <img v-if="sideImage.src" class="df__image" :src="sideImage.src" :alt="sideImage.alt" loading="lazy" />

          <h3>{{ nextSteps.title }}</h3>
          <ol class="df__steps">
            <li v-for="(step, i) in nextSteps.items" :key="step.title">
              <span class="df__num" aria-hidden="true">{{ i + 1 }}</span>
              <div><strong>{{ step.title }}</strong><p>{{ step.text }}</p></div>
            </li>
          </ol>

          <figure v-if="customerQuote.text" class="df__quote">
            <figcaption>
              <img v-if="customerQuote.avatar" class="df__avatar" :src="customerQuote.avatar" alt="" />
              <span v-else class="df__avatar" aria-hidden="true">{{ customerQuote.author.charAt(0) }}</span>
              <div>
                <strong>{{ customerQuote.author }}</strong>
                <small>{{ customerQuote.property }}</small>
                <span v-if="customerQuote.rating" class="df__stars" role="img" :aria-label="`${customerQuote.rating} out of 5 stars`">{{ '★'.repeat(customerQuote.rating) }}</span>
              </div>
            </figcaption>
            <blockquote>{{ customerQuote.text }}</blockquote>
            <p class="df__date">{{ customerQuote.date }}</p>
          </figure>
        </aside>
      </div>
    </div>
  </CurvedSection>
</template>