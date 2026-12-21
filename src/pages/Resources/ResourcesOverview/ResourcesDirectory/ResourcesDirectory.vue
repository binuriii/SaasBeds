<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'
import { directoryHeading, featureGroups, integrationNodes, productUpdates } from './ResourcesDirectoryData.js'
import './ResourcesDirectory.css'

const root = ref(null)
const failedImages = ref({})
const operations = featureGroups.find(group => group.id === 'operations')
const distribution = featureGroups.find(group => group.id === 'distribution')
const revenue = featureGroups.find(group => group.id === 'revenue')
const customerStory = revenue.features[0]
const productUpdate = revenue.features[1]
const arrowPath = 'M7 17L17 7M7 7h10v10'
const icons = {
  newspaper: 'M4 4h16v16H4zM8 8h8M8 12h8M8 16h5',
  book: 'M12 7C9 4 5 4 2 5v15c4-1 7-1 10 2 3-3 6-3 10-2V5c-3-1-7-1-10 2zM12 7v15',
  library: 'M4 4h4v16H4zM10 4h4v16h-4zM16 5l4-1 3 15-4 1z',
  hotel: 'M3 21h18M5 21V3h14v18M9 7h1M14 7h1M9 11h1M14 11h1M10 21v-6h4v6',
  layers: 'M12 2L2 7l10 5 10-5-10-5zM2 12l10 5 10-5M2 17l10 5 10-5',
  calendar: 'M3 5h18v16H3zM7 2v6M17 2v6M3 10h18M7 14h3M14 14h3',
  card: 'M3 5h18v14H3zM3 10h18M7 15h4',
  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2c5 5 5 15 0 20M12 2c-5 5-5 15 0 20',
  chart: 'M3 3v18h18M7 16v-5M12 16V7M17 16V4',
  check: 'm6 12 4 4 8-8',
  sparkles: 'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2z'
}

let observer = null
onMounted(() => {
  if (!root.value || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  root.value.classList.add('rd--animated')
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-in-view', entry.isIntersecting)
      if (entry.isIntersecting) entry.target.classList.add('is-visible')
    })
  }, { threshold: 0.08 })
  root.value.querySelectorAll('[data-rd-reveal]').forEach(el => observer.observe(el))
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section id="resources-directory" ref="root" class="rd-section section rd" aria-labelledby="rd-title">
    <div class="container">
      <header class="rd__heading" data-rd-reveal>
        <h2 id="rd-title">{{ directoryHeading.title }}</h2>
        <p class="lead">{{ directoryHeading.description }}</p>
      </header>

      <div class="rd__grid">
        <!-- Knowledge library -->
        <article class="rd-card rd-operations" data-rd-reveal style="--i: 0">
          <div class="rd-card__head">
            <h3>{{ operations.title }}</h3>
            <p>{{ operations.description }}</p>
          </div>
          <div class="rd-library__list">
            <RouterLink v-for="(feature, index) in operations.features" :key="feature.href" :to="feature.href" class="rd-library__item" :style="{ '--index': index }">
              <span class="rd-library__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path :d="icons[feature.icon]" /></svg>
              </span>
              <span class="rd-library__text">
                <strong>{{ feature.name }}</strong>
                <small>{{ feature.description }}</small>
              </span>
              <span class="rd-library__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path :d="arrowPath" /></svg></span>
            </RouterLink>
          </div>
        </article>

        <!-- Integrations: connected nodes and travelling data pulses -->
        <article class="rd-card rd-distribution" data-rd-reveal style="--i: 1">
          <div class="rd-card__head">
            <h3>{{ distribution.title }}</h3>
            <p>{{ distribution.description }}</p>
          </div>
          <div class="rd-network" aria-hidden="true">
            <svg class="rd-network__connections" viewBox="0 0 420 240" preserveAspectRatio="none">
              <g v-for="(node, index) in integrationNodes" :key="node.label" :style="{ '--index': index }">
                <path class="rd-network__line" :d="node.path" pathLength="100" />
                <path class="rd-network__signal" :d="node.path" pathLength="100" />
              </g>
            </svg>
            <div class="rd-network__centre">
              <span class="rd-network__halo"></span>
              <svg viewBox="0 0 24 24"><path :d="icons.layers" /></svg>
              <strong>SaaSBeds</strong>
            </div>
            <div v-for="(node, index) in integrationNodes" :key="node.label" class="rd-network__node" :class="`rd-tone--${node.colour}`" :style="{ left: `${node.x / 420 * 100}%`, top: `${node.y / 240 * 100}%`, '--index': index }">
              <span class="rd-network__node-icon"><svg viewBox="0 0 24 24"><path :d="icons[node.icon]" /></svg></span>
              <small>{{ node.label }}</small>
            </div>
          </div>
          <RouterLink v-for="feature in distribution.features" :key="feature.href" :to="feature.href" class="rd-integration__link">
            {{ feature.name }}
            <span aria-hidden="true"><svg viewBox="0 0 24 24"><path :d="arrowPath" /></svg></span>
          </RouterLink>
        </article>

        <!-- Customer stories & insights -->
        <div class="rd-insights">
          <header class="rd-insights__head" data-rd-reveal><h3>{{ revenue.title }}</h3></header>
          <div class="rd-insights__grid">
            <RouterLink :to="customerStory.href" class="rd-card rd-story" data-rd-reveal style="--i: 0">
              <img v-if="customerStory.image && !failedImages.story" class="rd-photo" :src="customerStory.image" alt="" loading="lazy" decoding="async" @error="failedImages.story = true" />
              <div v-else class="rd-story__fallback" aria-hidden="true"><svg viewBox="0 0 24 24"><path :d="icons.hotel" /></svg></div>
              <div class="rd-photo-shade" aria-hidden="true"></div>
              <div class="rd-photo-content">
                <div class="rd-photo-text"><h3>{{ customerStory.name }}</h3><p>{{ customerStory.description }}</p></div>
                <span class="rd-photo-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path :d="arrowPath" /></svg></span>
              </div>
            </RouterLink>

            <!-- Product updates: compact release timeline replaces old progress window -->
            <RouterLink :to="productUpdate.href" class="rd-card rd-product" data-rd-reveal style="--i: 1">
              <img v-if="productUpdate.image && !failedImages.product" class="rd-photo" :src="productUpdate.image" alt="" loading="lazy" decoding="async" @error="failedImages.product = true" />
              <div class="rd-photo-shade" aria-hidden="true"></div>
              <div class="rd-release" aria-hidden="true">
                <div class="rd-release__header">
                  <span>What's new</span>
                  <span class="rd-release__badge"><i></i> Product updates</span>
                </div>
                <div class="rd-release__timeline">
                  <span class="rd-release__rail"></span>
                  <div v-for="(item, index) in productUpdates" :key="item.title" class="rd-release__item" :style="{ '--index': index }">
                    <span class="rd-release__marker" :class="`rd-tone--${item.colour}`"><svg viewBox="0 0 24 24"><path :d="icons[item.icon]" /></svg></span>
                    <span class="rd-release__text"><strong>{{ item.title }}</strong><small>{{ item.description }}</small></span>
                    <span class="rd-release__check"><svg viewBox="0 0 24 24"><path :d="icons.check" /></svg></span>
                  </div>
                </div>
              </div>
              <div class="rd-photo-content">
                <div class="rd-photo-text"><h3>{{ productUpdate.name }}</h3><p>{{ productUpdate.description }}</p></div>
                <span class="rd-photo-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path :d="arrowPath" /></svg></span>
              </div>
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
