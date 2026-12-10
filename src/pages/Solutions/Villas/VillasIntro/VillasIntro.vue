<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

import CurvedSection from "../../../../components/InnerPages/CurvedSection.vue";

import {
  showcase,
  teamImage,
  villaImage,
  features,
  dashboard,
} from "./VillasIntroData.js";

import "./VillasIntro.css";

const root = ref(null);
const visible = ref(false);

let observer = null;

/* =========================================
   SCROLL ANIMATION
========================================= */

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
    {
      threshold: 0.08,
    },
  );

  observer.observe(root.value);
});

onBeforeUnmount(() => {
  observer?.disconnect();
});
</script>

<template>
  <CurvedSection tone="white">
    <div ref="root" class="mav" :class="{ 'mav--visible': visible }">
      <div class="mav__grid">
        <!-- =====================================
             LEFT SIDE
        ====================================== -->

        <div class="mav__left">
          <!-- Heading and paragraph -->

          <div class="mav__heading mav-reveal">
            <h2>
              {{ showcase.title }}
            </h2>

            <p class="lead">
              {{ showcase.description }}
            </p>
          </div>

          <!-- Feature tags -->

          <div class="mav__tags">
            <span
              v-for="(tag, index) in showcase.tags"
              :key="tag"
              class="mav__tag"
              :style="{ '--index': index }"
            >
              {{ tag }}
            </span>
          </div>

          <!-- =====================================
               BOTTOM LEFT AREA
          ====================================== -->

          <div class="mav__bottom">
            <!-- Small portrait image -->

            <article class="mav__portrait mav-reveal">
              <img
                v-if="teamImage.src"
                :src="teamImage.src"
                :alt="teamImage.alt"
                class="mav__portrait-image"
                loading="lazy"
                decoding="async"
              />

              <div class="mav__portrait-overlay"></div>

              <div class="mav__portrait-content">
                <span class="mav__portrait-label">
                  {{ teamImage.label }}
                </span>

                <span class="mav__portrait-caption">
                  {{ teamImage.caption }}
                </span>

                <!-- Decorative animated line -->

                <div class="mav__portrait-progress" aria-hidden="true">
                  <span></span>
                </div>
              </div>
            </article>

            <!-- The three features -->

            <article class="mav__info mav-reveal">
              <h3>
                {{ features.title }}
              </h3>

              <ul class="mav__list">
                <li
                  v-for="(item, index) in features.items"
                  :key="item.title"
                  class="mav__item"
                  :style="{ '--index': index }"
                >
                  <span class="mav__item-icon" aria-hidden="true">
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

                  <div class="mav__item-text">
                    <strong>{{ item.title }}</strong>

                    <p>{{ item.description }}</p>
                  </div>
                </li>
              </ul>
            </article>
          </div>
        </div>

        <!-- =====================================
             RIGHT SIDE — LARGE IMAGE WITH VILLA MOCK
        ====================================== -->

        <article class="mav__visual mav-reveal">
          <img
            v-if="villaImage.src"
            :src="villaImage.src"
            :alt="villaImage.alt"
            class="mav__villa-image"
            loading="lazy"
            decoding="async"
          />

          <div class="mav__visual-overlay"></div>

          <!-- Floating dashboard -->

          <div class="mav__dashboard">
            <div class="mav__metrics">
              <div
                v-for="metric in dashboard.metrics"
                :key="metric.label"
                class="mav__metric"
              >
                <span class="mav__metric-label">
                  {{ metric.label }}
                </span>

                <div class="mav__metric-main">
                  <span class="mav__metric-value">
                    {{ metric.value }}
                  </span>

                  <span class="mav__metric-unit">
                    {{ metric.unit }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Occupancy bars -->

            <div class="mav__chart">
              <div class="mav__chart-header">
                <span>{{ dashboard.occupancy.label }}</span>

                <span class="mav__chart-status">
                  {{ dashboard.occupancy.value }}
                </span>
              </div>

              <div class="mav__bars" aria-hidden="true">
                <span
                  v-for="n in dashboard.occupancy.bars"
                  :key="n"
                  :class="{
                    'is-active': n <= dashboard.occupancy.activeBars,
                  }"
                  :style="{ '--index': n }"
                ></span>
              </div>
            </div>
          </div>

          <!-- Floating operational alerts -->

          <div class="mav__alerts">
            <div
              v-for="(alert, index) in dashboard.alerts"
              :key="alert.title"
              class="mav__alert"
              :style="{ '--index': index }"
            >
              <span class="mav__alert-icon" aria-hidden="true">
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

              <div class="mav__alert-text">
                <strong>{{ alert.title }}</strong>

                <small>{{ alert.detail }}</small>
              </div>

              <span class="mav__alert-time">
                {{ alert.time }}
              </span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </CurvedSection>
</template>