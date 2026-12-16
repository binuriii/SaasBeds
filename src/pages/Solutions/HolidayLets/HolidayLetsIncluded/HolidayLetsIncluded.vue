<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import {
  heading,
  rateManagerBlock,
  bookingEngineBlock,
  paymentsBlock,
  hkReportsBlock,
  summaryBlock,
} from "./HolidayLetsIncludedData.js";
import "./HolidayLetsIncluded.css";

const root = ref(null);
let observer = null;

const rowIcons = [
  "M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82ZM7 7h.01",
  "M4 12a8 8 0 0 1 14-5.3L21 9M20 12a8 8 0 0 1-14 5.3L3 15M21 4v5h-5M3 20v-5h5",
  "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2ZM2 12h20",
  "M2 7h20v12H2zM2 11h20M6 15h4",
  "M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 12l2 2 4-4",
  "M3 3v18h18M9 17V9m4 8V5m4 12v-6",
];

onMounted(() => {
  if (!root.value) return;

  const elements = root.value.querySelectorAll("[data-hlinc-reveal]");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  root.value.classList.add("hlinc--animated");

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-visible", entry.isIntersecting);
      });
    },
    { threshold: 0 },
  );

  elements.forEach((el) => observer.observe(el));
});

onBeforeUnmount(() => {
  observer?.disconnect();
});
</script>

