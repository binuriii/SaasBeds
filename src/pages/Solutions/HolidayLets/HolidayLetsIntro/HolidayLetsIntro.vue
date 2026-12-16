<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import CurvedSection from "../../../../components/InnerPages/CurvedSection.vue";
import { holidayLetIntro, holidayLetFeatures } from "./HolidayLetsIntroData.js";
import "./HolidayLetsIntro.css";

const root = ref(null);
const visible = ref(false);
const ready = ref(false);
const activeIndex = ref(0);

let observer;

const toggleFeature = (index) => {
  activeIndex.value = activeIndex.value === index ? -1 : index;
};

onMounted(() => {
  if (!root.value) return;
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    visible.value = true;
    return;
  }
  ready.value = true;
  observer = new IntersectionObserver(
    ([entry]) => {
      visible.value = entry.isIntersecting;
    },
    { threshold: 0.08 },
  );
  observer.observe(root.value);
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <CurvedSection tone="white">
    <div
      ref="root"
      class="hli"
      :class="{
        'hli--js': ready,
        'hli--visible': visible,
      }"
    >
      <div class="hli__grid">
        <div class="hli__left hli__reveal">
          <div class="hli__heading">
            <h2>{{ holidayLetIntro.title }}</h2>
          </div>

          <div class="hli__main-media" v-if="holidayLetIntro.image">
            <img
              :src="holidayLetIntro.image"
              :alt="holidayLetIntro.alt"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div class="hli__right hli__reveal">
          <div class="hli__accordion">
            <article
              v-for="(feature, index) in holidayLetFeatures"
              :key="feature.id"
              class="hli__item"
              :class="{ 'hli__item--active': activeIndex === index }"
              :style="{ '--hli-index': index }"
            >
              <h3 class="hli__item-heading">
                <button
                  type="button"
                  class="hli__trigger"
                  :id="`hli-trigger-${feature.id}`"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`hli-panel-${feature.id}`"
                  @click="toggleFeature(index)"
                >
                  <span class="hli__number">{{ feature.id }}.</span>
                  <span class="hli__item-title">{{ feature.title }}</span>
                  <span class="hli__arrow" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.7"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </span>
                </button>
              </h3>

              <div
                :id="`hli-panel-${feature.id}`"
                class="hli__expand"
                role="region"
                :aria-labelledby="`hli-trigger-${feature.id}`"
                :aria-hidden="activeIndex !== index"
                :inert="activeIndex !== index"
              >
                <div class="hli__expand-inner">
                  <div class="hli__detail">
                    <div class="hli__detail-content">
                      <p>{{ feature.description }}</p>
                    </div>
                    <div v-if="feature.image" class="hli__detail-media">
                      <img
                        :src="feature.image"
                        :alt="feature.alt"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  </CurvedSection>
</template>
