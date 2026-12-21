<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { mediaCoverageIntro, mediaCoverage } from './MediaCoverage.js'
import './MediaCoverage.css'

const root = ref(null)
const track = ref(null)
const canPrev = ref(false)
const canNext = ref(true)

const updateEdges = () => {
  const el = track.value
  if (!el) return
  canPrev.value = el.scrollLeft > 4
  canNext.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4
}
const scrollByCard = (dir) => {
  const el = track.value
  if (!el) return
  const card = el.querySelector('.mc__card')
  const step = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || 0) : el.clientWidth * 0.8
  el.scrollBy({ left: dir * step, behavior: 'smooth' })
}

let observer
onMounted(() => {
  updateEdges()
  window.addEventListener('resize', updateEdges)
  if (!root.value || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  root.value.classList.add('mc--animated')
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-in-view', entry.isIntersecting)
      if (entry.isIntersecting) entry.target.classList.add('is-visible')
    })
  }, { threshold: 0.12 })
  root.value.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el))
})
onBeforeUnmount(() => {
  observer?.disconnect()
  window.removeEventListener('resize', updateEdges)
})
</script>

<template>
  <section ref="root" class="mc section" aria-labelledby="media-coverage-title">
    <div class="container">
      <header class="mc__head" data-reveal>
        <h2 id="media-coverage-title">{{ mediaCoverageIntro.title }}</h2>
        <p class="lead">{{ mediaCoverageIntro.description }}</p>
      </header>

      <div class="mc__controls" data-reveal>
        <div class="mc__buttons">
          <button type="button" class="mc__nav mc__nav--prev" aria-label="Previous articles" :disabled="!canPrev" @click="scrollByCard(-1)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" class="mc__nav mc__nav--next" aria-label="Next articles" :disabled="!canNext" @click="scrollByCard(1)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>

      <div ref="track" class="mc__track" data-reveal style="--i:1" @scroll.passive="updateEdges">
        <article v-for="item in mediaCoverage" :key="item.id" class="mc__card">
          <a class="mc__media" :class="`mc__tone--${item.tone}`" :href="item.href" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">
            <img v-if="item.image" class="mc__photo" :src="item.image" :alt="item.alt" loading="lazy" decoding="async" />

            <!-- Article preview card (decorative UI inside the image area) -->
            <span class="mc__ui" aria-hidden="true">
              <span class="mc__ui-head">
                <span class="mc__ui-logo">
                  <img v-if="item.logo" :src="item.logo" alt="" loading="lazy" decoding="async" />
                  <template v-else>{{ item.publication.charAt(0) }}</template>
                </span>
                <span class="mc__ui-who">
                  <strong>{{ item.publication }}</strong>
                  <small>{{ item.date }}</small>
                </span>
              </span>

              <span class="mc__ui-box">
                <span class="mc__bar mc__bar--head"></span>
                <span class="mc__bar mc__bar--head mc__bar--short"></span>
                <span class="mc__bar"></span>
                <span class="mc__bar mc__bar--mid"></span>
                <span class="mc__bar mc__bar--short"></span>
              </span>

              <span class="mc__ui-row">
                <span class="mc__ui-chip mc__ui-chip--dark">{{ item.cta }}</span>
                <span class="mc__ui-chip">{{ item.publication }}</span>
              </span>
            </span>
          </a>

          <div class="mc__copy">
            <p class="mc__meta">
              <span>{{ item.publication }}</span>
              <span aria-hidden="true">·</span>
              <time :datetime="item.dateTime || undefined">{{ item.date }}</time>
            </p>
            <h3 class="mc__title">{{ item.title }}</h3>
            <a class="mc__link" :href="item.href" target="_blank" rel="noopener noreferrer">
              {{ item.cta }}
              <span class="mc__sr"> (opens in a new tab)</span>
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>