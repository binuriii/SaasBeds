<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import {
  heading,
  unitTypesBlock,
  packagesExtrasBlock,
  restaurantPosBlock,
  channelsHkBlock,
  summaryBlock,
} from "./OutdoorStaysIncludedData.js";
import "./OutdoorStaysIncluded.css";

const root = ref(null);
let observer = null;

const rowIcons = [
  "M3 20h18L12 4 3 20Zm9-16v16",
  "M3 8h18v13H3zM12 8v13M3 12h18M12 8C2 8 5-2 12 8M12 8C22 8 19-2 12 8",
  "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2ZM2 12h20",
  "M4 12a8 8 0 0 1 14-5.3L21 9M20 12a8 8 0 0 1-14 5.3L3 15M21 4v5h-5M3 20v-5h5",
  "M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 12l2 2 4-4",
  "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7",
];

onMounted(() => {
  if (!root.value) return;

  const elements = root.value.querySelectorAll("[data-osinc-reveal]");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  root.value.classList.add("osinc--animated");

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
  <section class="osinc-section section" aria-labelledby="osinc-title">
    <div class="container">
      <div ref="root" class="osinc">
        <!-- SECTION HEADING -->
        <header class="osinc__heading" data-osinc-reveal>
          <h2 id="osinc-title">{{ heading.title }}</h2>
          <p class="lead">{{ heading.description }}</p>
        </header>

        <div class="osinc__grid">
          <!-- 01 UNIT TYPES & BOOKING ENGINE (DARK) -->
          <article
            class="osinc-card osinc-units"
            data-osinc-reveal
            style="--delay: 0ms"
          >
            <div class="osinc-card__head">
              <div>
                <h3>{{ unitTypesBlock.title }}</h3>
                <p>{{ unitTypesBlock.description }}</p>
              </div>
            </div>

            <div class="osinc-units__controls">
              <div class="osinc-seg">
                <span
                  v-for="(mode, index) in unitTypesBlock.modes"
                  :key="mode"
                  class="osinc-seg__item osinc-stagger"
                  :class="{ 'is-active': index === 0 }"
                  :style="{ '--index': index }"
                  >{{ mode }}</span
                >
              </div>

              <div class="osinc-seg osinc-seg--small">
                <span
                  v-for="(currency, index) in unitTypesBlock.currencies"
                  :key="currency"
                  class="osinc-seg__item"
                  :class="{ 'is-active': index === 0 }"
                  >{{ currency }}</span
                >
              </div>
            </div>

            <div
              class="osinc-rates"
              role="table"
              aria-label="Sample outdoor stay unit rates"
            >
              <div class="osinc-rates__row osinc-rates__row--head" role="row">
                <span role="columnheader"></span>
                <span
                  v-for="plan in unitTypesBlock.plans"
                  :key="plan.short"
                  role="columnheader"
                  :title="plan.label"
                  >{{ plan.short }}</span
                >
              </div>

              <div
                v-for="(row, index) in unitTypesBlock.rows"
                :key="row.label"
                class="osinc-rates__row osinc-stagger"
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

          <!-- 02 PACKAGES AND EXTRAS -->
          <article
            class="osinc-card osinc-packages"
            data-osinc-reveal
            style="--delay: 100ms"
          >
            <div class="osinc-card__head">
              <div>
                <h3>{{ packagesExtrasBlock.title }}</h3>
                <p>{{ packagesExtrasBlock.description }}</p>
              </div>

              <ul class="osinc-chips">
                <li
                  v-for="chip in packagesExtrasBlock.chips"
                  :key="chip"
                  class="osinc-pill"
                >
                  {{ chip }}
                </li>
              </ul>
            </div>

            <div class="osinc-bundle osinc-stagger" :style="{ '--index': 0 }">
              <span class="osinc-bundle__icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M3 8h18v13H3zM12 8v13M3 12h18M12 8C2 8 5-2 12 8M12 8C22 8 19-2 12 8"
                  />
                </svg>
              </span>
              <div>
                <strong>{{ packagesExtrasBlock.bundle.name }}</strong>
                <small>{{ packagesExtrasBlock.bundle.includes }}</small>
              </div>
            </div>

            <div class="osinc-prices">
              <div
                v-for="(price, index) in packagesExtrasBlock.prices"
                :key="price.label"
                class="osinc-price osinc-stagger"
                :class="`osinc-tone--${price.tone}`"
                :style="{ '--index': index + 1 }"
              >
                <small>{{ price.label }}</small>
                <strong>{{ price.value }}</strong>
              </div>
            </div>
          </article>

          <!-- 03 RESTAURANT POS -->
          <article
            class="osinc-card osinc-pos"
            data-osinc-reveal
            style="--delay: 0ms"
          >
            <div class="osinc-pos__body">
              <h3>{{ restaurantPosBlock.title }}</h3>
              <p>{{ restaurantPosBlock.description }}</p>

              <div class="osinc-pos__rows">
                <div
                  v-for="(row, index) in restaurantPosBlock.rows"
                  :key="row.label"
                  class="osinc-pos__row osinc-stagger"
                  :style="{ '--index': index }"
                >
                  <span>{{ row.label }}</span>
                  <strong>{{ row.value }}</strong>
                </div>
              </div>

              <span class="osinc-pill osinc-pill--dark">{{
                restaurantPosBlock.note
              }}</span>
            </div>
          </article>

          <!-- 04 CHANNEL MANAGER & HOUSEKEEPING -->
          <article
            class="osinc-card osinc-chk"
            data-osinc-reveal
            style="--delay: 100ms"
          >
            <div class="osinc-chk__head">
              <div>
                <h3>{{ channelsHkBlock.title }}</h3>
                <p>{{ channelsHkBlock.description }}</p>
              </div>
            </div>

            <span class="osinc-pill osinc-chk__room">{{
              channelsHkBlock.tag
            }}</span>

            <div class="osinc-chk__list">
              <div
                v-for="(item, index) in channelsHkBlock.items"
                :key="item.name"
                class="osinc-chk__item osinc-stagger"
                :style="{ '--index': index }"
              >
                <span>{{ item.name }}</span>
                <strong>{{ item.status }}</strong>
              </div>
            </div>
          </article>

          <!-- 05 SUMMARY LIST -->
          <article
            class="osinc-card osinc-summary"
            data-osinc-reveal
            style="--delay: 100ms"
          >
            <div class="osinc-card__head">
              <div>
                <h3>{{ summaryBlock.title }}</h3>
                <p>{{ summaryBlock.description }}</p>
              </div>

              <span class="osinc-pill">{{ summaryBlock.badge }}</span>
            </div>

            <div class="osinc-summary__list">
              <div
                v-for="(row, index) in summaryBlock.rows"
                :key="row.name"
                class="osinc-summary__row osinc-stagger"
                :style="{ '--index': index }"
              >
                <span class="osinc-summary__index">
                  {{ String(index + 1).padStart(2, "0") }}
                </span>

                <span
                  class="osinc-summary__icon"
                  :class="`osinc-summary__icon--${index}`"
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

                <span class="osinc-summary__name">{{ row.name }}</span>

                <span class="osinc-summary__status">{{ row.status }}</span>
              </div>
            </div>

            <p class="osinc-summary__footer">
              <span class="osinc-dot" aria-hidden="true"></span>
              {{ summaryBlock.footer }}
            </p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
