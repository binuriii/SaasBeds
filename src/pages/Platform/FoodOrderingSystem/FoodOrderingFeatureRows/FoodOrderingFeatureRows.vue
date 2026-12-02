<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

import {
  foodOrderingFeatureRowsIntro as intro,
  foodOrderingFeatureRowsCards as cards
} from './FoodOrderingFeatureRows.js'

import './FoodOrderingFeatureRows.css'

const root = ref(null)

let observer = null

onMounted(() => {
  if (
    !root.value ||
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return
  }

  root.value.classList.add('fob--animated')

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

  root.value
    .querySelectorAll('[data-reveal]')
    .forEach((el) => observer.observe(el))
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <section
    ref="root"
    class="fob section"
    aria-labelledby="fob-title"
  >
    <div class="container">

      <header class="fob__head" data-reveal>
        <h2 id="fob-title">{{ intro.title }}</h2>
        <p class="lead">{{ intro.description }}</p>
      </header>

      <div class="fob__grid">

        <!-- 01 ONLINE MENUS (hero) -->
        <article class="fob__card fob__hero" data-reveal style="--i: 0">
          <img
            v-if="cards.menu.image"
            class="fob__hero-image"
            :src="cards.menu.image"
            :alt="cards.menu.alt"
            loading="lazy"
            decoding="async"
          />
          <div class="fob__hero-shade" aria-hidden="true"></div>

          <div class="fob__hero-copy">
            <h3>{{ cards.menu.title }}</h3>
            <p>{{ cards.menu.description }}</p>
          </div>

          <div class="fob__hero-foot">
            <ul class="fob__glass-pills">
              <li v-for="pill in cards.menu.pills" :key="pill">{{ pill }}</li>
            </ul>

            <a class="fob__cta" :href="cards.menu.href">
              {{ cards.menu.cta }}<span aria-hidden="true">→</span>
            </a>
          </div>
        </article>

        <!-- 02 WEBSITE ORDERS -->
        <article class="fob__card fob__website" data-reveal style="--i: 1">
          <div>
            <h3>{{ cards.website.title }}</h3>
            <p>{{ cards.website.description }}</p>
          </div>

          <div class="fob-feed">
            <div
              v-for="(order, index) in cards.website.feed"
              :key="order.id"
              class="fob-feed__row"
              :style="{ '--n': index }"
            >
              <div class="fob-feed__info">
                <strong>{{ order.id }}</strong>
                <small>{{ order.time }}</small>
              </div>
              <span class="fob-status" :class="`fob-tone--${order.tone}`">
                {{ order.status }}
              </span>
            </div>
          </div>

          <div class="fob__website-foot">
            <span class="fob-pill">
              {{ cards.website.note }} <span aria-hidden="true">✓</span>
            </span>

            <div class="fob-stat">
              <strong>{{ cards.website.value }}</strong>
              <small>{{ cards.website.suffix }}</small>
            </div>
          </div>
        </article>

        <!-- 03 SAPPYEATS MARKETPLACE -->
        <article class="fob__card fob__market" data-reveal style="--i: 2">
          <div class="fob-title-row">
            <span class="fob-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 9h16l-1.2-4.2A1 1 0 0 0 17.8 4H6.2a1 1 0 0 0-1 .8L4 9Z" />
                <path d="M5 9v10h14V9" />
                <path d="M10 19v-5h4v5" />
              </svg>
            </span>
            <h3>{{ cards.marketplace.title }}</h3>
          </div>

          <p>{{ cards.marketplace.description }}</p>

          <span class="fob-chip">{{ cards.marketplace.chip }}</span>

          <div class="fob-listing">
            <span class="fob-listing__avatar" aria-hidden="true">
              {{ cards.marketplace.listing.initial }}
            </span>
            <div class="fob-listing__info">
              <strong>{{ cards.marketplace.listing.name }}</strong>
              <small>{{ cards.marketplace.listing.meta }}</small>
            </div>
            <span class="fob-status fob-tone--green">
              {{ cards.marketplace.listing.status }}
            </span>
          </div>

          <small class="fob__footnote">{{ cards.marketplace.footnote }}</small>
        </article>

        <!-- 04 KITCHEN TICKETS -->
        <article class="fob__card fob__kitchen" data-reveal style="--i: 3">
          <div class="fob-title-row">
            <span class="fob-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
                <path d="M9 8h6M9 12h6" />
              </svg>
            </span>
            <h3>{{ cards.kitchen.title }}</h3>
          </div>

          <p>{{ cards.kitchen.description }}</p>

          <div class="fob-tickets">
            <div
              v-for="(ticket, index) in cards.kitchen.tickets"
              :key="ticket.id"
              class="fob-ticket"
              :style="{ '--n': index }"
            >
              <div class="fob-ticket__head">
                <span class="fob-status" :class="`fob-tone--${ticket.tone}`">
                  {{ ticket.channel }}
                </span>
                <small>{{ ticket.id }}</small>
              </div>

              <ul>
                <li v-for="line in ticket.lines" :key="line">{{ line }}</li>
              </ul>
            </div>
          </div>

          <div class="fob-outputs">
            <div v-for="item in cards.kitchen.outputs" :key="item.label">
              <strong>{{ item.label }}</strong>
              <small>{{ item.value }}</small>
            </div>
          </div>
        </article>

        <!-- 05 SALES REPORTS -->
        <article class="fob__card fob__reports" data-reveal style="--i: 4">
          <div class="fob-title-row">
            <span class="fob-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
              </svg>
            </span>
            <h3>{{ cards.reports.title }}</h3>
          </div>

          <p>{{ cards.reports.description }}</p>

          <div class="fob-chart" role="img" aria-label="Weekly sales, dine-in and online">
            <div
              v-for="(day, index) in cards.reports.week"
              :key="day.label"
              class="fob-chart__col"
            >
              <div class="fob-chart__bars">
                <span
                  class="fob-chart__bar fob-chart__bar--dine"
                  :style="{ '--h': `${day.dineIn}%`, '--n': index }"
                ></span>
                <span
                  class="fob-chart__bar fob-chart__bar--online"
                  :style="{ '--h': `${day.online}%`, '--n': index }"
                ></span>
              </div>
              <small>{{ day.label }}</small>
            </div>
          </div>

          <div class="fob__reports-foot">
            <ul class="fob-legend">
              <li v-for="(item, index) in cards.reports.legend" :key="item">
                <i :class="index === 0 ? 'fob-chart__bar--dine' : 'fob-chart__bar--online'"></i>
                {{ item }}
              </li>
            </ul>

            <div class="fob-history">
              <small>{{ cards.reports.note }}</small>
              <strong>{{ cards.reports.headline }}</strong>
            </div>
          </div>
        </article>

      </div>
    </div>
  </section>
</template>