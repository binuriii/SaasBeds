<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import {
  heading,
  packagesBlock,
  fnbBlock,
  operationsBlock,
  b2bBlock,
  summaryBlock,
} from "./ResortsIncludedData.js";
import "./ResortsIncluded.css";

const root = ref(null);
let observer = null;

/* Line icons matching the 4 core resort blocks */
const rowIcons = [
  "M3 8h18v13H3zM12 8v13M3 12h18M12 8C2 8 5-2 12 8M12 8C22 8 19-2 12 8",
  "M4 3v7a3 3 0 0 0 6 0V3M7 3v18M16 3v18M16 3c3 0 4 3 4 6s-1 5-4 5",
  "M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 12l2 2 4-4",
  "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
];

onMounted(() => {
  if (!root.value) return;

  const elements = root.value.querySelectorAll("[data-rsi-reveal]");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  root.value.classList.add("rsi--animated");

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
  <section class="rsi-section section" aria-labelledby="rsi-title">
    <div class="container">
      <div ref="root" class="rsi">
        <!-- SECTION HEADING -->
        <header class="rsi__heading" data-rsi-reveal>
          <h2 id="rsi-title">{{ heading.title }}</h2>
          <p class="lead">{{ heading.description }}</p>
        </header>

        <div class="rsi__grid">
          <!-- 01 PACKAGES (DARK) -->
          <article
            class="rsi-card rsi-packages"
            data-rsi-reveal
            style="--delay: 0ms"
          >
            <div class="rsi-card__head">
              <div>
                <h3>{{ packagesBlock.title }}</h3>
                <p>{{ packagesBlock.description }}</p>
              </div>
            </div>

            <div class="rsi-packages__controls">
              <div class="rsi-seg">
                <span
                  v-for="(market, index) in packagesBlock.markets"
                  :key="market"
                  class="rsi-seg__item rsi-stagger"
                  :class="{ 'is-active': index === 0 }"
                  :style="{ '--index': index }"
                  >{{ market }}</span
                >
              </div>

              <div class="rsi-seg rsi-seg--small">
                <span
                  v-for="(currency, index) in packagesBlock.currencies"
                  :key="currency"
                  class="rsi-seg__item"
                  :class="{ 'is-active': index === 0 }"
                  >{{ currency }}</span
                >
              </div>
            </div>

            <div
              class="rsi-rates"
              role="table"
              aria-label="Sample resort package matrix"
            >
              <div class="rsi-rates__row rsi-rates__row--head" role="row">
                <span role="columnheader"></span>
                <span
                  v-for="plan in packagesBlock.plans"
                  :key="plan.short"
                  role="columnheader"
                  :title="plan.label"
                  >{{ plan.short }}</span
                >
              </div>

              <div
                v-for="(row, index) in packagesBlock.rows"
                :key="row.label"
                class="rsi-rates__row rsi-stagger"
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

          <!-- 02 FOOD AND BEVERAGE -->
          <article
            class="rsi-card rsi-fnb"
            data-rsi-reveal
            style="--delay: 100ms"
          >
            <div class="rsi-card__head">
              <div>
                <h3>{{ fnbBlock.title }}</h3>
                <p>{{ fnbBlock.description }}</p>
              </div>

              <ul class="rsi-chips">
                <li v-for="chip in fnbBlock.chips" :key="chip" class="rsi-pill">
                  {{ chip }}
                </li>
              </ul>
            </div>

            <div class="rsi-bundle rsi-stagger" :style="{ '--index': 0 }">
              <span class="rsi-bundle__icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M16 3v18M16 3c3 0 4 3 4 6s-1 5-4 5"
                  />
                </svg>
              </span>
              <div>
                <strong>{{ fnbBlock.bundle.name }}</strong>
                <small>{{ fnbBlock.bundle.includes }}</small>
              </div>
            </div>

            <div class="rsi-prices">
              <div
                v-for="(price, index) in fnbBlock.prices"
                :key="price.label"
                class="rsi-price rsi-stagger"
                :class="`rsi-tone--${price.tone}`"
                :style="{ '--index': index + 1 }"
              >
                <small>{{ price.label }}</small>
                <strong>{{ price.value }}</strong>
              </div>
            </div>
          </article>

          <!-- 03 OPERATIONS -->
          <article
            class="rsi-card rsi-ops"
            data-rsi-reveal
            style="--delay: 0ms"
          >
            <div class="rsi-ops__body">
              <h3>{{ operationsBlock.title }}</h3>
              <p>{{ operationsBlock.description }}</p>

              <div class="rsi-ops__rows">
                <div
                  v-for="(row, index) in operationsBlock.rows"
                  :key="row.label"
                  class="rsi-ops__row rsi-stagger"
                  :style="{ '--index': index }"
                >
                  <span>{{ row.label }}</span>
                  <strong>{{ row.value }}</strong>
                </div>
              </div>

              <span class="rsi-pill rsi-pill--dark">{{
                operationsBlock.note
              }}</span>
            </div>
          </article>

          <!-- 04 B2B -->
          <article
            class="rsi-card rsi-b2b"
            data-rsi-reveal
            style="--delay: 100ms"
          >
            <div class="rsi-b2b__head">
              <div>
                <h3>{{ b2bBlock.title }}</h3>
                <p>{{ b2bBlock.description }}</p>
              </div>
            </div>

            <span class="rsi-pill rsi-b2b__room">{{ b2bBlock.tag }}</span>

            <div class="rsi-b2b__list">
              <div
                v-for="(item, index) in b2bBlock.items"
                :key="item.name"
                class="rsi-b2b__item rsi-stagger"
                :style="{ '--index': index }"
              >
                <span>{{ item.name }}</span>
                <strong>{{ item.status }}</strong>
              </div>
            </div>
          </article>

          <!-- 05 SUMMARY LIST -->
          <article
            class="rsi-card rsi-summary"
            data-rsi-reveal
            style="--delay: 100ms"
          >
            <div class="rsi-card__head">
              <div>
                <h3>{{ summaryBlock.title }}</h3>
                <p>{{ summaryBlock.description }}</p>
              </div>

              <span class="rsi-pill">{{ summaryBlock.badge }}</span>
            </div>

            <div class="rsi-summary__list">
              <div
                v-for="(row, index) in summaryBlock.rows"
                :key="row.name"
                class="rsi-summary__row rsi-stagger"
                :style="{ '--index': index }"
              >
                <span class="rsi-summary__index">
                  {{ String(index + 1).padStart(2, "0") }}
                </span>

                <span
                  class="rsi-summary__icon"
                  :class="`rsi-summary__icon--${index}`"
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

                <span class="rsi-summary__name">{{ row.name }}</span>

                <span class="rsi-summary__status">{{ row.status }}</span>
              </div>
            </div>

            <p class="rsi-summary__footer">
              <span class="rsi-dot" aria-hidden="true"></span>
              {{ summaryBlock.footer }}
            </p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
