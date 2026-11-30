<script setup>
import {
  nightAuditFeatureRowsIntro,
  nightAuditFeatureRowsCards,
  nightAuditAvatars,
  nightAuditRateAvatars
} from './NightAuditFeatureRows.js'
import './NightAuditFeatureRows.css'

const cards = nightAuditFeatureRowsCards
</script>

<template>
  <section class="night-audit-feature-rows-section section" aria-labelledby="night-audit-title">
    <div class="container">
      <div class="night-audit-feature-rows">
        <div class="night-audit-feature-rows__head">
          <h2 id="night-audit-title">{{ nightAuditFeatureRowsIntro.title }}</h2>
          <p class="lead night-audit-feature-rows__lead">
            {{ nightAuditFeatureRowsIntro.description }}
          </p>
        </div>

        <div class="night-audit-feature-rows__grid">
          <article class="night-audit-feature-rows__card night-audit-feature-rows__card--hero">
            <div class="night-audit-feature-rows__hero-image">
              <img
                v-if="cards[0].image"
                :src="cards[0].image"
                :alt="cards[0].alt"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div class="night-audit-feature-rows__hero-overlay" aria-hidden="true"></div>

            <div class="night-audit-feature-rows__hero-content">
              <span class="night-audit-feature-rows__mini">{{ cards[0].eyebrow }}</span>
              <h3>{{ cards[0].title }}</h3>
              <p>{{ cards[0].description }}</p>

              <div class="night-audit-feature-rows__hero-bottom">
                <div class="night-audit-feature-rows__avatars" aria-hidden="true">
                  <span v-for="avatar in nightAuditAvatars" :key="avatar">
                    <img :src="avatar" alt="" loading="lazy" decoding="async" />
                  </span>
                </div>

                <div class="night-audit-feature-rows__hero-meta">
                  <strong>{{ cards[0].badge }}</strong>
                  <small>{{ cards[0].meta }}</small>
                </div>
              </div>
            </div>

            <div class="night-audit-feature-rows__hero-visual">
              <div class="night-audit-feature-rows__hero-cta">
                <span>{{ cards[0].cta }}</span>
                <span class="night-audit-feature-rows__hero-arrow">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.7"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </article>

          <article class="night-audit-feature-rows__card night-audit-feature-rows__card--status">
            <div class="night-audit-feature-rows__card-top">
              <span class="night-audit-feature-rows__mini">{{ cards[1].eyebrow }}</span>
              <h3>{{ cards[1].title }}</h3>
              <p>{{ cards[1].description }}</p>
            </div>

            <div class="night-audit-feature-rows__bill-grid" aria-hidden="true">
              <span
                v-for="n in 20"
                :key="n"
                :style="{ '--night-audit-bill-index': n }"
              ></span>
            </div>

            <div class="night-audit-feature-rows__status-bottom">
              <span class="night-audit-feature-rows__pill">{{ cards[1].note }}</span>
              <div class="night-audit-feature-rows__big-number">
                <strong>{{ cards[1].value }}</strong>
                <small>{{ cards[1].suffix }}</small>
              </div>
            </div>
          </article>

          <article class="night-audit-feature-rows__card night-audit-feature-rows__card--info">
            <div class="night-audit-feature-rows__card-top">
              <div class="night-audit-feature-rows__tiny-avatars" aria-hidden="true">
                <span v-for="avatar in nightAuditRateAvatars" :key="avatar">
                  <img :src="avatar" alt="" loading="lazy" decoding="async" />
                </span>
              </div>
              <h3>{{ cards[2].title }}</h3>
              <p>{{ cards[2].description }}</p>
            </div>

            <div class="night-audit-feature-rows__chip">{{ cards[2].chip }}</div>

            <div class="night-audit-feature-rows__info-bottom">
              <strong>{{ cards[2].stat }}</strong>
              <small>{{ cards[2].statLabel }}</small>
            </div>
          </article>

          <article class="night-audit-feature-rows__card night-audit-feature-rows__card--metric">
            <div class="night-audit-feature-rows__metric-top">
              <span class="night-audit-feature-rows__metric-icon" aria-hidden="true">•</span>
              <h3>{{ cards[3].title }}</h3>
            </div>

            <p class="night-audit-feature-rows__metric-copy">{{ cards[3].description }}</p>

            <div class="night-audit-feature-rows__metric-main">
              <strong>{{ cards[3].value }}</strong>
              <small>{{ cards[3].note }}</small>
            </div>

            <div class="night-audit-feature-rows__bars" aria-hidden="true">
              <span
                v-for="n in 18"
                :key="n"
                :style="{ '--night-audit-bar-index': n }"
              ></span>
            </div>

            <div class="night-audit-feature-rows__macro">
              <div>
                <strong>Check-outs</strong>
                <small>18</small>
              </div>
              <div>
                <strong>Arrivals</strong>
                <small>11</small>
              </div>
              <div>
                <strong>Pending</strong>
                <small>2</small>
              </div>
            </div>
          </article>

          <article class="night-audit-feature-rows__card night-audit-feature-rows__card--report">
            <div class="night-audit-feature-rows__metric-top">
              <span class="night-audit-feature-rows__metric-icon" aria-hidden="true">•</span>
              <h3>{{ cards[4].title }}</h3>
            </div>

            <p class="night-audit-feature-rows__metric-copy">{{ cards[4].description }}</p>

            <div class="night-audit-feature-rows__report-image">
              <img
                v-if="cards[4].image"
                :src="cards[4].image"
                :alt="cards[4].alt"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div class="night-audit-feature-rows__report-bottom">
              <strong>Daily close log</strong>
              <small>{{ cards[4].note }}</small>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>