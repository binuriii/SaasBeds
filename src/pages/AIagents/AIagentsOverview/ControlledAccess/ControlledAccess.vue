<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import {
  controlledAccessIntro,
  controlledAccessCards as cards,
  caAvatars,
  caStaffAvatars
} from './ControlledAccessData.js'
import './ControlledAccess.css'

const root = ref(null)
let observer

onMounted(() => {
  if (
    !root.value ||
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return
  }

  root.value.classList.add('ca-bento--animated')
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-in-view', entry.isIntersecting)
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
        }
      })
    },
    { threshold: 0.12 }
  )

  root.value.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section
    ref="root"
    class="ca-bento section"
    aria-labelledby="controlled-access-title"
  >
    <div class="container">
      <header class="ca-bento__head" data-reveal>
        <span class="ca-bento__eyebrow">+ {{ controlledAccessIntro.eyebrow }}</span>
        <h2 id="controlled-access-title">{{ controlledAccessIntro.title }}</h2>
        <p class="lead">{{ controlledAccessIntro.description }}</p>
      </header>

      <div class="ca-bento__grid">
        <!-- Card 1: Approved PMS tools only -->
        <article
          class="ca-bento__card ca-bento__hero"
          data-reveal
          style="--i: 0"
        >
          <img
            class="ca-bento__hero-image"
            :src="cards[0].image"
            :alt="cards[0].alt"
            loading="lazy"
            decoding="async"
          />
          <div class="ca-bento__hero-shade" aria-hidden="true"></div>
          <div class="ca-bento__hero-copy">
            <h3>{{ cards[0].title }}</h3>
            <p>{{ cards[0].description }}</p>
          </div>
          <div class="ca-bento__hero-foot">
            <div class="ca-bento__team">
              <div class="ca-bento__avatars" aria-hidden="true">
                <img
                  v-for="avatar in caAvatars"
                  :key="avatar"
                  :src="avatar"
                  alt=""
                  loading="lazy"
                />
              </div>
              <div>
                <strong>{{ cards[0].badge }}</strong>
                <small>{{ cards[0].meta }}</small>
              </div>
            </div>
            <a class="ca-bento__cta" :href="cards[0].href">
              {{ cards[0].cta }}<span aria-hidden="true">→</span>
            </a>
          </div>
        </article>

        <!-- Card 2: Verified PMS data -->
        <article
          class="ca-bento__card ca-bento__status"
          data-reveal
          style="--i: 1"
        >
          <div class="ca-bento__status-top">
            <div>
              <h3>{{ cards[1].title }}</h3>
              <p>{{ cards[1].description }}</p>
            </div>
            <div class="ca-bento__tiles" aria-hidden="true">
              <span v-for="n in 24" :key="n" :style="{ '--n': n }">
                <svg viewBox="0 0 30 34" aria-hidden="true">
                  <path
                    d="M7 1h16Q29 1 28 8l-4 19q-1 6-6 6h-6q-5 0-6-6L2 8Q1 1 7 1Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            </div>
          </div>
          <span class="ca-bento__pill">
            {{ cards[1].note }} <span aria-hidden="true">✓</span>
          </span>
          <div class="ca-bento__status-foot">
            <div class="ca-bento__sources" aria-label="Verified PMS data feeds">
              <span
                v-for="source in cards[1].sources"
                :key="source"
                :title="source"
                :aria-label="source"
              >
                {{
                  source === 'Availability'
                    ? 'A'
                    : source === 'Rates'
                      ? 'R'
                      : source === 'Policies'
                        ? 'P'
                        : 'B'
                }}
              </span>
            </div>
            <div class="ca-bento__stat">
              <strong>{{ cards[1].value }}</strong>
              <small>{{ cards[1].suffix }}</small>
            </div>
          </div>
        </article>

        <!-- Card 3: Staff-confirmed drafts -->
        <article
          class="ca-bento__card ca-bento__info"
          data-reveal
          style="--i: 2"
        >
          <div
            class="ca-bento__avatars ca-bento__avatars--small"
            aria-hidden="true"
          >
            <img
              v-for="avatar in caStaffAvatars"
              :key="avatar"
              :src="avatar"
              alt=""
              loading="lazy"
            />
          </div>
          <h3>{{ cards[2].title }}</h3>
          <p>{{ cards[2].description }}</p>
          <span class="ca-bento__chip">{{ cards[2].chip }}</span>
          <p class="ca-bento__group-detail">{{ cards[2].detail }}</p>
          <div class="ca-bento__info-foot">
            <div class="ca-bento__stat">
              <strong>{{ cards[2].stat }}</strong>
              <small>{{ cards[2].statLabel }}</small>
            </div>
            <small>{{ cards[2].example }}</small>
          </div>
        </article>

        <!-- Card 4: Live re-check at confirmation -->
        <article
          class="ca-bento__card ca-bento__metric"
          data-reveal
          style="--i: 3"
        >
          <div class="ca-bento__title-row">
            <span class="ca-bento__icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <h3>{{ cards[3].title }}</h3>
          </div>
          <p>{{ cards[3].description }}</p>
          <div class="ca-bento__stat ca-bento__search-stat">
            <strong>{{ cards[3].value }}</strong>
            <small>{{ cards[3].note }}</small>
          </div>
          <div class="ca-bento__bars" aria-hidden="true">
            <span v-for="n in 24" :key="n" :style="{ '--n': n }"></span>
          </div>
          <div class="ca-bento__macro">
            <div v-for="item in cards[3].macro" :key="item.label">
              <strong>{{ item.label }}</strong>
              <small>{{ item.value }}</small>
            </div>
          </div>
        </article>

        <!-- Card 5: Role-based guardrails -->
        <article
          class="ca-bento__card ca-bento__report"
          data-reveal
          style="--i: 4"
        >
          <div class="ca-bento__title-row">
            <span class="ca-bento__icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
              >
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2" />
              </svg>
            </span>
            <h3>{{ cards[4].title }}</h3>
          </div>
          <p>{{ cards[4].description }}</p>
          <div class="ca-bento__profile-wave" aria-hidden="true">
            <svg
              viewBox="0 0 320 116"
              fill="none"
              preserveAspectRatio="xMidYMid meet"
            >
              <path
                class="ca-bento__wave-muted"
                pathLength="1"
                d="M4 85 C56 112 78 27 123 29 S180 109 229 90 S276 30 316 65"
                stroke="#d9f2f7"
                stroke-width="7"
                stroke-linecap="round"
              />
              <path
                class="ca-bento__wave"
                pathLength="1"
                d="M4 90 C52 19 80 4 111 32 S167 115 205 85 S263 16 316 72"
                stroke="url(#ca-guardrail-gradient)"
                stroke-width="7"
                stroke-linecap="round"
              />
              <circle
                class="ca-bento__wave-dot"
                cx="88"
                cy="22"
                r="8"
                fill="#83c8dd"
                stroke="white"
                stroke-width="3"
              />
              <defs>
                <linearGradient
                  id="ca-guardrail-gradient"
                  x1="0"
                  y1="0"
                  x2="320"
                  y2="0"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#d2eff6" />
                  <stop offset=".5" stop-color="#75c4dc" />
                  <stop offset="1" stop-color="#d8f1f6" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div class="ca-bento__report-foot">
            <div class="ca-bento__stat">
              <strong>{{ cards[4].value }}</strong>
              <small>{{ cards[4].suffix }}</small>
            </div>
            <div class="ca-bento__history">
              <small>{{ cards[4].note }}</small>
              <strong>{{ cards[4].headline }}</strong>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>