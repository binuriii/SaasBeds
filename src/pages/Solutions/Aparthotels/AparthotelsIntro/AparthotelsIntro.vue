<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import CurvedSection from "../../../../components/InnerPages/CurvedSection.vue";
import { aparthotelIntro, aparthotelFeatures } from "./AparthotelsIntroData.js";
import "./AparthotelsIntro.css";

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
      class="ahi"
      :class="{
        'ahi--js': ready,
        'ahi--visible': visible,
      }"
    >
      <div class="ahi__grid">
        <div class="ahi__left ahi__reveal">
          <div class="ahi__heading">
            <h2>{{ aparthotelIntro.title }}</h2>
          </div>

          <div class="ahi__main-media" v-if="aparthotelIntro.image">
            <img
              :src="aparthotelIntro.image"
              :alt="aparthotelIntro.alt"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div class="ahi__right ahi__reveal">
          <div class="ahi__accordion">
            <article
              v-for="(feature, index) in aparthotelFeatures"
              :key="feature.id"
              class="ahi__item"
              :class="{ 'ahi__item--active': activeIndex === index }"
              :style="{ '--ahi-index': index }"
            >
              <h3 class="ahi__item-heading">
                <button
                  type="button"
                  class="ahi__trigger"
                  :id="`ahi-trigger-${feature.id}`"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`ahi-panel-${feature.id}`"
                  @click="toggleFeature(index)"
                >
                  <span class="ahi__number">{{ feature.id }}.</span>
                  <span class="ahi__item-title">{{ feature.title }}</span>
                  <span class="ahi__arrow" aria-hidden="true">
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
                :id="`ahi-panel-${feature.id}`"
                class="ahi__expand"
                role="region"
                :aria-labelledby="`ahi-trigger-${feature.id}`"
                :aria-hidden="activeIndex !== index"
                :inert="activeIndex !== index"
              >
                <div class="ahi__expand-inner">
                  <div class="ahi__detail">
                    <div class="ahi__detail-content">
                      <p>{{ feature.description }}</p>
                    </div>
                    <div v-if="feature.image" class="ahi__detail-media">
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
