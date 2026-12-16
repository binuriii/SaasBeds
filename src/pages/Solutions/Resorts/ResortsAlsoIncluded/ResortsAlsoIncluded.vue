<script setup>
import {
  resortsAlsoIntro,
  resortsAlsoCards,
  resortsAlsoChannels,
} from "./ResortsAlsoIncludedData.js";
import "./ResortsAlsoIncluded.css";

const cards = resortsAlsoCards;
</script>

<template>
  <section
    class="resorts-also-section section"
    aria-labelledby="resorts-also-title"
  >
    <div class="container">
      <div class="resorts-also">
        <div class="resorts-also__head">
          <h2 id="resorts-also-title">{{ resortsAlsoIntro.title }}</h2>
          <p class="lead resorts-also__lead">
            {{ resortsAlsoIntro.description }}
          </p>
        </div>

        <div class="resorts-also__grid">
          <!-- 01 · Channel manager (Hero card, span 7) -->
          <article class="resorts-also__card resorts-also__card--hero">
            <div class="resorts-also__hero-image">
              <img
                v-if="cards[0].image"
                :src="cards[0].image"
                :alt="cards[0].alt"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div class="resorts-also__hero-overlay" aria-hidden="true"></div>

            <div class="resorts-also__hero-content">
              <span class="resorts-also__mini">{{ cards[0].eyebrow }}</span>
              <h3>{{ cards[0].title }}</h3>
              <p>{{ cards[0].description }}</p>

              <div class="resorts-also__hero-bottom">
                <div class="resorts-also__badges" aria-hidden="true">
                  <span v-for="code in resortsAlsoChannels" :key="code">
                    {{ code }}
                  </span>
                </div>

                <div class="resorts-also__hero-meta">
                  <strong>{{ cards[0].badge }}</strong>
                  <small>{{ cards[0].meta }}</small>
                </div>
              </div>
            </div>

            <div class="resorts-also__hero-visual">
              <div class="resorts-also__hero-cta">
                <span>{{ cards[0].cta }}</span>
                <span class="resorts-also__hero-arrow">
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

          <!-- 02 · Booking engine (Status card, span 5) -->
          <article class="resorts-also__card resorts-also__card--status">
            <div class="resorts-also__card-top">
              <span class="resorts-also__mini">{{ cards[1].eyebrow }}</span>
              <h3>{{ cards[1].title }}</h3>
              <p>{{ cards[1].description }}</p>
            </div>

            <div class="resorts-also__bill-grid" aria-hidden="true">
              <span
                v-for="n in 20"
                :key="n"
                :style="{ '--resorts-also-tile-index': n }"
              ></span>
            </div>

            <div class="resorts-also__status-bottom">
              <span class="resorts-also__pill">{{ cards[1].note }}</span>
              <div class="resorts-also__big-number">
                <strong>{{ cards[1].value }}</strong>
                <small>{{ cards[1].suffix }}</small>
              </div>
            </div>
          </article>

          <!-- 03 · 27 reports (Metric card, span 6) -->
          <article class="resorts-also__card resorts-also__card--metric">
            <span class="resorts-also__mini">{{ cards[2].eyebrow }}</span>
            <div class="resorts-also__metric-top">
              <span class="resorts-also__metric-icon" aria-hidden="true"
                >•</span
              >
              <h3>{{ cards[2].title }}</h3>
            </div>

            <p class="resorts-also__metric-copy">{{ cards[2].description }}</p>

            <div class="resorts-also__metric-main">
              <strong>{{ cards[2].value }}</strong>
              <small>{{ cards[2].note }}</small>
            </div>

            <div class="resorts-also__bars" aria-hidden="true">
              <span
                v-for="n in 18"
                :key="n"
                :style="{ '--resorts-also-bar-index': n }"
              ></span>
            </div>

            <div class="resorts-also__macro">
              <div v-for="item in cards[2].macros" :key="item.label">
                <strong>{{ item.label }}</strong>
                <small>{{ item.value }}</small>
              </div>
            </div>
          </article>

          <!-- 04 · HRM (Report card, span 6) -->
          <article class="resorts-also__card resorts-also__card--report">
            <span class="resorts-also__mini">{{ cards[3].eyebrow }}</span>
            <div class="resorts-also__metric-top">
              <span class="resorts-also__metric-icon" aria-hidden="true"
                >•</span
              >
              <h3>{{ cards[3].title }}</h3>
            </div>

            <p class="resorts-also__metric-copy">{{ cards[3].description }}</p>

            <div class="resorts-also__report-image">
              <img
                v-if="cards[3].image"
                :src="cards[3].image"
                :alt="cards[3].alt"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div class="resorts-also__report-bottom">
              <strong>{{ cards[3].bottomTitle }}</strong>
              <small>{{ cards[3].note }}</small>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
