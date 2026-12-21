<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import {
  heading,
  bespokeDesignBlock,
  bookingIntegrationBlock,
  seoSpeedBlock,
  launchSupportBlock,
  summaryBlock,
} from "./HotelWebsiteDesignIncludedData.js";
import "./HotelWebsiteDesignIncluded.css";

const root = ref(null);
let observer = null;

const rowIcons = [
  "M12 2L2 7l10 5 10-5-10-5ZM2 17l10 5 10-5M2 12l10 5 10-5",
  "M5 2h14a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 16h.01",
  "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2ZM2 12h20",
  "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.35-4.35",
  "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z",
  "M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3",
];

onMounted(() => {
  if (!root.value) return;

  const elements = root.value.querySelectorAll("[data-hwdinc-reveal]");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  root.value.classList.add("hwdinc--animated");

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
  <section class="hwdinc-section section" aria-labelledby="hwdinc-title">
    <div class="container">
      <div ref="root" class="hwdinc">
        <!-- SECTION HEADING -->
        <header class="hwdinc__heading" data-hwdinc-reveal>
          <h2 id="hwdinc-title">{{ heading.title }}</h2>
          <p class="lead">{{ heading.description }}</p>
        </header>

        <div class="hwdinc__grid">
          <!-- 01 BESPOKE UI/UX & PAGES (DARK) -->
          <article
            class="hwdinc-card hwdinc-design"
            data-hwdinc-reveal
            style="--delay: 0ms"
          >
            <div class="hwdinc-card__head">
              <div>
                <h3>{{ bespokeDesignBlock.title }}</h3>
                <p>{{ bespokeDesignBlock.description }}</p>
              </div>
            </div>

            <div class="hwdinc-design__controls">
              <div class="hwdinc-seg">
                <span
                  v-for="(mode, index) in bespokeDesignBlock.modes"
                  :key="mode"
                  class="hwdinc-seg__item hwdinc-stagger"
                  :class="{ 'is-active': index === 0 }"
                  :style="{ '--index': index }"
                  >{{ mode }}</span
                >
              </div>

              <div class="hwdinc-seg hwdinc-seg--small">
                <span
                  v-for="(currency, index) in bespokeDesignBlock.currencies"
                  :key="currency"
                  class="hwdinc-seg__item"
                  :class="{ 'is-active': index === 0 }"
                  >{{ currency }}</span
                >
              </div>
            </div>

            <div
              class="hwdinc-rates"
              role="table"
              aria-label="Custom hotel website page modules"
            >
              <div class="hwdinc-rates__row hwdinc-rates__row--head" role="row">
                <span role="columnheader"></span>
                <span
                  v-for="plan in bespokeDesignBlock.plans"
                  :key="plan.short"
                  role="columnheader"
                  :title="plan.label"
                  >{{ plan.short }}</span
                >
              </div>

              <div
                v-for="(row, index) in bespokeDesignBlock.rows"
                :key="row.label"
                class="hwdinc-rates__row hwdinc-stagger"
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

          <!-- 02 BOOKING ENGINE & AI INTEGRATION -->
          <article
            class="hwdinc-card hwdinc-booking"
            data-hwdinc-reveal
            style="--delay: 100ms"
          >
            <div class="hwdinc-card__head">
              <div>
                <h3>{{ bookingIntegrationBlock.title }}</h3>
                <p>{{ bookingIntegrationBlock.description }}</p>
              </div>

              <ul class="hwdinc-chips">
                <li
                  v-for="chip in bookingIntegrationBlock.chips"
                  :key="chip"
                  class="hwdinc-pill"
                >
                  {{ chip }}
                </li>
              </ul>
            </div>

            <div class="hwdinc-bundle hwdinc-stagger" :style="{ '--index': 0 }">
              <span class="hwdinc-bundle__icon" aria-hidden="true">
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
                <strong>{{ bookingIntegrationBlock.bundle.name }}</strong>
                <small>{{ bookingIntegrationBlock.bundle.includes }}</small>
              </div>
            </div>

            <div class="hwdinc-prices">
              <div
                v-for="(price, index) in bookingIntegrationBlock.prices"
                :key="price.label"
                class="hwdinc-price hwdinc-stagger"
                :class="`hwdinc-tone--${price.tone}`"
                :style="{ '--index': index + 1 }"
              >
                <small>{{ price.label }}</small>
                <strong>{{ price.value }}</strong>
              </div>
            </div>
          </article>

          <!-- 03 TECHNICAL SEO & SPEED -->
          <article
            class="hwdinc-card hwdinc-seo"
            data-hwdinc-reveal
            style="--delay: 0ms"
          >
            <div class="hwdinc-seo__body">
              <h3>{{ seoSpeedBlock.title }}</h3>
              <p>{{ seoSpeedBlock.description }}</p>

              <div class="hwdinc-seo__rows">
                <div
                  v-for="(row, index) in seoSpeedBlock.rows"
                  :key="row.label"
                  class="hwdinc-seo__row hwdinc-stagger"
                  :style="{ '--index': index }"
                >
                  <span>{{ row.label }}</span>
                  <strong>{{ row.value }}</strong>
                </div>
              </div>

              <span class="hwdinc-pill hwdinc-pill--dark">{{
                seoSpeedBlock.note
              }}</span>
            </div>
          </article>

          <!-- 04 LAUNCH & COLOMBO SUPPORT -->
          <article
            class="hwdinc-card hwdinc-launch"
            data-hwdinc-reveal
            style="--delay: 100ms"
          >
            <div class="hwdinc-launch__head">
              <div>
                <h3>{{ launchSupportBlock.title }}</h3>
                <p>{{ launchSupportBlock.description }}</p>
              </div>
            </div>

            <span class="hwdinc-pill hwdinc-launch__room">{{
              launchSupportBlock.tag
            }}</span>

            <div class="hwdinc-launch__list">
              <div
                v-for="(item, index) in launchSupportBlock.items"
                :key="item.name"
                class="hwdinc-launch__item hwdinc-stagger"
                :style="{ '--index': index }"
              >
                <span>{{ item.name }}</span>
                <strong>{{ item.status }}</strong>
              </div>
            </div>
          </article>

          <!-- 05 SUMMARY LIST -->
          <article
            class="hwdinc-card hwdinc-summary"
            data-hwdinc-reveal
            style="--delay: 100ms"
          >
            <div class="hwdinc-card__head">
              <div>
                <h3>{{ summaryBlock.title }}</h3>
                <p>{{ summaryBlock.description }}</p>
              </div>

              <span class="hwdinc-pill">{{ summaryBlock.badge }}</span>
            </div>

            <div class="hwdinc-summary__list">
              <div
                v-for="(row, index) in summaryBlock.rows"
                :key="row.name"
                class="hwdinc-summary__row hwdinc-stagger"
                :style="{ '--index': index }"
              >
                <span class="hwdinc-summary__index">
                  {{ String(index + 1).padStart(2, "0") }}
                </span>

                <span
                  class="hwdinc-summary__icon"
                  :class="`hwdinc-summary__icon--${index}`"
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

                <span class="hwdinc-summary__name">{{ row.name }}</span>

                <span class="hwdinc-summary__status">{{ row.status }}</span>
              </div>
            </div>

            <p class="hwdinc-summary__footer">
              <span class="hwdinc-dot" aria-hidden="true"></span>
              {{ summaryBlock.footer }}
            </p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
