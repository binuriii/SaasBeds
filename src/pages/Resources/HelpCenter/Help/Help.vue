<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { intro, topics, categories } from './Help.js'
import './Help.css'

const query = ref('')
const selected = ref('')
const input = ref(null)
const track = ref(null)
const canPrev = ref(false)
const canNext = ref(false)

const results = computed(() => {
  const term = query.value.trim().toLowerCase()
  return topics.filter(item =>
    (!selected.value || item.category === selected.value) &&
    `${item.category} ${item.title} ${item.text}`.toLowerCase().includes(term))
})

function updateEdges() {
  const el = track.value
  if (!el) return
  canPrev.value = el.scrollLeft > 4
  canNext.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4
}
function move(direction) {
  track.value.scrollBy({ left: direction * track.value.clientWidth, behavior: 'smooth' })
}
function shortcut(event) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    input.value.focus()
  }
}
watch([query, selected], () => nextTick(() => {
  track.value.scrollLeft = 0
  updateEdges()
}))
onMounted(() => {
  updateEdges()
  window.addEventListener('resize', updateEdges)
  window.addEventListener('keydown', shortcut)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', updateEdges)
  window.removeEventListener('keydown', shortcut)
})
</script>

<template>
  <CurvedSection tone="white">
    <div class="hc">
      <header class="hc__head">
        <h2>{{ intro.title }}</h2>
        <p class="lead">{{ intro.description }}</p>
      </header>

      <label class="hc__search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
        <input ref="input" v-model="query" type="search" aria-label="Search help" placeholder="Search guides, rates, reports or billing" />
        <kbd aria-hidden="true">⌘K</kbd>
      </label>

      <div class="hc__chips" role="group" aria-label="Categories">
        <button v-for="name in categories" :key="name" type="button" :aria-pressed="selected === name"
          @click="selected = selected === name ? '' : name">{{ name }}</button>
      </div>

      <div class="hc__bar">
        <h3>Featured topics</h3>
        <div class="hc__arrows">
          <button type="button" aria-label="Previous topics" :disabled="!canPrev" @click="move(-1)">‹</button>
          <button type="button" aria-label="Next topics" :disabled="!canNext" @click="move(1)">›</button>
        </div>
      </div>

      <div ref="track" class="hc__track" @scroll.passive="updateEdges">
        <a v-for="item in results" :key="item.href" :href="item.href" class="hc__card">
          <span class="hc__top"><span class="hc__tag">{{ item.category }}</span><span aria-hidden="true">→</span></span>
          <h4>{{ item.title }}</h4>
          <p>{{ item.text }}</p>
        </a>
      </div>
      <p v-if="!results.length" role="status">No topics found. Try another word or category.</p>
    </div>
  </CurvedSection>
</template>