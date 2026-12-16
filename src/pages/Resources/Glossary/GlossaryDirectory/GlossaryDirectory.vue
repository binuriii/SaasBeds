<script setup>
import { computed, ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { terms, directoryHeading, categories } from './GlossaryDirectoryData.js'
import './GlossaryDirectory.css'

const route = useRoute()
const router = useRouter()
const root = ref(null)
const query = ref('')
const letter = ref('')
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
const firstLetter = item => item.term[0].toUpperCase()
const available = new Set(terms.map(firstLetter))
const sorted = [...terms].sort((a, b) => a.term.localeCompare(b.term, 'en'))
const normalize = value => value.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
const results = computed(() => {
  const words = normalize(query.value).split(' ').filter(Boolean)
  return sorted.filter(item => {
    const haystack = normalize([item.term, item.meaning, item.definition, item.category, item.feature].join(' '))
    return (!letter.value || firstLetter(item) === letter.value) && words.every(word => haystack.includes(word))
  })
})
const tone = item => categories.find(category => category.name === item.category)?.tone || 'blue'
const isFirst = (item, index) => index === 0 || firstLetter(results.value[index - 1]) !== firstLetter(item)
function clearFilters() { query.value = ''; letter.value = '' }
function onSearch() { letter.value = '' }
function selectLetter(key) { query.value = ''; letter.value = key }

function applyHash(hash) {
  if (hash.startsWith('#letter-')) {
    const key = hash.slice(8).toUpperCase()
    if (available.has(key)) selectLetter(key)
  } else if (hash === '#glossary-directory' || terms.some(item => '#' + item.id === hash)) {
    clearFilters()
  }
}
watch(() => route.hash, applyHash, { immediate: true })

// Handle clicks to the current hash, including when a filter hid that term.
let removeAfterEach
onMounted(() => {
  removeAfterEach = router.afterEach((to, from, failure) => {
    if (to.name !== route.name || !to.hash || to.fullPath !== from.fullPath || !failure) return
    if (to.hash === '#glossary-directory' || to.hash.startsWith('#letter-') || terms.some(item => '#' + item.id === to.hash)) {
      applyHash(to.hash)
      nextTick(() => scrollToHash(to.hash))
    }
  })
})
function scrollToHash(hash) {
  const target = document.getElementById(hash.slice(1))
  if (!target || !root.value?.contains(target)) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' })
}
async function jumpLetter(key) {
  selectLetter(key)
  await nextTick()
  const hash = '#letter-' + key.toLowerCase()
  if (route.hash === hash) scrollToHash(hash)
  else await router.push({ path: route.path, query: route.query, hash })
}

// Observe cards individually. Filter changes register newly rendered cards.
let observer
function observeCards() {
  if (!observer || !root.value) return
  observer.disconnect()
  root.value.querySelectorAll('[data-gld-card]').forEach(el => observer.observe(el))
}
onMounted(() => {
  if (!root.value || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      // Replay a short entrance on every re-entry; never hide accessible content.
      entry.target.classList.toggle('gld-in-view', entry.isIntersecting)
    })
  }, { threshold: 0.08 })
  observeCards()
})
watch(results, observeCards, { flush: 'post' })
onBeforeUnmount(() => { observer?.disconnect(); removeAfterEach?.() })
</script>

<template>
  <section id="glossary-directory" ref="root" class="section gld-section" aria-labelledby="gld-title">
    <div class="container gld">
      <header class="gld__head">
        <h2 id="gld-title">{{ directoryHeading.title }}</h2>
        <p class="lead">{{ directoryHeading.description }}</p>
      </header>

      <div class="gld__tools">
        <label class="gld__search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5" stroke-linecap="round"/>
          </svg>
          <span class="gld__sr">Search hotel terms</span>
          <input v-model="query" type="search" placeholder="Search ADR, PMS, RevPAR…" @input="onSearch" />
        </label>
        <nav class="gld__alphabet" aria-label="Browse glossary by letter">
          <button type="button" :aria-pressed="!letter && !query.trim()" @click="clearFilters">All</button>
          <button v-for="key in alphabet" :key="key" type="button" :disabled="!available.has(key)" :aria-pressed="letter === key" @click="jumpLetter(key)">{{ key }}</button>
        </nav>
      </div>

      <div class="gld__meta">
        <p class="gld__count" aria-live="polite">{{ results.length }} {{ results.length === 1 ? 'term' : 'terms' }}<span v-if="letter"> · {{ letter }}</span></p>
        <div class="gld__legend" aria-label="Term categories">
          <span v-for="category in categories" :key="category.name" :class="'gld-tone--' + category.tone"><i aria-hidden="true"></i>{{ category.name }}</span>
        </div>
      </div>

      <dl v-if="results.length" class="gld__grid">
        <div v-for="(item, index) in results" :id="item.id" :key="item.id" class="gld__card" :class="'gld-tone--' + tone(item)" :style="{'--gld-order': index % 3}" data-gld-card>
          <dt class="gld__term-wrap">
          <span v-if="isFirst(item, index)" :id="'letter-' + firstLetter(item).toLowerCase()" class="gld__anchor" aria-hidden="true"></span>
          <div class="gld__card-top">
            <span class="gld__initial" aria-hidden="true">{{ firstLetter(item) }}</span>
            <span class="gld__category">{{ item.category }}</span>
          </div>
          <span class="gld__term">{{ item.term }}</span>
          </dt>
          <dd class="gld__definition">
            <span class="gld__meaning">{{ item.meaning }}</span>
            <p>{{ item.definition }}</p>
            <div class="gld__foot"><RouterLink :to="item.href" :aria-label="'Explore ' + item.feature + ' for ' + item.term">{{ item.feature }}</RouterLink></div>
          </dd>
        </div>
      </dl>
      <div v-else class="gld__empty">
        <h3>No matching terms</h3>
        <p>Try another search or browse all 18 terms.</p>
        <button type="button" @click="clearFilters">Show all terms</button>
      </div>
    </div>
  </section>
</template>
