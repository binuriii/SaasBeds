<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import CurvedSection from "../../../../components/InnerPages/CurvedSection.vue";
import {
  showcase,
  teamImage,
  servicedAptImage,
  features,
  dashboard,
} from "./ServicedApartmentsIntroData.js";
import "./ServicedApartmentsIntro.css";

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
    <div ref="root" class="masa" :class="{ 'masa--visible': visible }">
      <div class="masa__grid">
        <!-- LEFT SIDE -->
        <div class="masa__left">
          <div class="masa__heading masa-reveal">
            <h2>{{ showcase.title }}</h2>
            <p class="lead">{{ showcase.description }}</p>
          </div>

          <div class="masa__tags">
            <span
              v-for="(tag, index) in showcase.tags"
              :key="tag"
              class="masa__tag"
              :style="{ '--index': index }"
            >
              {{ tag }}
            </span>
          </div>

          <div class="masa__bottom">
            <article class="masa__portrait masa-reveal">
              <img
                v-if="teamImage.src"
                :src="teamImage.src"
                :alt="teamImage.alt"
                class="masa__portrait-image"
                loading="lazy"
                decoding="async"
              />
              <div class="masa__portrait-overlay"></div>
              <div class="masa__portrait-content">
                <span class="masa__portrait-label">{{ teamImage.label }}</span>
                <span class="masa__portrait-caption">{{
                  teamImage.caption
                }}</span>
                <div class="masa__portrait-progress" aria-hidden="true">
                  <span></span>
                </div>
              </div>
            </article>

            <article class="masa__info masa-reveal">
              <h3>{{ features.title }}</h3>
              <ul class="masa__list">
                <li
                  v-for="(item, index) in features.items"
                  :key="item.title"
                  class="masa__item"
                  :style="{ '--index': index }"
                >
                  <span class="masa__item-icon" aria-hidden="true">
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
                  <div class="masa__item-text">
                    <strong>{{ item.title }}</strong>
                    <p>{{ item.description }}</p>
                  </div>
                </li>
              </ul>
            </article>
          </div>
        </div>

        <!-- RIGHT SIDE — LARGE IMAGE WITH SERVICED APARTMENT MOCK -->
        <article class="masa__visual masa-reveal">
          <img
            v-if="servicedAptImage.src"
            :src="servicedAptImage.src"
            :alt="servicedAptImage.alt"
            class="masa__apt-image"
            loading="lazy"
            decoding="async"
          />
          <div class="masa__visual-overlay"></div>

          <div class="masa__dashboard">
            <div class="masa__metrics">
              <div
                v-for="metric in dashboard.metrics"
                :key="metric.label"
                class="masa__metric"
              >
                <span class="masa__metric-label">{{ metric.label }}</span>
                <div class="masa__metric-main">
                  <span class="masa__metric-value">{{ metric.value }}</span>
                  <span class="masa__metric-unit">{{ metric.unit }}</span>
                </div>
              </div>
            </div>

            <div class="masa__chart">
              <div class="masa__chart-header">
                <span>{{ dashboard.occupancy.label }}</span>
                <span class="masa__chart-status">{{
                  dashboard.occupancy.value
                }}</span>
              </div>
              <div class="masa__bars" aria-hidden="true">
                <span
                  v-for="n in dashboard.occupancy.bars"
                  :key="n"
                  :class="{ 'is-active': n <= dashboard.occupancy.activeBars }"
                  :style="{ '--index': n }"
                ></span>
              </div>
            </div>
          </div>

          <div class="masa__alerts">
            <div
              v-for="(alert, index) in dashboard.alerts"
              :key="alert.title"
              class="masa__alert"
              :style="{ '--index': index }"
            >
              <span class="masa__alert-icon" aria-hidden="true">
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
              <div class="masa__alert-text">
                <strong>{{ alert.title }}</strong>
                <small>{{ alert.detail }}</small>
              </div>
              <span class="masa__alert-time">{{ alert.time }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </CurvedSection>
</template>
