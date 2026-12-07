<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

import {
  tourOperatorFeatureRowsIntro as intro,
  tourOperatorFeatureRowsCards as cards
} from './TourOperatorFeatureRows.js'

import './TourOperatorFeatureRows.css'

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

  root.value.classList.add('tof--animated')

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-in-view', entry.isIntersecting)
      })
    },
    { threshold: 0.12 }
  )

  root.value
    .querySelectorAll('[data-tof-card]')
    .forEach((el) => observer.observe(el))
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <section
    class="tof-section section"
    aria-labelledby="tof-title"
  >
    <div class="container">
      <div ref="root" class="tof">

        <div class="tof__head">
          <h2 id="tof-title">{{ intro.title }}</h2>
          <p class="lead tof__lead">{{ intro.description }}</p>
        </div>

        <div class="tof__grid">

          <!-- 01 OPERATOR PROFILES (hero) -->
          <article class="tof__card tof__card--hero" data-tof-card>
            <div class="tof__hero-image">
              <img
                v-if="cards.profiles.image"
                :src="cards.profiles.image"
                :alt="cards.profiles.alt"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div class="tof__hero-overlay" aria-hidden="true"></div>

            <div class="tof__hero-content">
              <span class="tof__mini">{{ cards.profiles.eyebrow }}</span>
              <h3>{{ cards.profiles.title }}</h3>
              <p>{{ cards.profiles.description }}</p>

              <div class="tof__hero-meta">
                <strong>{{ cards.profiles.badge }}</strong>
                <small>{{ cards.profiles.meta }}</small>
              </div>
            </div>

            <div class="tof__hero-visual">
              <div class="tof-profile">
                <div class="tof-profile__top">
                  <span class="tof-profile__avatar" aria-hidden="true">
                    {{ cards.profiles.profile.initials }}
                  </span>
                  <div class="tof-profile__id">
                    <strong>{{ cards.profiles.profile.name }}</strong>
                    <small>{{ cards.profiles.profile.email }}</small>
                  </div>
                </div>

                <div class="tof-profile__rows">
                  <div>
                    <small>Phone</small>
                    <strong>{{ cards.profiles.profile.phone }}</strong>
                  </div>
                  <div>
                    <small>Discount</small>
                    <strong>
                      {{ cards.profiles.profile.discount }}
                      · {{ cards.profiles.profile.discountType }}
                    </strong>
                  </div>
                </div>

                <span class="tof-profile__status">
                  <i aria-hidden="true"></i>
                  {{ cards.profiles.profile.status }}
                </span>
              </div>
            </div>
          </article>

          <!-- 02 BOOKING VIEW -->
          <article class="tof__card tof__card--status" data-tof-card>
            <div class="tof__card-top">
              <span class="tof__mini">{{ cards.bookings.eyebrow }}</span>
              <h3>{{ cards.bookings.title }}</h3>
              <p>{{ cards.bookings.description }}</p>
            </div>

            <div class="tof-list">
              <div
                v-for="(booking, index) in cards.bookings.list"
                :key="booking.id"
                class="tof-list__row"
                :style="{ '--n': index }"
              >
                <div class="tof-list__info">
                  <strong>{{ booking.id }}</strong>
                  <small>{{ booking.guest }}</small>
                </div>

                <span class="tof-list__amount">LKR {{ booking.amount }}</span>

                <span class="tof-list__arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </span>
              </div>
            </div>

            <div class="tof-totals">
              <div v-for="total in cards.bookings.totals" :key="total.label">
                <small>{{ total.label }}</small>
                <strong>{{ total.value }}</strong>
              </div>
            </div>

            <div class="tof__status-bottom">
              <span class="tof__pill">{{ cards.bookings.note }}</span>

              <div class="tof__big-number">
                <strong>{{ cards.bookings.value }}</strong>
                <small>{{ cards.bookings.suffix }}</small>
              </div>
            </div>
          </article>

          <!-- 03 TOUR OPERATOR REPORT -->
          <article class="tof__card tof__card--report" data-tof-card>
            <div class="tof__card-top">
              <h3>{{ cards.report.title }}</h3>
              <p>{{ cards.report.description }}</p>
            </div>

            <div class="tof-tools">
              <ul class="tof-tools__filters">
                <li v-for="filter in cards.report.filters" :key="filter">
                  {{ filter }}
                </li>
              </ul>

              <span class="tof-tools__export">
                {{ cards.report.exportLabel }}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M12 4v11M8 11l4 4 4-4M5 20h14" />
                </svg>
              </span>
            </div>

            <div class="tof-table" role="table" aria-label="Sample tour operator report">
              <div class="tof-table__row tof-table__row--head" role="row">
                <span role="columnheader">Operator</span>
                <span
                  v-for="column in cards.report.columns"
                  :key="column"
                  role="columnheader"
                >{{ column }}</span>
              </div>

              <div
                v-for="(row, index) in cards.report.rows"
                :key="row.name"
                class="tof-table__row"
                :style="{ '--n': index }"
                role="row"
              >
                <strong role="rowheader">
                  <i aria-hidden="true">{{ index + 1 }}</i>{{ row.name }}
                </strong>
                <span
                  v-for="(value, i) in row.values"
                  :key="i"
                  role="cell"
                >{{ value }}</span>
              </div>
            </div>

            <small class="tof__caption">{{ cards.report.caption }}</small>
          </article>

          <!-- 04 BOOKINGS BY SOURCE -->
          <article class="tof__card tof__card--source" data-tof-card>
            <div class="tof__card-top">
              <h3>{{ cards.source.title }}</h3>
              <p>{{ cards.source.description }}</p>
            </div>

            <ul class="tof-legend">
              <li v-for="item in cards.source.legend" :key="item.type">
                <i :class="`tof-bar--${item.type}`"></i>
                {{ item.label }}
              </li>
            </ul>

            <div class="tof-cal" role="img" aria-label="Sample front desk calendar with booking sources">
              <div class="tof-cal__row tof-cal__row--head">
                <span></span>
                <span v-for="day in cards.source.days" :key="day">{{ day }}</span>
              </div>

              <div
                v-for="row in cards.source.rows"
                :key="row.room"
                class="tof-cal__row"
              >
                <span class="tof-cal__room">{{ row.room }}</span>

                <span
                  v-for="(bar, index) in row.bars"
                  :key="index"
                  class="tof-cal__bar"
                  :class="`tof-bar--${bar.type}`"
                  :style="{
                    gridColumn: `${bar.start + 1} / span ${bar.span}`,
                    '--n': index
                  }"
                >{{ bar.label }}</span>
              </div>
            </div>
          </article>

        </div>
      </div>
    </div>
  </section>
</template>