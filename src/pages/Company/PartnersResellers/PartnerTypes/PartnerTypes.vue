<script setup>
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { partnerTypes, partners } from './PartnerTypes.js'
import './PartnerTypes.css'

const root = ref(null)
const track = ref(null)
const visible = ref(false)
const ready = ref(false)
const active = ref(0)

let observer = null
let reducedMotion = false

const total = partners.length
const pad = (n) => String(n).padStart(2, '0')
const current = computed(() => partners[active.value])

const getCards = () => [...(track.value?.querySelectorAll('.pt-card') ?? [])]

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
      class="pt"
      :class="{ 'pt--js': ready, 'pt--visible': visible }"
      role="region"
      aria-labelledby="partner-types-title"
    >
      <!-- Heading -->
      <header class="pt__heading pt__reveal">
        <h2 id="partner-types-title">{{ partnerTypes.title }}</h2>
        <p class="lead">{{ partnerTypes.description }}</p>
      </header>

      <div class="pt__layout pt__reveal">
        <!-- Left: counter, summary, controls -->
        <aside class="pt__side">
          <div class="pt__side-copy">
            <p class="pt__counter" aria-live="polite">
              <Transition name="pt-fade" mode="out-in">
                <span :key="active" class="pt__current">{{ pad(active + 1) }}</span>
              </Transition>
              <span class="pt__total">/{{ pad(total) }}</span>
            </p>

            <Transition name="pt-fade" mode="out-in">
              <p :key="current.id" class="pt__summary">{{ current.summary }}</p>
            </Transition>
          </div>

          <div class="pt__controls">
            <button
              type="button"
              class="pt__btn"
              aria-label="Previous partner type"
              @click="prev"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              class="pt__btn pt__btn--next"
              aria-label="Next partner type"
              @click="next"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </aside>

        <!-- Right: cards -->
        <div class="pt__carousel">
          <div
            ref="track"
            class="pt__track"
            role="region"
            aria-roledescription="carousel"
            aria-label="Partner types"
            tabindex="0"
            @scroll.passive="onScroll"
          >
            <article
              v-for="(item, index) in partners"
              :key="item.id"
              class="pt-card"
              :class="{ 'pt-card--active': index === active }"
              :aria-label="`${index + 1} of ${total}: ${item.title}`"
              @click="goTo(index)"
            >
              <img
                v-if="item.image"
                :src="item.image"
                :alt="item.alt"
                class="pt-card__image"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
              <div class="pt-card__shade" aria-hidden="true"></div>

              <div class="pt-card__top">
                <span class="pt-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                    <path v-for="d in item.icon" :key="d" :d="d" />
                  </svg>
                </span>
                <span class="pt-card__num" aria-hidden="true">{{ pad(index + 1) }}</span>
              </div>

              <div class="pt-card__body">
                <div class="pt-card__heading">
                  <h3 class="pt-card__title">{{ item.title }}</h3>
                  <span v-if="item.badge" class="pt-card__badge">{{ item.badge }}</span>
                </div>
                <p class="pt-card__text">{{ item.description }}</p>
                <a :href="item.href" class="pt-card__cta" @click.stop>{{ item.cta }}</a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  </CurvedSection>
</template>