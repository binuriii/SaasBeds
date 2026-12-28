<script setup>
import { computed, ref } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { intro, ask, faqs, pageSize } from './AddFaq.js'
import './AddFaq.css'

const page = ref(0)
const open = ref('')
const pages = Math.ceil(faqs.length / pageSize)
const shown = computed(() => faqs.slice(page.value * pageSize, (page.value + 1) * pageSize))
function go(step) {
  page.value = (page.value + step + pages) % pages
  open.value = ''
}

const message = ref('')
const email = ref('')
const status = ref('idle') // idle | sending | done | error
// Set in .env: VITE_QUESTION_ENDPOINT=https://your-form-handler
const endpoint = import.meta.env.VITE_QUESTION_ENDPOINT

async function send() {
  status.value = 'sending'
  try {
    if (!endpoint) throw new Error('VITE_QUESTION_ENDPOINT is not set')
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value, message: message.value })
    })
    if (!response.ok) throw new Error(`Request failed: ${response.status}`)
    status.value = 'done'
    message.value = ''
  } catch (error) {
    console.error(error)
    status.value = 'error'
  }
}
</script>

<template>
  <CurvedSection tone="white">
    <div class="fq">
      <header class="fq__head">
        <h2>{{ intro.title }}</h2>
        <p class="lead">{{ intro.description }}</p>
        <p class="fq__link"><a :href="intro.link.href">{{ intro.link.label }}</a> {{ intro.link.after }}</p>
      </header>

      <div class="fq__grid">
        <div v-if="pages > 1" class="fq__arrows">
          <button type="button" aria-label="Previous questions" @click="go(-1)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 5l-7 7 7 7" /></svg>
          </button>
          <span aria-live="polite">{{ page + 1 }} / {{ pages }}</span>
          <button type="button" aria-label="Next questions" @click="go(1)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </button>
        </div>
        <div class="fq__list">
          <div v-for="(item, i) in shown" :key="item.question" class="fq__item">
            <h3>
              <button type="button" :id="`fq-q${i}`" :aria-expanded="open === item.question" :aria-controls="`fq-a${i}`"
                @click="open = open === item.question ? '' : item.question">
                <span>{{ item.question }}</span>
                <i aria-hidden="true">{{ open === item.question ? '−' : '+' }}</i>
              </button>
            </h3>
            <p v-show="open === item.question" :id="`fq-a${i}`" role="region" :aria-labelledby="`fq-q${i}`">
              {{ item.answer }}
              <a v-if="item.link" :href="item.link.href">{{ item.link.label }}</a>
            </p>
          </div>

        </div>

        <aside class="fq__side">
          <div class="fq__card">
            <img v-if="ask.image" :src="ask.image" alt="" loading="lazy" />
            <span v-else>Add your image</span>
          </div>
          <h3>{{ ask.title }}</h3>
          <p>{{ ask.description }}</p>
          <form @submit.prevent="send">
            <label>Your email<input v-model.trim="email" type="email" required autocomplete="email" /></label>
            <label>Your question<input v-model.trim="message" required placeholder="Enter here" /></label>
            <button :disabled="status === 'sending'">{{ status === 'sending' ? 'Sending…' : 'Send' }}</button>
            <p v-show="status === 'done' || status === 'error'" role="status">
              <template v-if="status === 'done'">Thank you. Your question has been sent.</template>
              <template v-else-if="status === 'error'">We couldn’t send your question. Please try again.</template>
            </p>
          </form>
        </aside>
      </div>
    </div>
  </CurvedSection>
</template>