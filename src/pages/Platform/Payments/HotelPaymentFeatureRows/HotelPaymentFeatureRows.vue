<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import {
  hpgFeatureRowsIntro,
  hpgHero,
  hpgBalances,
  hpgRefunds,
  hpgSetup,
  hpgReports,
  hpgOnline
} from './HotelPaymentFeatureRows.js'
import './HotelPaymentFeatureRows.css'

const root = ref(null)
let observer

onMounted(() => {
  if (
    !root.value ||
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) return

  root.value.classList.add('hpg-bento--animated')

  observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle('is-in-view', entry.isIntersecting)
        if (entry.isIntersecting) entry.target.classList.add('is-visible')
      })
    },
    { threshold: 0.12 }
  )

  root.value.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el))
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section ref="root" class="hpg-bento section" aria-labelledby="hpg-feature-rows-title">
    <div class="container">
      <header class="hpg-bento__head" data-reveal>
        <h2 id="hpg-feature-rows-title">{{ hpgFeatureRowsIntro.title }}</h2>
        <p class="lead">{{ hpgFeatureRowsIntro.description }}</p>
      </header>

      <div class="hpg-bento__grid">

        <!-- 01 — PAYMENTS PER BOOKING: receipt with the amount swapping currency -->
        <article class="hpg-bento__card hpg-bento__hero" data-reveal style="--i:0">
          <img
            v-if="hpgHero.image"
            class="hpg-bento__hero-image"
            :src="hpgHero.image"
            :alt="hpgHero.alt"
            loading="lazy"
            decoding="async"
          />
          <div class="hpg-bento__hero-shade" aria-hidden="true"></div>

          <div class="hpg-receipt" aria-hidden="true">
            <div class="hpg-receipt__top">
              <span class="hpg-receipt__ref">{{ hpgHero.receipt.ref }}</span>
              <span class="hpg-paid">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <path pathLength="1" d="m5 12 5 5 9-10" />
                </svg>
                {{ hpgHero.receipt.status }}
              </span>
            </div>
            <div class="hpg-amt">
              <span v-for="amount in hpgHero.receipt.amounts" :key="amount">{{ amount }}</span>
            </div>
          </div>

          <div class="hpg-bento__hero-copy">
            <h3>{{ hpgHero.title }}</h3>
            <p>{{ hpgHero.description }}</p>
          </div>

          <div class="hpg-bento__hero-foot">
            <div class="hpg-bento__team">
              <strong>{{ hpgHero.badge }}</strong>
              <small>{{ hpgHero.meta }}</small>
            </div>
            <a class="hpg-bento__cta" :href="hpgHero.href">
              {{ hpgHero.cta }}<span aria-hidden="true">→</span>
            </a>
          </div>
        </article>

        <!-- 02 — OUTSTANDING BALANCES: paid bars fill, the rest is owed -->
        <article class="hpg-bento__card hpg-bento__status" data-reveal style="--i:1">
          <h3>{{ hpgBalances.title }}</h3>
          <p>{{ hpgBalances.description }}</p>

          <ul class="hpg-owe">
            <li
              v-for="(row, index) in hpgBalances.rows"
              :key="row.who"
              class="hpg-owe__row"
              :style="{ '--n': index, '--paid': row.paid + '%' }"
            >
              <div class="hpg-owe__top">
                <div>
                  <strong class="hpg-owe__who">{{ row.who }}</strong>
                  <small class="hpg-owe__ref">{{ row.ref }}</small>
                </div>
                <span class="hpg-owe__amt">{{ row.owed }} due</span>
              </div>
              <div class="hpg-owe__bar" aria-hidden="true"><i></i></div>
              <small class="hpg-owe__paid">{{ row.paid }}% paid</small>
            </li>
          </ul>

          <div class="hpg-stat hpg-stat--right">
            <strong>{{ hpgBalances.value }}</strong>
            <small>{{ hpgBalances.suffix }}</small>
          </div>
        </article>

        <!-- 03 — REFUNDS: money travels back to the guest, status flips -->
        <article class="hpg-bento__card hpg-bento__info" data-reveal style="--i:2">
          <h3>{{ hpgRefunds.title }}</h3>
          <p>{{ hpgRefunds.description }}</p>

          <div class="hpg-flow" aria-hidden="true">
            <span class="hpg-flow__node">{{ hpgRefunds.from }}</span>
            <span class="hpg-flow__line">
              <span class="hpg-flow__coin">{{ hpgRefunds.amount }}</span>
            </span>
            <span class="hpg-flow__node hpg-flow__node--to">{{ hpgRefunds.to }}</span>
          </div>

          <div class="hpg-status" aria-label="Refund status">
            <span class="hpg-status__a">{{ hpgRefunds.pending }}</span>
            <span class="hpg-status__b">{{ hpgRefunds.done }} ✓</span>
          </div>

          <p class="hpg-bento__note">{{ hpgRefunds.note }}</p>
        </article>

        <!-- 04 — BANK DETAILS AND TAXES: fields fill in, ticks appear -->
        <article class="hpg-bento__card hpg-bento__metric" data-reveal style="--i:3">
          <div class="hpg-bento__title-row">
            <span class="hpg-bento__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 10 12 4l9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18" />
              </svg>
            </span>
            <h3>{{ hpgSetup.title }}</h3>
          </div>
          <p>{{ hpgSetup.description }}</p>

          <ul class="hpg-setup">
            <li
              v-for="(item, index) in hpgSetup.items"
              :key="item.label"
              class="hpg-setup__row"
              :style="{ '--n': index }"
            >
              <span class="hpg-setup__label">{{ item.label }}</span>
              <span class="hpg-setup__field"><span>{{ item.value }}</span></span>
              <span class="hpg-setup__tick hpg-tick" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <path pathLength="1" d="m5 12 5 5 9-10" />
                </svg>
              </span>
            </li>
          </ul>

          <div class="hpg-where">
            <small>{{ hpgSetup.whereLabel }}</small>
            <strong>{{ hpgSetup.where }} <span aria-hidden="true">→</span></strong>
          </div>
        </article>

        <!-- 05 — REPORTS: each report bar fills, then gets a tick -->
        <article class="hpg-bento__card hpg-bento__report" data-reveal style="--i:4">
          <div class="hpg-bento__title-row">
            <span class="hpg-bento__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 20V10M12 20V4M19 20v-7" />
              </svg>
            </span>
            <h3>{{ hpgReports.title }}</h3>
          </div>
          <p>{{ hpgReports.description }}</p>

          <ul class="hpg-rep">
            <li
              v-for="(row, index) in hpgReports.rows"
              :key="row.name"
              class="hpg-rep__row"
              :style="{ '--n': index, '--level': row.level + '%' }"
            >
              <span class="hpg-rep__name">{{ row.name }}</span>
              <span class="hpg-rep__tick hpg-tick" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <path pathLength="1" d="m5 12 5 5 9-10" />
                </svg>
              </span>
              <span class="hpg-rep__bar" aria-hidden="true"><i></i></span>
            </li>
          </ul>

          <div class="hpg-stat">
            <strong>{{ hpgReports.value }}</strong>
            <small>{{ hpgReports.suffix }}</small>
          </div>
        </article>

        <!-- 06 — ONLINE PAYMENTS: checkout steps light up in order -->
        <article class="hpg-bento__card hpg-bento__rooms" data-reveal style="--i:5">
          <div class="hpg-bento__rooms-copy">
            <h3>{{ hpgOnline.title }}</h3>
            <p>{{ hpgOnline.description }}</p>

            <ol class="hpg-steps">
              <template v-for="(step, i) in hpgOnline.steps" :key="step.label">
                <li class="hpg-step" :style="{ '--n': i }">
                  <span class="hpg-step__dot">{{ i + 1 }}</span>
                  <span class="hpg-step__label">{{ step.label }}</span>
                  <span class="hpg-step__sub">{{ step.sub }}</span>
                </li>
                <li
                  v-if="i < hpgOnline.steps.length - 1"
                  class="hpg-steps__line"
                  aria-hidden="true"
                  :style="{ '--n': i }"
                ><i></i></li>
              </template>
            </ol>

            <a class="hpg-bento__cta" :href="hpgOnline.href">
              {{ hpgOnline.cta }}<span aria-hidden="true">→</span>
            </a>
          </div>

          <div v-if="hpgOnline.image" class="hpg-bento__rooms-image">
            <img :src="hpgOnline.image" :alt="hpgOnline.alt" loading="lazy" decoding="async" />
          </div>
        </article>

      </div>
    </div>
  </section>
</template>