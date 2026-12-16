<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import CurvedSection from "../../../../components/InnerPages/CurvedSection.vue";
import {
  showcase,
  teamImage,
  realEstateImage,
  features,
  dashboard,
} from "./RealEstateMgmtIntroData.js";
import "./RealEstateMgmtIntro.css";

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
    <div ref="root" class="mare" :class="{ 'mare--visible': visible }">
      <div class="mare__grid">
        <div class="mare__left">
          <div class="mare__heading mare-reveal">
            <h2>{{ showcase.title }}</h2>
            <p class="lead">{{ showcase.description }}</p>
          </div>

          <div class="mare__tags">
            <span
              v-for="(tag, index) in showcase.tags"
              :key="tag"
              class="mare__tag"
              :style="{ '--index': index }"
            >
              {{ tag }}
            </span>
          </div>

          <div class="mare__bottom">
            <article class="mare__portrait mare-reveal">
              <img
                v-if="teamImage.src"
                :src="teamImage.src"
                :alt="teamImage.alt"
                class="mare__portrait-image"
                loading="lazy"
                decoding="async"
              />
              <div class="mare__portrait-overlay"></div>
              <div class="mare__portrait-content">
                <span class="mare__portrait-label">{{ teamImage.label }}</span>
                <span class="mare__portrait-caption">{{
                  teamImage.caption
                }}</span>
                <div class="mare__portrait-progress" aria-hidden="true">
                  <span></span>
                </div>
              </div>
            </article>

            <article class="mare__info mare-reveal">
              <h3>{{ features.title }}</h3>
              <ul class="mare__list">
                <li
                  v-for="(item, index) in features.items"
                  :key="item.title"
                  class="mare__item"
                  :style="{ '--index': index }"
                >
                  <span class="mare__item-icon" aria-hidden="true">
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
                  <div class="mare__item-text">
                    <strong>{{ item.title }}</strong>
                    <p>{{ item.description }}</p>
                  </div>
                </li>
              </ul>
            </article>
          </div>
        </div>

        <article class="mare__visual mare-reveal">
          <img
            v-if="realEstateImage.src"
            :src="realEstateImage.src"
            :alt="realEstateImage.alt"
            class="mare__re-image"
            loading="lazy"
            decoding="async"
          />
          <div class="mare__visual-overlay"></div>

          <div class="mare__dashboard">
            <div class="mare__metrics">
              <div
                v-for="metric in dashboard.metrics"
                :key="metric.label"
                class="mare__metric"
              >
                <span class="mare__metric-label">{{ metric.label }}</span>
                <div class="mare__metric-main">
                  <span class="mare__metric-value">{{ metric.value }}</span>
                  <span class="mare__metric-unit">{{ metric.unit }}</span>
                </div>
              </div>
            </div>

            <div class="mare__chart">
              <div class="mare__chart-header">
                <span>{{ dashboard.occupancy.label }}</span>
                <span class="mare__chart-status">{{
                  dashboard.occupancy.value
                }}</span>
              </div>
              <div class="mare__bars" aria-hidden="true">
                <span
                  v-for="n in dashboard.occupancy.bars"
                  :key="n"
                  :class="{ 'is-active': n <= dashboard.occupancy.activeBars }"
                  :style="{ '--index': n }"
                ></span>
              </div>
            </div>
          </div>

          <div class="mare__alerts">
            <div
              v-for="(alert, index) in dashboard.alerts"
              :key="alert.title"
              class="mare__alert"
              :style="{ '--index': index }"
            >
              <span class="mare__alert-icon" aria-hidden="true">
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
              <div class="mare__alert-text">
                <strong>{{ alert.title }}</strong>
                <small>{{ alert.detail }}</small>
              </div>
              <span class="mare__alert-time">{{ alert.time }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </CurvedSection>
</template>
