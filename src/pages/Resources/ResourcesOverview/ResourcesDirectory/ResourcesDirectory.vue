<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'

import {
  directoryHeading,
  featureGroups
} from './ResourcesDirectoryData.js'

import './ResourcesDirectory.css'

const root = ref(null)
const storyImageFailed = ref(false)
const productImageFailed = ref(false)

const getGroup = id =>
  featureGroups.find(group => group.id === id)

const operations = getGroup('operations')
const distribution = getGroup('distribution')
const revenue = getGroup('revenue')
const administration = getGroup('administration')

const customerStory = revenue.features[0]
const productUpdate = revenue.features[1]

const productImage =
  productUpdate.image ||
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85'

const arrowPath = 'M7 17L17 7M7 7h10v10'

const icons = {
  newspaper: 'M4 4h16v16H4zM8 8h8M8 12h8M8 16h5',

  book: 'M12 7C9 4 5 4 2 5v15c4-1 7-1 10 2 3-3 6-3 10-2V5c-3-1-7-1-10 2zM12 7v15',

  library: 'M4 4h4v16H4zM10 4h4v16h-4zM16 5l4-1 3 15-4 1z',

  hotel: 'M3 21h18M5 21V3h14v18M9 7h1M14 7h1M9 11h1M14 11h1M10 21v-6h4v6',

  layers: 'M12 2L2 7l10 5 10-5-10-5zM2 12l10 5 10-5M2 17l10 5 10-5',

  headphones: 'M3 14v-3a9 9 0 0 1 18 0v3M3 13h3v7H3zM18 13h3v7h-3z',

  help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9 9a3 3 0 1 1 4 3c-1 1-1 2-1 3M12 18h.01',

  calendar: 'M3 5h18v16H3zM7 2v6M17 2v6M3 10h18M7 14h3M14 14h3',

  card: 'M3 5h18v14H3zM3 10h18M7 15h4',

  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2c5 5 5 15 0 20M12 2c-5 5-5 15 0 20',

  chart: 'M3 3v18h18M7 16v-5M12 16V7M17 16V4',

  check: 'm6 12 4 4 8-8',

  sparkles: 'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2z'
}

const integrationNodes = [
  {
    icon: 'calendar',
    position: 'top-left',
    colour: 'blue'
  },
  {
    icon: 'card',
    position: 'top-right',
    colour: 'pink'
  },
  {
    icon: 'globe',
    position: 'bottom-left',
    colour: 'green'
  },
  {
    icon: 'chart',
    position: 'bottom-right',
    colour: 'lime'
  }
]

const releaseItems = [
  {
    title: 'New features',
    icon: 'sparkles'
  },
  {
    title: 'System improvements',
    icon: 'layers'
  },
  {
    title: 'Performance updates',
    icon: 'chart'
  }
]

// ==========================================
// SCROLL ANIMATIONS
// ==========================================

let observer = null
let animationObserver = null

onMounted(() => {
  if (!root.value) return

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (
    reducedMotion ||
    !('IntersectionObserver' in window)
  ) {
    return
  }

  root.value.classList.add('rd--animated')

  observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer?.unobserve(entry.target)
        }
      })
    },
    {
      threshold: 0.08
    }
  )

  root.value
    .querySelectorAll('[data-rd-reveal]')
    .forEach(element => {
      observer.observe(element)
    })

  animationObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle(
          'is-playing',
          entry.isIntersecting
        )
      })
    },
    {
      threshold: 0.1
    }
  )

  root.value
    .querySelectorAll('[data-rd-animation]')
    .forEach(element => {
      animationObserver.observe(element)
    })
})

onBeforeUnmount(() => {
  observer?.disconnect()
  animationObserver?.disconnect()
})
</script>

