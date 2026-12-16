<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import CurvedSection from "../../../../components/InnerPages/CurvedSection.vue";
import {
  showcase,
  teamImage,
  rentalImage,
  features,
  dashboard,
} from "./VacationRentalsIntroData.js";
import "./VacationRentalsIntro.css";

const root = ref(null);
const visible = ref(false);
let observer = null;

onMounted(() => {
  if (!root.value) return;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reducedMotion || !("IntersectionObserver" in window)) {
    visible.value = true;
    return;
  }
  observer = new IntersectionObserver(
    ([entry]) => {
      visible.value = entry.isIntersecting;
    },
    { threshold: 0.08 },
  );
  observer.observe(root.value);
});

onBeforeUnmount(() => {
  observer?.disconnect();
});
</script>

<template>
  <CurvedSection tone="white">
    <div ref="root" class="mavr" :class="{ 'mavr--visible': visible }">
      <div class="mavr__grid">
        <div class="mavr__left">
          <div class="mavr__heading mavr-reveal">
            <h2>{{ showcase.title }}</h2>
            <p class="lead">{{ showcase.description }}</p>
          </div>

          <div class="mavr__tags">
            <span
              v-for="(tag, index) in showcase.tags"
              :key="tag"
              class="mavr__tag"
              :style="{ '--index': index }"
            >
              {{ tag }}
            </span>
          </div>

          <div class="mavr__bottom">
            <article class="mavr__portrait mavr-reveal">
              <img
                v-if="teamImage.src"
                :src="teamImage.src"
                :alt="teamImage.alt"
                class="mavr__portrait-image"
                loading="lazy"
                decoding="async"
              />
              <div class="mavr__portrait-overlay"></div>
              <div class="mavr__portrait-content">
                <span class="mavr__portrait-label">{{ teamImage.label }}</span>
                <span class="mavr__portrait-caption">{{
                  teamImage.caption
                }}</span>
                <div class="mavr__portrait-progress" aria-hidden="true">
                  <span></span>
                </div>
              </div>
            </article>

            <article class="mavr__info mavr-reveal">
              <h3>{{ features.title }}</h3>
              <ul class="mavr__list">
                <li
                  v-for="(item, index) in features.items"
                  :key="item.title"
                  class="mavr__item"
                  :style="{ '--index': index }"
                >
                  <span class="mavr__item-icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.7"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="m8 12 3 3 5-6" />
                    </svg>
                  </span>
                  <div class="mavr__item-text">
                    <strong>{{ item.title }}</strong>
                    <p>{{ item.description }}</p>
                  </div>
                </li>
              </ul>
            </article>
          </div>
        </div>

        <article class="mavr__visual mavr-reveal">
          <img
            v-if="rentalImage.src"
            :src="rentalImage.src"
            :alt="rentalImage.alt"
            class="mavr__rental-image"
            loading="lazy"
            decoding="async"
          />
          <div class="mavr__visual-overlay"></div>

          <div class="mavr__dashboard">
            <div class="mavr__metrics">
              <div
                v-for="metric in dashboard.metrics"
                :key="metric.label"
                class="mavr__metric"
              >
                <span class="mavr__metric-label">{{ metric.label }}</span>
                <div class="mavr__metric-main">
                  <span class="mavr__metric-value">{{ metric.value }}</span>
                  <span class="mavr__metric-unit">{{ metric.unit }}</span>
                </div>
              </div>
            </div>

            <div class="mavr__chart">
              <div class="mavr__chart-header">
                <span>{{ dashboard.occupancy.label }}</span>
                <span class="mavr__chart-status">{{
                  dashboard.occupancy.value
                }}</span>
              </div>
              <div class="mavr__bars" aria-hidden="true">
                <span
                  v-for="n in dashboard.occupancy.bars"
                  :key="n"
                  :class="{ 'is-active': n <= dashboard.occupancy.activeBars }"
                  :style="{ '--index': n }"
                ></span>
              </div>
            </div>
          </div>

          <div class="mavr__alerts">
            <div
              v-for="(alert, index) in dashboard.alerts"
              :key="alert.title"
              class="mavr__alert"
              :style="{ '--index': index }"
            >
              <span class="mavr__alert-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7" />
                  <path d="M10 20a2 2 0 0 0 4 0" />
                </svg>
              </span>
              <div class="mavr__alert-text">
                <strong>{{ alert.title }}</strong>
                <small>{{ alert.detail }}</small>
              </div>
              <span class="mavr__alert-time">{{ alert.time }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </CurvedSection>
</template>
