<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import {
  resortsIncludedIntro,
  packagesCard,
  fnbCard,
  operationsCard,
  b2bCard
} from './ResortsIncludedData.js'
import './ResortsIncluded.css'

const root = ref(null)
let observer

onMounted(() => {
  if (!root.value) return
  const els = root.value.querySelectorAll('[data-ri-reveal]')
  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  ) {
    els.forEach((el) => el.classList.add('is-visible'))
    return
  }
  root.value.classList.add('ri--animated')
  observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) =>
        entry.target.classList.toggle('is-visible', entry.isIntersecting)
      ),
    { threshold: 0.08 }
  )
  els.forEach((el) => observer.observe(el))
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section class="ri-section section" aria-labelledby="resorts-included-title">
    <div class="container">
      <div ref="root" class="ri">
        <header class="ri__head" data-ri-reveal>
          <h2 id="resorts-included-title">{{ resortsIncludedIntro.title }}</h2>
          <p class="lead">{{ resortsIncludedIntro.description }}</p>
        </header>

        <div class="ri__bento">
          <!-- 01 · Top-left card: Packages -->
          <article class="ri-card ri-card--packages" data-ri-reveal style="--ri-i: 0">
            <div class="ri-card__copy">
              <h3>{{ packagesCard.title }}</h3>
              <p>{{ packagesCard.description }}</p>
            </div>

            <div class="ri-packages__media">
              <img
                v-if="packagesCard.image"
                :src="packagesCard.image"
                :alt="packagesCard.alt"
                loading="lazy"
                decoding="async"
              />
              <div class="ri-packages__shade" aria-hidden="true"></div>

              <div class="ri-packages__pills" aria-label="Included package capabilities">
                <span
                  v-for="pill in packagesCard.pills"
                  :key="pill"
                  class="ri-packages__pill"
                >
                  {{ pill }}
                </span>

                <span class="ri-packages__arrow" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </span>

                <span class="ri-packages__pill">{{ packagesCard.endPill }}</span>
              </div>
            </div>
          </article>

          <!-- 02 · Top-middle card: Food and beverage -->
          <article class="ri-card ri-card--fnb" data-ri-reveal style="--ri-i: 1">
            <div class="ri-card__copy">
              <h3>{{ fnbCard.title }}</h3>
              <p>{{ fnbCard.description }}</p>
            </div>

            <div class="ri-fnb__diagram">
              <svg
                class="ri-fnb__lines"
                viewBox="0 0 320 140"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M160 28 C 110 34, 62 56, 36 106"
                  stroke="#c8d8ee"
                  stroke-width="1.4"
                  stroke-dasharray="4 4"
                />
                <path
                  d="M160 28 C 138 50, 124 76, 118 112"
                  stroke="#c8d8ee"
                  stroke-width="1.4"
                  stroke-dasharray="4 4"
                />
                <path
                  d="M160 28 C 182 50, 196 76, 202 112"
                  stroke="#c8d8ee"
                  stroke-width="1.4"
                  stroke-dasharray="4 4"
                />
                <path
                  d="M160 28 C 210 34, 258 56, 284 106"
                  stroke="#c8d8ee"
                  stroke-width="1.4"
                  stroke-dasharray="4 4"
                />
              </svg>

              <div class="ri-fnb__hub" :title="fnbCard.hubLabel">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="12" rx="2.5" />
                  <path d="M8 20h8M12 16v4" />
                </svg>
                <span class="ri-fnb__hub-dot" aria-hidden="true"></span>
              </div>

              <ul class="ri-fnb__nodes">
                <li
                  v-for="(node, idx) in fnbCard.nodes"
                  :key="node.id"
                  class="ri-fnb__node"
                  :class="[`ri-fnb__node--${idx}`, `ri-tone--${node.tone}`]"
                >
                  <span class="ri-fnb__circle" aria-hidden="true">
                    <svg
                      v-if="node.icon === 'utensils'"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.7"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M16 3v18M16 3c3 0 4 3 4 6s-1 5-4 5" />
                    </svg>
                    <svg
                      v-else-if="node.icon === 'glass'"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.7"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M6 3h12l-6 8-6-8ZM12 11v10M8 21h8" />
                    </svg>
                    <svg
                      v-else-if="node.icon === 'folio'"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.7"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
                      <path d="M9 8h6M9 12h6" />
                    </svg>
                    <svg
                      v-else
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.7"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="3" y="4" width="18" height="12" rx="2" />
                      <path d="m8 10 2.5 2.5L16 7.5M8 20h8" />
                    </svg>
                    <i class="ri-fnb__status"></i>
                  </span>
                  <small>{{ node.label }}</small>
                </li>
              </ul>
            </div>
          </article>

          <!-- 03 · Bottom-left wide card: Operations -->
          <article class="ri-card ri-card--ops" data-ri-reveal style="--ri-i: 2">
            <div class="ri-ops__copy">
              <h3>{{ operationsCard.title }}</h3>
              <p>{{ operationsCard.description }}</p>

              <div class="ri-ops__tags">
                <span class="ri-ops__tag ri-ops__tag--dark">{{ operationsCard.primaryTag }}</span>
                <span class="ri-ops__tag ri-ops__tag--light">{{ operationsCard.secondaryTag }}</span>
              </div>
            </div>

            <div class="ri-ops__visual">
              <div class="ri-ops__sheet">
                <div class="ri-ops__sheet-head">
                  <strong>{{ operationsCard.docTitle }}</strong>
                  <small>{{ operationsCard.docSubtitle }}</small>
                </div>

                <ul class="ri-ops__list">
                  <li v-for="item in operationsCard.docItems" :key="item.label">
                    <div>
                      <strong>{{ item.label }}</strong>
                      <small>{{ item.detail }}</small>
                    </div>
                    <span>{{ item.status }}</span>
                  </li>
                </ul>
              </div>

              <div class="ri-ops__photo">
                <img
                  v-if="operationsCard.image"
                  :src="operationsCard.image"
                  :alt="operationsCard.alt"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </article>

          <!-- 04 · Right tall card: B2B & Tour Operators -->
          <article class="ri-card ri-card--b2b" data-ri-reveal style="--ri-i: 3">
            <div class="ri-b2b__topbar">
              <span class="ri-b2b__brand">
                <i aria-hidden="true"></i>
                {{ b2bCard.brand }}
              </span>
              <span class="ri-b2b__menu" aria-hidden="true">
                <span></span>
                <span></span>
              </span>
            </div>

            <div class="ri-b2b__body">
              <span class="ri-b2b__badge">
                {{ b2bCard.badge }}
                <i aria-hidden="true"></i>
              </span>

              <h3>{{ b2bCard.title }}</h3>
              <p>{{ b2bCard.description }}</p>

              <div class="ri-b2b__search" aria-hidden="true">
                <span>{{ b2bCard.searchPlaceholder }}</span>
                <span class="ri-b2b__search-btn">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" />
                  </svg>
                </span>
              </div>
            </div>

            <div class="ri-b2b__waves">
              <svg
                class="ri-b2b__wave-svg"
                viewBox="0 0 400 280"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="riWaveGrad1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#f0f8ff" stop-opacity="0.96" />
                    <stop offset="100%" stop-color="#c3e5fb" stop-opacity="0.98" />
                  </linearGradient>
                  <linearGradient id="riWaveGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#8ec4f5" />
                    <stop offset="100%" stop-color="#4884de" />
                  </linearGradient>
                  <linearGradient id="riWaveGrad3" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#2c63c9" />
                    <stop offset="100%" stop-color="#153c94" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 44 Q 90 12, 180 56 T 400 38 L 400 280 L 0 280 Z"
                  fill="url(#riWaveGrad1)"
                />
                <path
                  d="M0 86 Q 110 40, 215 92 T 400 72 L 400 280 L 0 280 Z"
                  fill="none"
                  stroke="#ffffff"
                  stroke-opacity="0.72"
                  stroke-width="1.2"
                />
                <path
                  d="M0 112 Q 115 62, 225 118 T 400 96 L 400 280 L 0 280 Z"
                  fill="none"
                  stroke="#ffffff"
                  stroke-opacity="0.6"
                  stroke-width="1.2"
                />
                <path
                  d="M0 138 Q 100 92, 210 144 T 400 124 L 400 280 L 0 280 Z"
                  fill="url(#riWaveGrad2)"
                />
                <path
                  d="M0 166 Q 120 124, 230 172 T 400 152 L 400 280 L 0 280 Z"
                  fill="none"
                  stroke="#d3f4ff"
                  stroke-opacity="0.55"
                  stroke-width="1.2"
                />
                <path
                  d="M0 198 Q 110 162, 220 206 T 400 184 L 400 280 L 0 280 Z"
                  fill="url(#riWaveGrad3)"
                />
              </svg>

              <ul class="ri-b2b__footer" aria-label="Included B2B features">
                <li v-for="item in b2bCard.highlights" :key="item">
                  <span></span>{{ item }}
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>