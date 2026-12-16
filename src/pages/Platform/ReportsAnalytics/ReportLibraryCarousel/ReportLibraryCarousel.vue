<script setup>
import { computed, nextTick, ref } from 'vue'
import { cards, libraryHeading } from './ReportLibraryCarouselData.js'

const track = ref(null)
const activeIndex = ref(0)
const total = cards.length

const activeCard = computed(() => cards[activeIndex.value])
const pad = (n) => String(n).padStart(2, '0')

const scrollToCard = async (index) => {
  const safeIndex = Math.max(0, Math.min(index, total - 1))
  activeIndex.value = safeIndex

  await nextTick()

  const container = track.value
  if (!container) return

  const target = container.querySelectorAll('.rlib__card')[safeIndex]
  if (!target) return

  const left =
    container.scrollLeft +
    target.getBoundingClientRect().left -
    container.getBoundingClientRect().left

  container.scrollTo({ left, behavior: 'smooth' })
}

const previousCard = () =>
  scrollToCard(activeIndex.value <= 0 ? total - 1 : activeIndex.value - 1)

const nextCard = () =>
  scrollToCard(activeIndex.value >= total - 1 ? 0 : activeIndex.value + 1)

const handleScroll = () => {
  const container = track.value
  if (!container) return

  const items = [...container.querySelectorAll('.rlib__card')]
  if (!items.length) return

  // at the very end the last card can't reach the left edge
  if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 4) {
    activeIndex.value = items.length - 1
    return
  }

  const containerLeft = container.getBoundingClientRect().left
  let closestIndex = 0
  let closestDistance = Infinity

  items.forEach((item, index) => {
    const distance = Math.abs(item.getBoundingClientRect().left - containerLeft)
    if (distance < closestDistance) {
      closestDistance = distance
      closestIndex = index
    }
  })

  activeIndex.value = closestIndex
}
</script>

<template>
  <section id="report-library" class="section rlib">
    <div class="container">
      <!-- heading (centered) -->
      <div class="rlib__head stack reveal">
        <h2>{{ libraryHeading.title }}</h2>
        <p class="lead text-muted">{{ libraryHeading.description }}</p>
      </div>

      <div class="rlib__layout">
        <!-- left info -->
        <aside class="rlib__info">
          <div>
            <div class="rlib__counter">
              <span class="rlib__current">{{ pad(activeIndex + 1) }}</span>
              <span class="rlib__total">/{{ pad(total) }}</span>
            </div>

            <p class="rlib__desc">{{ activeCard.description }}</p>
          </div>

          <div class="rlib__arrows">
            <button type="button" class="rlib__arrow" aria-label="Previous category" @click="previousCard">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 7l-5 5 5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M9 12h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              </svg>
            </button>

            <button type="button" class="rlib__arrow rlib__arrow--dark" aria-label="Next category" @click="nextCard">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M10 7l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M15 12H7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              </svg>
            </button>
          </div>
        </aside>

        <!-- carousel -->
        <div class="rlib__carousel">
          <div ref="track" class="rlib__track" @scroll.passive="handleScroll">
            <article
              v-for="(card, index) in cards"
              :key="card.id"
              class="rlib__card"
              :class="{ 'rlib__card--active': activeIndex === index }"
              @click="scrollToCard(index)"
            >
              <div class="rlib__media">
                <img
                  v-if="card.image"
                  :src="card.image"
                  :alt="card.alt"
                  loading="lazy"
                  draggable="false"
                  class="rlib__img"
                />
              </div>

              <div class="rlib__overlay"></div>
              <div class="rlib__tint"></div>

              <div class="rlib__top">
                <span class="rlib__num">{{ pad(index + 1) }}</span>
              </div>

              <div class="rlib__content">
                <h3>{{ card.title }}</h3>
                <p>{{ card.text }}</p>
                <p class="rlib__note">{{ card.note }}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped src="./ReportLibraryCarousel.css"></style>