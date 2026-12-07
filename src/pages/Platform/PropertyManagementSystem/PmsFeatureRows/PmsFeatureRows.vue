<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { pmsFeatureRowsIntro, pmsFeatureRowsCards as cards, pmsAvatars, pmsGuestAvatars } from './PmsFeatureRows.js'
import './PmsFeatureRows.css'

const root = ref(null)
let observer
onMounted(() => {
  if (!root.value || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  root.value.classList.add('pms-bento--animated')
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-in-view', entry.isIntersecting)
      if (entry.isIntersecting) entry.target.classList.add('is-visible')
    })
  }, { threshold: 0.12 })
  root.value.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el))
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section ref="root" class="pms-bento section" aria-labelledby="pms-feature-rows-title">
    <div class="container">
      <header class="pms-bento__head" data-reveal>
        <h2 id="pms-feature-rows-title">{{ pmsFeatureRowsIntro.title }}</h2>
        <p class="lead">{{ pmsFeatureRowsIntro.description }}</p>
      </header>

      <div class="pms-bento__grid">
        <article class="pms-bento__card pms-bento__hero" data-reveal style="--i:0">
          <img class="pms-bento__hero-image" :src="cards[0].image" :alt="cards[0].alt" loading="lazy" decoding="async" />
          <div class="pms-bento__hero-shade" aria-hidden="true"></div>
          <div class="pms-bento__hero-copy">
            <h3>{{ cards[0].title }}</h3>
            <p>{{ cards[0].description }}</p>
          </div>
          <div class="pms-bento__hero-foot">
            <div class="pms-bento__team">
              <div class="pms-bento__avatars" aria-hidden="true">
                <img v-for="avatar in pmsAvatars" :key="avatar" :src="avatar" alt="" loading="lazy" />
              </div>
              <div><strong>{{ cards[0].badge }}</strong><small>{{ cards[0].meta }}</small></div>
            </div>
            <a class="pms-bento__cta" :href="cards[0].href">{{ cards[0].cta }}<span aria-hidden="true">→</span></a>
          </div>
        </article>

        <article class="pms-bento__card pms-bento__status" data-reveal style="--i:1">
          <div class="pms-bento__status-top">
            <div><h3>{{ cards[1].title }}</h3><p>{{ cards[1].description }}</p></div>
            <div class="pms-bento__tiles" aria-hidden="true">
              <span v-for="n in 24" :key="n" :style="{'--n':n}"><svg viewBox="0 0 30 34" aria-hidden="true"><path d="M7 1h16Q29 1 28 8l-4 19q-1 6-6 6h-6q-5 0-6-6L2 8Q1 1 7 1Z" fill="currentColor"/></svg></span>
            </div>
          </div>
          <span class="pms-bento__pill">{{ cards[1].note }} <span aria-hidden="true">✓</span></span>
          <div class="pms-bento__status-foot">
            <div class="pms-bento__sources" aria-label="Booking sources"><span v-for="source in cards[1].sources" :key="source" :title="source" :aria-label="source">{{ source === 'Front desk' ? 'F' : source === 'Website' ? 'W' : source === 'OTA' ? 'O' : 'T' }}</span></div>
            <div class="pms-bento__stat"><strong>{{ cards[1].value }}</strong><small>{{ cards[1].suffix }}</small></div>
          </div>
        </article>

        <article class="pms-bento__card pms-bento__info" data-reveal style="--i:2">
          <div class="pms-bento__avatars pms-bento__avatars--small" aria-hidden="true"><img v-for="avatar in pmsGuestAvatars" :key="avatar" :src="avatar" alt="" loading="lazy" /></div>
          <h3>{{ cards[2].title }}</h3>
          <p>{{ cards[2].description }}</p>
          <span class="pms-bento__chip">{{ cards[2].chip }}</span>
          <p class="pms-bento__group-detail">Keep room reservations for the same group together in one booking.</p>
          <div class="pms-bento__info-foot"><div class="pms-bento__stat"><strong>{{ cards[2].stat }}</strong><small>{{ cards[2].statLabel }}</small></div><small>{{ cards[2].example }}</small></div>
        </article>

        <article class="pms-bento__card pms-bento__metric" data-reveal style="--i:3">
          <div class="pms-bento__title-row"><span class="pms-bento__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg></span><h3>{{ cards[3].title }}</h3></div>
          <p>{{ cards[3].description }}</p>
          <div class="pms-bento__stat pms-bento__search-stat"><strong>{{ cards[3].value }}</strong><small>{{ cards[3].note }}</small></div>
          <div class="pms-bento__bars" aria-hidden="true"><span v-for="n in 24" :key="n" :style="{'--n':n}"></span></div>
          <div class="pms-bento__macro"><div v-for="item in cards[3].macro" :key="item.label"><strong>{{ item.label }}</strong><small>{{ item.value }}</small></div></div>
        </article>

        <article class="pms-bento__card pms-bento__report" data-reveal style="--i:4">
          <div class="pms-bento__title-row"><span class="pms-bento__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/></svg></span><h3>{{ cards[4].title }}</h3></div>
          <p>{{ cards[4].description }}</p>
          <div class="pms-bento__profile-wave" aria-hidden="true">
            <svg viewBox="0 0 320 116" fill="none" preserveAspectRatio="xMidYMid meet">
              <path class="pms-bento__wave-muted" pathLength="1" d="M4 85 C56 112 78 27 123 29 S180 109 229 90 S276 30 316 65" stroke="#d9f2f7" stroke-width="7" stroke-linecap="round" />
              <path class="pms-bento__wave" pathLength="1" d="M4 90 C52 19 80 4 111 32 S167 115 205 85 S263 16 316 72" stroke="url(#pms-profile-gradient)" stroke-width="7" stroke-linecap="round" />
              <circle class="pms-bento__wave-dot" cx="88" cy="22" r="8" fill="#83c8dd" stroke="white" stroke-width="3" />
              <defs><linearGradient id="pms-profile-gradient" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#d2eff6"/><stop offset=".5" stop-color="#75c4dc"/><stop offset="1" stop-color="#d8f1f6"/></linearGradient></defs>
            </svg>
          </div>
          <div class="pms-bento__report-foot"><div class="pms-bento__stat"><strong>{{ cards[4].value }}</strong><small>{{ cards[4].suffix }}</small></div><div class="pms-bento__history"><small>{{ cards[4].note }}</small><strong>{{ cards[4].headline }}</strong></div></div>
        </article>
      </div>
    </div>
  </section>
</template>
