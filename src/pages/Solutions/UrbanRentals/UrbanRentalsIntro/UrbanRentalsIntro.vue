<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import CurvedSection from "../../../../components/InnerPages/CurvedSection.vue";
import {
  showcase,
  teamImage,
  urbanImage,
  features,
  dashboard,
} from "./UrbanRentalsIntroData.js";
import "./UrbanRentalsIntro.css";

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
    <div ref="root" class="maur" :class="{ 'maur--visible': visible }">
      <div class="maur__grid">
        <div class="maur__left">
          <div class="maur__heading maur-reveal">
            <h2>{{ showcase.title }}</h2>
            <p class="lead">{{ showcase.description }}</p>
          </div>

          <div class="maur__tags">
            <span
              v-for="(tag, index) in showcase.tags"
              :key="tag"
              class="maur__tag"
              :style="{ '--index': index }"
            >
              {{ tag }}
            </span>
          </div>

          <div class="maur__bottom">
            <article class="maur__portrait maur-reveal">
              <img
                v-if="teamImage.src"
                :src="teamImage.src"
                :alt="teamImage.alt"
                class="maur__portrait-image"
                loading="lazy"
                decoding="async"
              />
              <div class="maur__portrait-overlay"></div>
              <div class="maur__portrait-content">
                <span class="maur__portrait-label">{{ teamImage.label }}</span>
                <span class="maur__portrait-caption">{{
                  teamImage.caption
                }}</span>
                <div class="maur__portrait-progress" aria-hidden="true">
                  <span></span>
                </div>
              </div>
            </article>

            <article class="maur__info maur-reveal">
              <h3>{{ features.title }}</h3>
              <ul class="maur__list">
                <li
                  v-for="(item, index) in features.items"
                  :key="item.title"
                  class="maur__item"
                  :style="{ '--index': index }"
                >
                  <span class="maur__item-icon" aria-hidden="true">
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
                  <div class="maur__item-text">
                    <strong>{{ item.title }}</strong>
                    <p>{{ item.description }}</p>
                  </div>
                </li>
              </ul>
            </article>
          </div>
        </div>

        <article class="maur__visual maur-reveal">
          <img
            v-if="urbanImage.src"
            :src="urbanImage.src"
            :alt="urbanImage.alt"
            class="maur__urban-image"
            loading="lazy"
            decoding="async"
          />
          <div class="maur__visual-overlay"></div>

          <div class="maur__dashboard">
            <div class="maur__metrics">
              <div
                v-for="metric in dashboard.metrics"
                :key="metric.label"
                class="maur__metric"
              >
                <span class="maur__metric-label">{{ metric.label }}</span>
                <div class="maur__metric-main">
                  <span class="maur__metric-value">{{ metric.value }}</span>
                  <span class="maur__metric-unit">{{ metric.unit }}</span>
                </div>
              </div>
            </div>

            <div class="maur__chart">
              <div class="maur__chart-header">
                <span>{{ dashboard.occupancy.label }}</span>
                <span class="maur__chart-status">{{
                  dashboard.occupancy.value
                }}</span>
              </div>
              <div class="maur__bars" aria-hidden="true">
                <span
                  v-for="n in dashboard.occupancy.bars"
                  :key="n"
                  :class="{ 'is-active': n <= dashboard.occupancy.activeBars }"
                  :style="{ '--index': n }"
                ></span>
              </div>
            </div>
          </div>

          <div class="maur__alerts">
            <div
              v-for="(alert, index) in dashboard.alerts"
              :key="alert.title"
              class="maur__alert"
              :style="{ '--index': index }"
            >
              <span class="maur__alert-icon" aria-hidden="true">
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
              <div class="maur__alert-text">
                <strong>{{ alert.title }}</strong>
                <small>{{ alert.detail }}</small>
              </div>
              <span class="maur__alert-time">{{ alert.time }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </CurvedSection>
</template>
