<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import {
  intro,
  featured,
  releaseDate,
  images,
  previewItems
} from './ProductUpdateIntroData.js'
import './ProductUpdateIntro.css'

const root = ref(null)
let observer

onMounted(() => {
  if (!root.value ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)) return

  const cards = root.value.querySelectorAll('[data-pue-reveal]')
  root.value.classList.add('pue--animated')

  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting)
    })
  }, { threshold: 0.08 })

  cards.forEach(card => observer.observe(card))
})

onBeforeUnmount(() => observer?.disconnect())

function explore() {
  const heading = document.getElementById('product-release-notes')
  heading?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'instant' : 'smooth',
    block: 'start'
  })
  heading?.focus({ preventScroll: true })
}
</script>

<template>
  <CurvedSection tone="white">
    <div ref="root" class="pue-intro pue-editorial" aria-labelledby="pue-title">
      <div class="pue-grid">

        <!-- LEFT: editorial collage, heading at the bottom -->
        <article class="pue-card pue-theme" data-pue-reveal>
          <div class="pue-collage">
            <div class="pue-collage-copy">
              <p class="lead">{{ intro.description }}</p>

              <figure class="pue-photo pue-photo--small">
                <img
                  v-if="images.detail.src"
                  :src="images.detail.src"
                  :alt="images.detail.alt"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </div>

            <figure class="pue-photo pue-photo--large">
              <img
                v-if="images.feature.src"
                :src="images.feature.src"
                :alt="images.feature.alt"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>

          <div class="pue-copy">
            <span class="pue-label">{{ intro.label }}</span>

            <h2 id="pue-title">{{ intro.title }}</h2>

            <p class="pue-theme-note">{{ intro.note }}</p>

            <button type="button" class="pue-cta" @click="explore">
              {{ intro.button }}
            </button>
          </div>
        </article>

        <!-- RIGHT: original curved photograph composition -->
        <article v-if="featured" class="pue-card pue-book" data-pue-reveal>
          <img
            v-if="images.backdrop.src"
            class="pue-backdrop"
            :src="images.backdrop.src"
            alt=""
            loading="lazy"
            decoding="async"
          />
          <div class="pue-book-shade" aria-hidden="true"></div>

          <figure class="pue-photo pue-orb pue-orb--top">
            <img
              v-if="images.topRight.src"
              :src="images.topRight.src"
              alt=""
              loading="lazy"
              decoding="async"
            />
          </figure>

          <figure class="pue-photo pue-orb pue-orb--bottom">
            <img
              v-if="images.booking.src"
              :src="images.booking.src"
              alt=""
              loading="lazy"
              decoding="async"
            />
          </figure>

          <div class="pue-book-content">
            <div class="pue-book-top">
              <span class="pue-label">{{ featured.tag }} · {{ releaseDate }}</span>
              <h3>{{ featured.title }}</h3>
            </div>

            <p>{{ featured.description }}</p>

            <div class="pue-book-foot">
              <div class="pue-book-bottom">
                <span class="pue-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5" />
                  </svg>
                </span>

                <ul class="pue-pills" aria-label="Release details">
                  <li>{{ featured.module }}</li>
                  <li>{{ featured.tag }}</li>
                </ul>
              </div>

              <!-- SaaSBeds release card replaces the reference resort cutout. -->
              <div class="pue-release-panel">
                <div class="pue-release-head">
                  <div class="pue-release-brand">
                    <strong>SaaSBeds</strong>
                    <small>Product updates</small>
                  </div>
                  <span class="pue-release-badge">{{ featured.tag }}</span>
                </div>

                <div v-if="featured.image" class="pue-release-image">
                  <img :src="featured.image" :alt="featured.alt"
                    loading="lazy" decoding="async" />
                </div>

                <div v-else class="pue-release-list">
                  <div v-for="item in previewItems" :key="item" class="pue-release-row">
                    <span class="pue-release-check" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                        <path d="m6 12 4 4 8-8"/>
                      </svg>
                    </span>
                    <span>{{ item }}</span>
                  </div>
                </div>

                <small class="pue-release-caption">
                  {{ featured.sample ? 'Sample release · ' : '' }}{{ releaseDate }}
                </small>
              </div>
            </div>
          </div>
        </article>

      </div>
    </div>
  </CurvedSection>
</template>