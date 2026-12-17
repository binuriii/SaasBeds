<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { pressReleasesIntro, pressReleases } from './PressReleases.js'
import './PressReleases.css'

const root = ref(null)
const visible = ref(false)
const ready = ref(false)
const activeIndex = ref(0)

const total = pressReleases.length
const active = computed(() => pressReleases[activeIndex.value])
// The other releases, in order, starting after the active one
const others = computed(() =>
  Array.from({ length: total - 1 }, (_, i) => {
    const index = (activeIndex.value + 1 + i) % total
    return { index, item: pressReleases[index] }
  })
)
const pad = (n) => String(n).padStart(2, '0')

const select = (i) => { activeIndex.value = i }
const prev = () => select((activeIndex.value - 1 + total) % total)
const next = () => select((activeIndex.value + 1) % total)

let observer
onMounted(() => {
  if (!root.value) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    visible.value = true
    return
  }
  ready.value = true
  observer = new IntersectionObserver(([entry]) => { visible.value = entry.isIntersecting }, { threshold: 0.08 })
  observer.observe(root.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <CurvedSection tone="white">
    <div ref="root" class="pr" :class="{ 'pr--js': ready, 'pr--visible': visible }">
      <div class="pr__top pr__reveal">
        <header class="pr__heading">
          <h2 id="press-releases-title">{{ pressReleasesIntro.title }}</h2>
          <p class="lead">{{ pressReleasesIntro.description }}</p>
        </header>

        <div class="pr__buttons">
          <button type="button" class="pr__nav pr__nav--prev" aria-label="Previous press release" @click="prev">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" class="pr__nav pr__nav--next" aria-label="Next press release" @click="next">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>

      <div class="pr__layout pr__reveal" role="region" aria-labelledby="press-releases-title">
        <!-- LEFT: featured release + controls -->
        <div class="pr__left">
          <article
            :key="active.id"
            class="pr__featured"
            :class="[`pr__tone--${active.tone}`, { 'pr__featured--media': active.image }]"
            aria-live="polite"
          >
            <div v-if="active.image" class="pr__featured-media">
              <img :src="active.image" :alt="active.alt" loading="lazy" decoding="async" />
            </div>

            <div class="pr__featured-copy">
              <time class="pr__date" :datetime="active.dateTime || undefined">{{ active.date }}</time>
              <h3 class="pr__title">{{ active.title }}</h3>
              <p class="pr__summary">{{ active.summary }}</p>
              <a class="pr__cta" :href="active.href">
                {{ active.cta }}
              </a>
            </div>
          </article>

          <div class="pr__controls">
            <div class="pr__progress" aria-hidden="true">
              <span class="pr__progress-thumb" :style="{ width: `${100 / total}%`, transform: `translateX(${activeIndex * 100}%)` }"></span>
            </div>

            <span class="pr__count">{{ pad(activeIndex + 1) }} / {{ pad(total) }}</span>
          </div>
        </div>

        <!-- RIGHT: other releases + paragraph -->
        <div class="pr__right">
          <div class="pr__track" :class="{ 'pr__track--scroll': others.length > 2 }">
            <button
              v-for="{ index, item } in others"
              :key="item.id"
              type="button"
              class="pr__mini"
              :class="[`pr__tone--${item.tone}`, { 'pr__mini--media': item.image }]"
              :aria-label="`Show: ${item.title}`"
              @click="select(index)"
            >
              <img v-if="item.image" class="pr__mini-image" :src="item.image" alt="" loading="lazy" decoding="async" />

              <span class="pr__mini-copy">
                <span class="pr__date">{{ item.date }}</span>
                <span class="pr__mini-title">{{ item.title }}</span>
              </span>
            </button>
          </div>

          <div class="pr__more">
            <p>{{ pressReleasesIntro.more }}</p>
          </div>
        </div>
      </div>
    </div>
  </CurvedSection>
</template>