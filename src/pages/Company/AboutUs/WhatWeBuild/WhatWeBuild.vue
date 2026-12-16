<script setup>
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { whatWeBuild, builds } from './WhatWeBuild.js'
import './WhatWeBuild.css'

const root = ref(null)
const track = ref(null)
const visible = ref(false)
const ready = ref(false)
const active = ref(0)

let observer = null
let reducedMotion = false

const total = builds.length
const pad = (n) => String(n).padStart(2, '0')
const current = computed(() => builds[active.value])

const getCards = () => [...(track.value?.querySelectorAll('.wb-card') ?? [])]

const maxScroll = () => {
  const el = track.value
  return el ? el.scrollWidth - el.clientWidth : 0
}

const goTo = async (index) => {
  const nextIndex = Math.max(0, Math.min(index, total - 1))
  active.value = nextIndex

  await nextTick()

  const cards = getCards()
  const target = cards[nextIndex]
  if (!track.value || !target) return

  // Clamp so the last cards end flush with the right edge (no empty space)
  const left = Math.min(target.offsetLeft - cards[0].offsetLeft, maxScroll())

  track.value.scrollTo({
    left,
    behavior: reducedMotion ? 'auto' : 'smooth'
  })
}

// Arrows wrap around
const prev = () => goTo(active.value <= 0 ? total - 1 : active.value - 1)
const next = () => goTo(active.value >= total - 1 ? 0 : active.value + 1)

const onScroll = () => {
  const container = track.value
  const cards = getCards()
  if (!container || !cards.length) return

  // At the very end, the last card is the active one
  if (container.scrollLeft >= maxScroll() - 2) {
    active.value = total - 1
    return
  }

  const left = container.getBoundingClientRect().left
  let closest = 0
  let best = Infinity

  cards.forEach((card, i) => {
    const d = Math.abs(card.getBoundingClientRect().left - left)
    if (d < best) {
      best = d
      closest = i
    }
  })

  active.value = closest
}

onMounted(() => {
  if (!root.value) return

  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    visible.value = true
    return
  }

  ready.value = true

  observer = new IntersectionObserver(
    ([entry]) => {
      visible.value = entry.isIntersecting
    },
    { threshold: 0.08 }
  )

  observer.observe(root.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <CurvedSection tone="white">
    <div
      ref="root"
      class="wb"
      :class="{ 'wb--js': ready, 'wb--visible': visible }"
      role="region"
      aria-labelledby="what-we-build-title"
    >
      <!-- Heading -->
      <header class="wb__heading wb__reveal">
        <h2 id="what-we-build-title">{{ whatWeBuild.title }}</h2>
        <p class="lead">{{ whatWeBuild.description }}</p>
      </header>

      <div class="wb__layout wb__reveal">
        <!-- Left: counter, summary, controls -->
        <aside class="wb__side">
          <div class="wb__side-copy">
            <p class="wb__counter" aria-live="polite">
              <Transition name="wb-fade" mode="out-in">
                <span :key="active" class="wb__current">{{ pad(active + 1) }}</span>
              </Transition>
              <span class="wb__total">/{{ pad(total) }}</span>
            </p>

            <Transition name="wb-fade" mode="out-in">
              <p :key="current.id" class="wb__summary">{{ current.summary }}</p>
            </Transition>
          </div>

          <div class="wb__controls">
            <button
              type="button"
              class="wb__btn"
              aria-label="Previous module"
              @click="prev"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              class="wb__btn wb__btn--next"
              aria-label="Next module"
              @click="next"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </aside>

        <!-- Right: cards -->
        <div class="wb__carousel">
          <div
            ref="track"
            class="wb__track"
            role="region"
            aria-roledescription="carousel"
            aria-label="What we build"
            tabindex="0"
            @scroll.passive="onScroll"
          >
            <article
              v-for="(item, index) in builds"
              :key="item.id"
              class="wb-card"
              :class="{ 'wb-card--active': index === active }"
              :aria-label="`${index + 1} of ${total}: ${item.title}`"
              @click="goTo(index)"
            >
              <img
                v-if="item.image"
                :src="item.image"
                :alt="item.alt"
                class="wb-card__image"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
              <div class="wb-card__shade" aria-hidden="true"></div>

              <div class="wb-card__top">
                <span class="wb-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                    <path v-for="d in item.icon" :key="d" :d="d" />
                  </svg>
                </span>
                <span class="wb-card__num" aria-hidden="true">{{ pad(index + 1) }}</span>
              </div>

              <div class="wb-card__body">
                <div class="wb-card__heading">
                  <h3 class="wb-card__title">{{ item.title }}</h3>
                  <span v-if="item.badge" class="wb-card__badge">{{ item.badge }}</span>
                </div>
                <p class="wb-card__text">{{ item.description }}</p>
                <a :href="item.href" class="wb-card__cta" @click.stop>Explore More</a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  </CurvedSection>
</template>