<template>
  <section class="hlinc-section section" aria-labelledby="hlinc-title">
    <div class="container">
      <div ref="root" class="hlinc">
        <!-- SECTION HEADING -->
        <header class="hlinc__heading" data-hlinc-reveal>
          <h2 id="hlinc-title">{{ heading.title }}</h2>
          <p class="lead">{{ heading.description }}</p>
        </header>

        <div class="hlinc__grid">
          <!-- 01 RATE MANAGER & CHANNEL MANAGER (DARK) -->
          <article
            class="hlinc-card hlinc-ratescard"
            data-hlinc-reveal
            style="--delay: 0ms"
          >
            <div class="hlinc-card__head">
              <div>
                <h3>{{ rateManagerBlock.title }}</h3>
                <p>{{ rateManagerBlock.description }}</p>
              </div>
            </div>

            <div class="hlinc-ratescard__controls">
              <div class="hlinc-seg">
                <span
                  v-for="(mode, index) in rateManagerBlock.modes"
                  :key="mode"
                  class="hlinc-seg__item hlinc-stagger"
                  :class="{ 'is-active': index === 0 }"
                  :style="{ '--index': index }"
                  >{{ mode }}</span
                >
              </div>

              <div class="hlinc-seg hlinc-seg--small">
                <span
                  v-for="(currency, index) in rateManagerBlock.currencies"
                  :key="currency"
                  class="hlinc-seg__item"
                  :class="{ 'is-active': index === 0 }"
                  >{{ currency }}</span
                >
              </div>
            </div>

            <div
              class="hlinc-rates"
              role="table"
              aria-label="Sample holiday let seasonal rates"
            >
              <div class="hlinc-rates__row hlinc-rates__row--head" role="row">
                <span role="columnheader"></span>
                <span
                  v-for="plan in rateManagerBlock.plans"
                  :key="plan.short"
                  role="columnheader"
                  :title="plan.label"
                  >{{ plan.short }}</span
                >
              </div>

              <div
                v-for="(row, index) in rateManagerBlock.rows"
                :key="row.label"
                class="hlinc-rates__row hlinc-stagger"
                :style="{ '--index': index }"
                role="row"
              >
                <strong role="rowheader">{{ row.label }}</strong>
                <span v-for="(value, i) in row.values" :key="i" role="cell">{{
                  value
                }}</span>
              </div>
            </div>
          </article>

          <!-- 02 BOOKING ENGINE -->
          <article
            class="hlinc-card hlinc-engine"
            data-hlinc-reveal
            style="--delay: 100ms"
          >
            <div class="hlinc-card__head">
              <div>
                <h3>{{ bookingEngineBlock.title }}</h3>
                <p>{{ bookingEngineBlock.description }}</p>
              </div>

              <ul class="hlinc-chips">
                <li
                  v-for="chip in bookingEngineBlock.chips"
                  :key="chip"
                  class="hlinc-pill"
                >
                  {{ chip }}
                </li>
              </ul>
            </div>

            <div class="hlinc-bundle hlinc-stagger" :style="{ '--index': 0 }">
              <span class="hlinc-bundle__icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2ZM2 12h20" />
                </svg>
              </span>
              <div>
                <strong>{{ bookingEngineBlock.bundle.name }}</strong>
                <small>{{ bookingEngineBlock.bundle.includes }}</small>
              </div>
            </div>

            <div class="hlinc-prices">
              <div
                v-for="(price, index) in bookingEngineBlock.prices"
                :key="price.label"
                class="hlinc-price hlinc-stagger"
                :class="`hlinc-tone--${price.tone}`"
                :style="{ '--index': index + 1 }"
              >
                <small>{{ price.label }}</small>
                <strong>{{ price.value }}</strong>
              </div>
            </div>
          </article>

          <!-- 03 PAYMENTS -->
          <article
            class="hlinc-card hlinc-payments"
            data-hlinc-reveal
            style="--delay: 0ms"
          >
            <div class="hlinc-payments__body">
              <h3>{{ paymentsBlock.title }}</h3>
              <p>{{ paymentsBlock.description }}</p>

              <div class="hlinc-payments__rows">
                <div
                  v-for="(row, index) in paymentsBlock.rows"
                  :key="row.label"
                  class="hlinc-payments__row hlinc-stagger"
                  :style="{ '--index': index }"
                >
                  <span>{{ row.label }}</span>
                  <strong>{{ row.value }}</strong>
                </div>
              </div>

              <span class="hlinc-pill hlinc-pill--dark">{{
                paymentsBlock.note
              }}</span>
            </div>
          </article>

          <!-- 04 HOUSEKEEPING & REPORTS -->
          <article
            class="hlinc-card hlinc-hk"
            data-hlinc-reveal
            style="--delay: 100ms"
          >
            <div class="hlinc-hk__head">
              <div>
                <h3>{{ hkReportsBlock.title }}</h3>
                <p>{{ hkReportsBlock.description }}</p>
              </div>
            </div>

            <span class="hlinc-pill hlinc-hk__room">{{
              hkReportsBlock.tag
            }}</span>

            <div class="hlinc-hk__list">
              <div
                v-for="(item, index) in hkReportsBlock.items"
                :key="item.name"
                class="hlinc-hk__item hlinc-stagger"
                :style="{ '--index': index }"
              >
                <span>{{ item.name }}</span>
                <strong>{{ item.status }}</strong>
              </div>
            </div>
          </article>

          <!-- 05 SUMMARY LIST -->
          <article
            class="hlinc-card hlinc-summary"
            data-hlinc-reveal
            style="--delay: 100ms"
          >
            <div class="hlinc-card__head">
              <div>
                <h3>{{ summaryBlock.title }}</h3>
                <p>{{ summaryBlock.description }}</p>
              </div>

              <span class="hlinc-pill">{{ summaryBlock.badge }}</span>
            </div>

            <div class="hlinc-summary__list">
              <div
                v-for="(row, index) in summaryBlock.rows"
                :key="row.name"
                class="hlinc-summary__row hlinc-stagger"
                :style="{ '--index': index }"
              >
                <span class="hlinc-summary__index">
                  {{ String(index + 1).padStart(2, "0") }}
                </span>

                <span
                  class="hlinc-summary__icon"
                  :class="`hlinc-summary__icon--${index}`"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path :d="rowIcons[index]" />
                  </svg>
                </span>

                <span class="hlinc-summary__name">{{ row.name }}</span>

                <span class="hlinc-summary__status">{{ row.status }}</span>
              </div>
            </div>

            <p class="hlinc-summary__footer">
              <span class="hlinc-dot" aria-hidden="true"></span>
              {{ summaryBlock.footer }}
            </p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