<template>
  <section
    id="resources-directory"
    class="rd-section section"
    aria-labelledby="rd-title"
  >
    <div class="container">
      <div ref="root" class="rd">

        <!-- SECTION HEADING -->

        <header
          class="rd__heading"
          data-rd-reveal
        >
          <h2 id="rd-title">
            {{ directoryHeading.title }}
          </h2>

          <p class="lead">
            {{ directoryHeading.description }}
          </p>
        </header>

        <div class="rd__grid">

          <!-- KNOWLEDGE LIBRARY -->

          <article
            class="rd-card rd-operations"
            data-rd-reveal
            style="--delay: 0ms"
          >
            <div class="rd-card__head">
              <h3>{{ operations.title }}</h3>
              <p>{{ operations.description }}</p>
            </div>

            <div class="rd-library__list">
              <RouterLink
                v-for="(feature, index) in operations.features"
                :key="feature.href"
                :to="feature.href"
                class="rd-library__item"
                :style="{ '--index': index }"
              >
                <span class="rd-library__icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path :d="icons[feature.icon]" />
                  </svg>
                </span>

                <span class="rd-library__text">
                  <strong>{{ feature.name }}</strong>
                  <small>{{ feature.description }}</small>
                </span>

                <span class="rd-library__arrow">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path :d="arrowPath" />
                  </svg>
                </span>
              </RouterLink>
            </div>
          </article>

          <!-- INTEGRATIONS -->

          <article
            class="rd-card rd-distribution"
            data-rd-reveal
            style="--delay: 100ms"
          >
            <div class="rd-card__head">
              <h3>{{ distribution.title }}</h3>
              <p>{{ distribution.description }}</p>
            </div>

            <div
              class="rd-network"
              data-rd-animation
              aria-hidden="true"
            >
              <div class="rd-network__ring"></div>

              <div
                class="rd-network__ring rd-network__ring--outer"
              ></div>

              <svg
                class="rd-network__connections"
                viewBox="0 0 400 220"
                preserveAspectRatio="none"
              >
                <path d="M200 110L70 40" />
                <path d="M200 110L330 40" />
                <path d="M200 110L70 180" />
                <path d="M200 110L330 180" />
              </svg>

              <div class="rd-network__centre">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path :d="icons.layers" />
                </svg>

                <span>SaaSBeds</span>
              </div>

              <div
                v-for="node in integrationNodes"
                :key="node.position"
                class="rd-network__node"
                :class="[
                  `rd-network__node--${node.position}`,
                  `rd-network__node--${node.colour}`
                ]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path :d="icons[node.icon]" />
                </svg>
              </div>
            </div>

            <RouterLink
              v-for="feature in distribution.features"
              :key="feature.href"
              :to="feature.href"
              class="rd-integration__link"
            >
              <span>{{ feature.name }}</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path :d="arrowPath" />
              </svg>
            </RouterLink>
          </article>

          <!-- CUSTOMER STORIES & INSIGHTS -->

          <article
            class="rd-card rd-revenue"
            data-rd-reveal
          >
            <div class="rd-card__head">
              <h3>{{ revenue.title }}</h3>
            </div>

            <div class="rd-insights__grid">

              <!-- CUSTOMER STORIES -->

              <RouterLink
                :to="customerStory.href"
                class="rd-story"
              >
                <div class="rd-story__background">
                  <img
                    v-if="customerStory.image && !storyImageFailed"
                    :src="customerStory.image"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    @error="storyImageFailed = true"
                  />

                  <svg
                    v-else
                    class="rd-story__fallback"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1"
                    aria-hidden="true"
                  >
                    <path :d="icons.hotel" />
                  </svg>
                </div>

                <div
                  class="rd-story__gradient"
                  aria-hidden="true"
                ></div>

                <div class="rd-story__content">
                  <div class="rd-story__text">
                    <h3>{{ customerStory.name }}</h3>
                    <p>{{ customerStory.description }}</p>
                  </div>

                  <span class="rd-story__arrow">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.7"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path :d="arrowPath" />
                    </svg>
                  </span>
                </div>
              </RouterLink>

              <!-- PRODUCT UPDATES -->

              <RouterLink
                :to="productUpdate.href"
                class="rd-product"
              >
                <!-- ORIGINAL COLOUR BACKGROUND IMAGE -->

                <div class="rd-product__background">
                  <img
                    v-if="!productImageFailed"
                    :src="productImage"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    @error="productImageFailed = true"
                  />
                </div>

                <!-- BLACK BOTTOM GRADIENT ONLY -->

                <div
                  class="rd-product__gradient"
                  aria-hidden="true"
                ></div>

                <!-- ANIMATED SOFTWARE WINDOW -->

                <div
                  class="rd-product__visual"
                  data-rd-animation
                  aria-hidden="true"
                >
                  <div class="rd-release__glow"></div>

                  <div
                    class="rd-release__back-panel"
                  ></div>

                  <div class="rd-release">

                    <div class="rd-release__header">
                      <div class="rd-release__dots">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>

                      <span class="rd-release__header-title">
                        SaaSBeds
                      </span>

                      <span class="rd-release__status"></span>
                    </div>

                    <div class="rd-release__body">
                      <div
                        v-for="(item, index) in releaseItems"
                        :key="item.title"
                        class="rd-release__item"
                        :style="{ '--item-index': index }"
                      >
                        <div class="rd-release__icon">
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <path :d="icons[item.icon]" />
                          </svg>
                        </div>

                        <div class="rd-release__item-content">
                          <strong>{{ item.title }}</strong>

                          <div class="rd-release__progress">
                            <span></span>
                          </div>
                        </div>

                        <div class="rd-release__check">
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <path :d="icons.check" />
                          </svg>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

                <!-- PRODUCT UPDATES CONTENT -->

                <div class="rd-product__content">
                  <div class="rd-product__text">
                    <h3>{{ productUpdate.name }}</h3>
                    <p>{{ productUpdate.description }}</p>
                  </div>

                  <span class="rd-product__arrow">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.7"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path :d="arrowPath" />
                    </svg>
                  </span>
                </div>
              </RouterLink>

            </div>
          </article>

          <!-- HELP & SUPPORT -->

          <article
            class="rd-card rd-admin"
            data-rd-reveal
          >
            <div class="rd-support__heading">
              <h3>{{ administration.title }}</h3>
              <p>{{ administration.description }}</p>
            </div>

            <div class="rd-support__links">
              <component
                v-for="feature in administration.features"
                :key="feature.href"
                :is="
                  feature.href.startsWith('#')
                    ? 'a'
                    : RouterLink
                "
                :to="
                  feature.href.startsWith('#')
                    ? undefined
                    : feature.href
                "
                :href="
                  feature.href.startsWith('#')
                    ? feature.href
                    : undefined
                "
                class="rd-support__link"
              >
                <span class="rd-support__icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path :d="icons[feature.icon]" />
                  </svg>
                </span>

                <span class="rd-support__text">
                  <strong>{{ feature.name }}</strong>

                  <small v-if="feature.description">
                    {{ feature.description }}
                  </small>
                </span>
              </component>
            </div>
          </article>

        </div>
      </div>
    </div>
  </section>
</template>