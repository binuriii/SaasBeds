<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import {
  ourStory,
  mission,
  storyImage,
  founded,
  numbers
} from './OurStory.js'
import './OurStory.css'

const root = ref(null)
const visible = ref(false)
const ready = ref(false)

let observer = null

onMounted(() => {
  if (!root.value) return

  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  ) {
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
      class="os"
      :class="{ 'os--js': ready, 'os--visible': visible }"
      role="region"
      aria-labelledby="our-story-title"
    >
      <!-- Heading -->
      <header class="os__heading os__reveal">
        <h2 id="our-story-title">{{ ourStory.title }}</h2>
        <p class="lead">{{ ourStory.story }}</p>
      </header>

      <!-- Three cards -->
      <div class="os__grid os__reveal">
        <!-- Mission -->
        <article class="os-card os-mission">
          <span class="os-mission__icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M3 21h18M5 21V8l7-5 7 5v13" />
              <path d="M9 21v-6h6v6" />
            </svg>
          </span>

          <p class="os-mission__text">
            <template v-for="(part, index) in mission.parts" :key="index">
              <span :class="{ 'is-dim': part.dim }">{{ part.text }}</span>{{ ' ' }}
            </template>
          </p>

          <span class="os-mission__pill">
            <span class="os-mission__dot" aria-hidden="true"></span>
            {{ mission.pill }}
          </span>
        </article>

        <!-- Image -->
        <article class="os-card os-image">
          <img
            v-if="storyImage.image"
            :src="storyImage.image"
            :alt="storyImage.alt"
            loading="lazy"
            decoding="async"
          />
          <span class="os-image__pill">{{ storyImage.pill }}</span>
        </article>

        <!-- Founded -->
        <article class="os-card os-founded">
          <p class="os-founded__year">{{ founded.year }}</p>
          <p class="os-founded__label">{{ founded.label }}</p>
          <p class="os-founded__desc">{{ founded.description }}</p>

          <ul class="os-founded__rows">
            <li
              v-for="row in founded.rows"
              :key="row.label"
              class="os-founded__row"
            >
              <span class="os-founded__row-label">{{ row.label }}</span>
              <span class="os-founded__row-value">{{ row.value }}</span>
            </li>
          </ul>
        </article>
      </div>

      <!-- Numbers -->
      <div class="os-numbers os__reveal">
        <h3 class="os-numbers__title">{{ numbers.title }}</h3>
        <ul class="os-numbers__list">
          <li v-for="item in numbers.items" :key="item.label" class="os-stat">
            <span class="os-stat__value">{{ item.value }}</span>
            <span class="os-stat__label">{{ item.label }}</span>
          </li>
        </ul>
      </div>
    </div>
  </CurvedSection>
</template>