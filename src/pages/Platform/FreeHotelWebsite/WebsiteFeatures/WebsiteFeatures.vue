<script setup>
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import WebsitePreview from '../components/WebsitePreview.vue'
import { useWebsiteReveal } from '../components/useWebsiteReveal.js'
import { heading, themes, content, booking, extras, settings, themeImages } from './WebsiteFeaturesData.js'
import './WebsiteFeatures.css'
const root = ref(null)
useWebsiteReveal(root)
const activeTheme = ref('coastal')
const motionPaused = ref(false)
const reducedMotion = ref(false)
const activeSetting = ref(0)
const previewImage = computed(() => themeImages[activeTheme.value] || themeImages.modern)
const openQuestion = ref(0)
const room = ref(0)
const selected = ref(['transfer'])
const total = computed(() => extras.items.filter(item => selected.value.includes(item.id)).reduce((sum,item) => sum + item.price, 0))
const money = value => 'LKR ' + value.toLocaleString('en-LK')
// Each card has its own clock; all demos stop off-screen or during interaction.
// Adjust these durations (milliseconds) to change the demo speed.
const intervals = { themes: 4500, content: 3400, booking: 3000, extras: 2700, settings: 2200 }
const visible = new Set()
const hovered = new Set()
const focused = new Set()
const deadlines = new Map()
const manualUntil = new Map()
let observer, clock, media
let extraStep = 0
const extraSequence = [ ['transfer'], ['transfer', 'spa'], ['spa'], [] ]

