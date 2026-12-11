<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import CurvedSection from "../../../../components/InnerPages/CurvedSection.vue";
import {
  showcase,
  teamImage,
  guestHouseImage,
  features,
  dashboard,
} from "./GuestHousesIntroData.js";
import "./GuestHousesIntro.css";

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
    <div ref="root" class="magh" :class="{ 'magh--visible': visible }">
      <div class="magh__grid">
        <!-- LEFT SIDE -->
        <div class="magh__left">
          <div class="magh__heading magh-reveal">
            <h2>{{ showcase.title }}</h2>
            <p class="lead">{{ showcase.description }}</p>
          </div>

          <div class="magh__tags">
            <span
              v-for="(tag, index) in showcase.tags"
              :key="tag"
              class="magh__tag"
              :style="{ '--index': index }"
            >
              {{ tag }}
            </span>
          </div>

          <div class="magh__bottom">
            <article class="magh__portrait magh-reveal">
              <img
                v-if="teamImage.src"
                :src="teamImage.src"
                :alt="teamImage.alt"
                class="magh__portrait-image"
                loading="lazy"
                decoding="async"
              />
              <div class="magh__portrait-overlay"></div>
              <div class="magh__portrait-content">
                <span class="magh__portrait-label">{{ teamImage.label }}</span>
                <span class="magh__portrait-caption">{{ teamImage.caption }}</span>
                <div class="magh__portrait-progress" aria-hidden="true">
                  <span></span>
                </div>
              </div>
            </article>

            <article class="magh__info magh-reveal">
              <h3>{{ features.title }}</h3>
              <ul class="magh__list">
                <li
                  v-for="(item, index) in features.items"
                  :key="item.title"
                  class="magh__item"
                  :style="{ '--index': index }"
                >
                  <span class="magh__item-icon" aria-hidden="true">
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
                  <div class="magh__item-text">
                    <strong>{{ item.title }}</strong>
                    <p>{{ item.description }}</p>
                  </div>
                </li>
              </ul>
            </article>
          </div>
        </div>

        <!-- RIGHT SIDE — LARGE IMAGE WITH GUEST HOUSE MOCK -->
        <article class="magh__visual magh-reveal">
          <img
            v-if="guestHouseImage.src"
            :src="guestHouseImage.src"
            :alt="guestHouseImage.alt"
            class="magh__guesthouse-image"
            loading="lazy"
            decoding="async"
          />
          <div class="magh__visual-overlay"></div>

          <div class="magh__dashboard">
            <div class="magh__metrics">
              <div
                v-for="metric in dashboard.metrics"
                :key="metric.label"
                class="magh__metric"
              >
                <span class="magh__metric-label">{{ metric.label }}</span>
                <div class="magh__metric-main">
                  <span class="magh__metric-value">{{ metric.value }}</span>
                  <span class="magh__metric-unit">{{ metric.unit }}</span>
                </div>
              </div>
            </div>

            <div class="magh__chart">
              <div class="magh__chart-header">
                <span>{{ dashboard.occupancy.label }}</span>
                <span class="magh__chart-status">{{ dashboard.occupancy.value }}</span>
              </div>
              <div class="magh__bars" aria-hidden="true">
                <span
                  v-for="n in dashboard.occupancy.bars"
                  :key="n"
                  :class="{ 'is-active': n <= dashboard.occupancy.activeBars }"
                  :style="{ '--index': n }"
                ></span>
              </div>
            </div>
          </div>

          <div class="magh__alerts">
            <div
              v-for="(alert, index) in dashboard.alerts"
              :key="alert.title"
              class="magh__alert"
              :style="{ '--index': index }"
            >
              <span class="magh__alert-icon" aria-hidden="true">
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
              <div class="magh__alert-text">
                <strong>{{ alert.title }}</strong>
                <small>{{ alert.detail }}</small>
              </div>
              <span class="magh__alert-time">{{ alert.time }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </CurvedSection>
</template>