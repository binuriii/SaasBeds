<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import {
  heading,
  unitsRatesBlock,
  housekeepingBlock,
  nightAuditBlock,
  guestsReportsBlock,
  summaryBlock,
} from "./AparthotelsIncludedData.js";
import "./AparthotelsIncluded.css";

const root = ref(null);
let observer = null;

const rowIcons = [
  "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10",
  "M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82ZM7 7h.01",
  "M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 12l2 2 4-4",
  "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z",
  "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
  "M3 3v18h18M9 17V9m4 8V5m4 12v-6",
];

onMounted(() => {
  if (!root.value) return;

  const elements = root.value.querySelectorAll("[data-ahinc-reveal]");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  root.value.classList.add("ahinc--animated");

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
  <section class="ahinc-section section" aria-labelledby="ahinc-title">
    <div class="container">
      <div ref="root" class="ahinc">
        <!-- SECTION HEADING -->
        <header class="ahinc__heading" data-ahinc-reveal>
          <h2 id="ahinc-title">{{ heading.title }}</h2>
          <p class="lead">{{ heading.description }}</p>
        </header>

        <div class="ahinc__grid">
          <!-- 01 ROOM MANAGER & DUAL RATE TABLES (DARK) -->
          <article
            class="ahinc-card ahinc-units"
            data-ahinc-reveal
            style="--delay: 0ms"
          >
            <div class="ahinc-card__head">
              <div>
                <h3>{{ unitsRatesBlock.title }}</h3>
                <p>{{ unitsRatesBlock.description }}</p>
              </div>
            </div>

            <div class="ahinc-units__controls">
              <div class="ahinc-seg">
                <span
                  v-for="(mode, index) in unitsRatesBlock.modes"
                  :key="mode"
                  class="ahinc-seg__item ahinc-stagger"
                  :class="{ 'is-active': index === 0 }"
                  :style="{ '--index': index }"
                  >{{ mode }}</span
                >
              </div>

              <div class="ahinc-seg ahinc-seg--small">
                <span
                  v-for="(currency, index) in unitsRatesBlock.currencies"
                  :key="currency"
                  class="ahinc-seg__item"
                  :class="{ 'is-active': index === 0 }"
                  >{{ currency }}</span
                >
              </div>
            </div>

            <div
              class="ahinc-rates"
              role="table"
              aria-label="Sample aparthotel unit rates"
            >
              <div class="ahinc-rates__row ahinc-rates__row--head" role="row">
                <span role="columnheader"></span>
                <span
                  v-for="plan in unitsRatesBlock.plans"
                  :key="plan.short"
                  role="columnheader"
                  :title="plan.label"
                  >{{ plan.short }}</span
                >
              </div>

              <div
                v-for="(row, index) in unitsRatesBlock.rows"
                :key="row.label"
                class="ahinc-rates__row ahinc-stagger"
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

          <!-- 02 HOUSEKEEPING -->
          <article
            class="ahinc-card ahinc-hk"
            data-ahinc-reveal
            style="--delay: 100ms"
          >
            <div class="ahinc-card__head">
              <div>
                <h3>{{ housekeepingBlock.title }}</h3>
                <p>{{ housekeepingBlock.description }}</p>
              </div>

              <ul class="ahinc-chips">
                <li
                  v-for="chip in housekeepingBlock.chips"
                  :key="chip"
                  class="ahinc-pill"
                >
                  {{ chip }}
                </li>
              </ul>
            </div>

            <div class="ahinc-bundle ahinc-stagger" :style="{ '--index': 0 }">
              <span class="ahinc-bundle__icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 12l2 2 4-4"
                  />
                </svg>
              </span>
              <div>
                <strong>{{ housekeepingBlock.bundle.name }}</strong>
                <small>{{ housekeepingBlock.bundle.includes }}</small>
              </div>
            </div>

            <div class="ahinc-prices">
              <div
                v-for="(price, index) in housekeepingBlock.prices"
                :key="price.label"
                class="ahinc-price ahinc-stagger"
                :class="`ahinc-tone--${price.tone}`"
                :style="{ '--index': index + 1 }"
              >
                <small>{{ price.label }}</small>
                <strong>{{ price.value }}</strong>
              </div>
            </div>
          </article>

          <!-- 03 NIGHT AUDIT -->
          <article
            class="ahinc-card ahinc-audit"
            data-ahinc-reveal
            style="--delay: 0ms"
          >
            <div class="ahinc-audit__body">
              <h3>{{ nightAuditBlock.title }}</h3>
              <p>{{ nightAuditBlock.description }}</p>

              <div class="ahinc-audit__rows">
                <div
                  v-for="(row, index) in nightAuditBlock.rows"
                  :key="row.label"
                  class="ahinc-audit__row ahinc-stagger"
                  :style="{ '--index': index }"
                >
                  <span>{{ row.label }}</span>
                  <strong>{{ row.value }}</strong>
                </div>
              </div>

              <span class="ahinc-pill ahinc-pill--dark">{{
                nightAuditBlock.note
              }}</span>
            </div>
          </article>

          <!-- 04 GUEST PROFILES & REPORTS -->
          <article
            class="ahinc-card ahinc-guests"
            data-ahinc-reveal
            style="--delay: 100ms"
          >
            <div class="ahinc-guests__head">
              <div>
                <h3>{{ guestsReportsBlock.title }}</h3>
                <p>{{ guestsReportsBlock.description }}</p>
              </div>
            </div>

            <span class="ahinc-pill ahinc-guests__room">{{
              guestsReportsBlock.tag
            }}</span>

            <div class="ahinc-guests__list">
              <div
                v-for="(item, index) in guestsReportsBlock.items"
                :key="item.name"
                class="ahinc-guests__item ahinc-stagger"
                :style="{ '--index': index }"
              >
                <span>{{ item.name }}</span>
                <strong>{{ item.status }}</strong>
              </div>
            </div>
          </article>

          <!-- 05 SUMMARY LIST (ALL 6 ITEMS) -->
          <article
            class="ahinc-card ahinc-summary"
            data-ahinc-reveal
            style="--delay: 100ms"
          >
            <div class="ahinc-card__head">
              <div>
                <h3>{{ summaryBlock.title }}</h3>
                <p>{{ summaryBlock.description }}</p>
              </div>

              <span class="ahinc-pill">{{ summaryBlock.badge }}</span>
            </div>

            <div class="ahinc-summary__list">
              <div
                v-for="(row, index) in summaryBlock.rows"
                :key="row.name"
                class="ahinc-summary__row ahinc-stagger"
                :style="{ '--index': index }"
              >
                <span class="ahinc-summary__index">
                  {{ String(index + 1).padStart(2, "0") }}
                </span>

                <span
                  class="ahinc-summary__icon"
                  :class="`ahinc-summary__icon--${index}`"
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

                <span class="ahinc-summary__name">{{ row.name }}</span>

                <span class="ahinc-summary__status">{{ row.status }}</span>
              </div>
            </div>

            <p class="ahinc-summary__footer">
              <span class="ahinc-dot" aria-hidden="true"></span>
              {{ summaryBlock.footer }}
            </p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