function holdCard(key) {
  manualUntil.set(key, Date.now() + 8000)
}
function selectTheme(id) { activeTheme.value = id; holdCard('themes') }
function selectQuestion(i) { openQuestion.value = openQuestion.value === i ? -1 : i; holdCard('content') }
function selectRoom(i) { room.value = i; holdCard('booking') }
function toggleExtra(id) {
  selected.value = selected.value.includes(id) ? selected.value.filter(v => v !== id) : [...selected.value, id]
  const index = extraSequence.findIndex(step => step.length === selected.value.length && step.every(v => selected.value.includes(v)))
  extraStep = index >= 0 ? index : 0
  holdCard('extras')
}
function setHover(key, state, event) {
  if (event?.pointerType === 'touch') return
  if (state) hovered.add(key)
  else hovered.delete(key)
}
function setFocus(key, state, event) {
  if (!state && event.currentTarget.contains(event.relatedTarget)) return
  if (state) focused.add(key)
  else focused.delete(key)
}
function advance(key) {
  if (key === 'themes') {
    const i = themes.options.findIndex(option => option.id === activeTheme.value)
    activeTheme.value = themes.options[(i + 1) % themes.options.length].id
  } else if (key === 'content') {
    openQuestion.value = (openQuestion.value + 1) % content.questions.length
  } else if (key === 'booking') {
    room.value = (room.value + 1) % booking.rooms.length
  } else if (key === 'extras') {
    extraStep = (extraStep + 1) % extraSequence.length
    selected.value = [...extraSequence[extraStep]]
  } else if (key === 'settings') {
    activeSetting.value = (activeSetting.value + 1) % settings.items.length
  }
}
function tick() {
  const now = Date.now()
  for (const [key, delay] of Object.entries(intervals)) {
    const stopped = motionPaused.value || reducedMotion.value || document.hidden ||
      !visible.has(key) || hovered.has(key) || focused.has(key) || now < (manualUntil.get(key) || 0)
    if (stopped) { deadlines.delete(key); continue }
    if (!deadlines.has(key)) { deadlines.set(key, now + delay); continue }
    if (now >= deadlines.get(key)) {
      advance(key)
      deadlines.set(key, now + delay)
    }
  }
}
function syncMotionPreference() {
  reducedMotion.value = media.matches
  deadlines.clear()
}
function toggleMotion() {
  motionPaused.value = !motionPaused.value
  deadlines.clear()
}
onMounted(() => {
  media = window.matchMedia('(prefers-reduced-motion: reduce)')
  syncMotionPreference()
  if (media.addEventListener) media.addEventListener('change', syncMotionPreference)
  else media.addListener(syncMotionPreference)
  if (root.value && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const key = entry.target.dataset.demo
        if (entry.isIntersecting) visible.add(key)
        else { visible.delete(key); deadlines.delete(key) }
      }
    }, { threshold: 0.18 })
    root.value.querySelectorAll('[data-demo]').forEach(el => observer.observe(el))
    clock = window.setInterval(tick, 150)
  }
  // Warm the browser cache before the first automatic theme switch.
  Object.values(themeImages).forEach(src => { const photo = new Image(); photo.src = src })
})
onBeforeUnmount(() => {
  observer?.disconnect()
  if (clock !== undefined) window.clearInterval(clock)
  if (media?.removeEventListener) media.removeEventListener('change', syncMotionPreference)
  else media?.removeListener(syncMotionPreference)
})
</script>
<template>
  <section class="section fhwf-section" aria-labelledby="fhwf-heading">
    <div class="container"><div ref="root" class="fhwf" :class="{'fhwf-motion-paused': motionPaused}">
      <header class="fhwf-heading" data-fhw-reveal><h2 id="fhwf-heading">{{ heading.title }}</h2><p class="lead">{{ heading.description }}</p></header>
      <div class="fhwf-grid">
        <article class="fhwf-card fhwf-themes" data-fhw-reveal data-demo="themes"
          @pointerenter="setHover('themes', true, $event)" @pointerleave="setHover('themes', false, $event)"
          @focusin="setFocus('themes', true, $event)" @focusout="setFocus('themes', false, $event)">
          <div class="fhwf-head"><h3>{{ themes.title }}</h3><p>{{ themes.description }}</p></div>
          <div class="fhwf-theme-controls" aria-label="Example website theme"><button v-for="option in themes.options" :key="option.id" type="button" :class="{'is-active':activeTheme===option.id}" :aria-pressed="activeTheme===option.id" @click="selectTheme(option.id)"><i :style="{background:option.color}"></i>{{ option.label }}</button></div>
          <div class="fhwf-theme-preview"><WebsitePreview :key="activeTheme" :theme="activeTheme" :image="previewImage"/></div>
          <div class="fhwf-theme-foot"><span class="fhwf-note fhwf-note--light">Illustrative theme preview</span><span class="fhwf-theme-pagination" aria-hidden="true"><i v-for="option in themes.options" :key="option.id" :class="{'is-current': activeTheme === option.id}"></i></span></div>
        </article>
        <article class="fhwf-card fhwf-content" data-fhw-reveal data-demo="content"
          @pointerenter="setHover('content', true, $event)" @pointerleave="setHover('content', false, $event)"
          @focusin="setFocus('content', true, $event)" @focusout="setFocus('content', false, $event)">
          <div class="fhwf-head"><h3>{{ content.title }}</h3><p>{{ content.description }}</p></div>
          <div class="fhwf-content-body"><div class="fhwf-panel fhwf-faq"><span class="fhwf-panel-label">Frequently asked questions</span><div v-for="(item,i) in content.questions" :key="item.q" class="fhwf-question" :style="{'--i':i}"><button type="button" :aria-expanded="openQuestion===i" :aria-controls="'fhwf-answer-'+i" @click="selectQuestion(i)"><span>{{ item.q }}</span><span class="fhwf-plus" :class="{'is-open': openQuestion===i}" aria-hidden="true"></span></button><div :id="'fhwf-answer-'+i" class="fhwf-answer" :class="{'is-open':openQuestion===i}" :aria-hidden="openQuestion!==i"><div><p>{{ item.a }}</p></div></div></div></div>
          <div class="fhwf-panel fhwf-review"><div class="fhwf-review-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 4h16v12H9l-5 4z" stroke-linejoin="round"/><path d="M8 8h8m-8 4h5" stroke-linecap="round"/></svg></div><div><strong>{{ content.review.title }}</strong><small>{{ content.review.text }}</small></div></div></div>
          <span class="fhwf-note">Manage content from the console</span>
        </article>
        <article class="fhwf-card fhwf-booking" data-fhw-reveal data-demo="booking"
          @pointerenter="setHover('booking', true, $event)" @pointerleave="setHover('booking', false, $event)"
          @focusin="setFocus('booking', true, $event)" @focusout="setFocus('booking', false, $event)">
          <div class="fhwf-head"><h3>{{ booking.title }}</h3><p>{{ booking.description }}</p></div>
          <div class="fhwf-booking-body"><div class="fhwf-panel fhwf-reservation"><div class="fhwf-reservation-top"><span>Example stay</span><b>{{ booking.dates }}</b></div><div class="fhwf-room-list"><button v-for="(item,i) in booking.rooms" :key="item.name" :style="{'--i':i}" type="button" :aria-pressed="room===i" :class="{'is-selected':room===i}" @click="selectRoom(i)"><span class="fhwf-room-image" :class="'fhwf-room-image--'+i" aria-hidden="true"><svg viewBox="0 0 32 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 19V7m26 12V11H3m0 5h26M7 11V8h8v3m4 0V8h7v3" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span><strong>{{ item.name }}</strong><small>{{ money(item.rate) }} / night</small></span><i class="fhwf-radio" aria-hidden="true"></i></button></div><div class="fhwf-rate"><small>Selected room · sample rate</small><strong :key="room" class="fhwf-changing-value">{{ money(booking.rooms[room].rate) }}</strong></div></div></div>
          <span class="fhwf-note">Dates · Rooms · Live rates</span>
        </article>
        <article class="fhwf-card fhwf-extras" data-fhw-reveal data-demo="extras"
          @pointerenter="setHover('extras', true, $event)" @pointerleave="setHover('extras', false, $event)"
          @focusin="setFocus('extras', true, $event)" @focusout="setFocus('extras', false, $event)">
          <div class="fhwf-head"><h3>{{ extras.title }}</h3><p>{{ extras.description }}</p></div>
          <div class="fhwf-extras-body"><div class="fhwf-orbit" aria-hidden="true"><svg viewBox="0 0 180 120"><circle cx="90" cy="60" r="49" fill="none" stroke="#26310d" stroke-opacity=".2" stroke-dasharray="3 5"/><g class="fhwf-orbit-dots"><circle cx="41" cy="60" r="4" fill="#fff"/><circle cx="139" cy="60" r="5" fill="#153c94"/></g></svg><div class="fhwf-orbit-center"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 7h16v14H4zM9 7V5a3 3 0 016 0v2M12 10v7m-3-3.5h6" stroke-linejoin="round" stroke-linecap="round"/></svg><b>Extras</b></div></div><div class="fhwf-extra-list"><button v-for="(item,i) in extras.items" :key="item.id" :style="{'--i':i}" type="button" :aria-pressed="selected.includes(item.id)" :class="{'is-selected':selected.includes(item.id)}" @click="toggleExtra(item.id)"><span class="fhwf-extra-check" :class="{'is-checked':selected.includes(item.id)}">{{ selected.includes(item.id)?'✓':'+' }}</span><span><strong>{{ item.name }}</strong><small>{{ money(item.price) }}</small></span></button></div><div class="fhwf-extra-total"><span>Sample extras total</span><strong :key="total" class="fhwf-changing-value">{{ money(total) }}</strong></div></div>
        </article>
        <article class="fhwf-card fhwf-settings" data-fhw-reveal data-demo="settings"
          @pointerenter="setHover('settings', true, $event)" @pointerleave="setHover('settings', false, $event)"
          @focusin="setFocus('settings', true, $event)" @focusout="setFocus('settings', false, $event)">
          <div class="fhwf-head"><h3>{{ settings.title }}</h3><p>{{ settings.description }}</p></div>
          <div class="fhwf-settings-body"><div class="fhwf-settings-window"><div class="fhwf-settings-top"><span><i></i>Website settings</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" stroke-linecap="round"/></svg></div><div v-for="(item,i) in settings.items" :key="item.label" class="fhwf-setting-row" :class="{'is-demo-active': activeSetting === i}" :style="{'--i':i}"><div><strong>{{ item.label }}</strong><small>{{ item.value }}</small></div><span aria-hidden="true">↗</span></div></div><div class="fhwf-settings-caption"><span class="fhwf-settings-check" aria-hidden="true">✓</span><span><strong>One console</strong><small>Manage your website details</small></span></div></div>
          <span class="fhwf-note">Illustrative settings preview</span>
        </article>
      </div>
      <div class="fhwf-foot">
        <p class="fhwf-demo">Illustrative website previews · Example room rates, extras and theme names only</p>
        <button class="fhwf-motion-control" type="button" @click="toggleMotion" :aria-pressed="motionPaused">
          {{ motionPaused ? 'Resume motion' : 'Pause motion' }}
        </button>
      </div>
    </div></div>
  </section>
</template>
