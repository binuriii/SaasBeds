<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import CurvedSection from "../../../../components/InnerPages/CurvedSection.vue";
import { outdoorIntro, outdoorFeatures } from "./OutdoorStaysIntroData.js";
import "./OutdoorStaysIntro.css";

const root = ref(null);
const visible = ref(false);
const ready = ref(false);
const activeIndex = ref(1);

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
      class="osi"
      :class="{
        'osi--js': ready,
        'osi--visible': visible,
      }"
    >
      <div class="osi__grid">
        <div class="osi__left osi__reveal">
          <div class="osi__heading">
            <h2>{{ outdoorIntro.title }}</h2>
          </div>

          <div class="osi__main-media" v-if="outdoorIntro.image">
            <img
              :src="outdoorIntro.image"
              :alt="outdoorIntro.alt"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div class="osi__right osi__reveal">
          <div class="osi__accordion">
            <article
              v-for="(feature, index) in outdoorFeatures"
              :key="feature.id"
              class="osi__item"
              :class="{ 'osi__item--active': activeIndex === index }"
              :style="{ '--osi-index': index }"
            >
              <h3 class="osi__item-heading">
                <button
                  type="button"
                  class="osi__trigger"
                  :id="`osi-trigger-${feature.id}`"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`osi-panel-${feature.id}`"
                  @click="toggleFeature(index)"
                >
                  <span class="osi__number">{{ feature.id }}.</span>
                  <span class="osi__item-title">{{ feature.title }}</span>
                  <span class="osi__arrow" aria-hidden="true">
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
                :id="`osi-panel-${feature.id}`"
                class="osi__expand"
                role="region"
                :aria-labelledby="`osi-trigger-${feature.id}`"
                :aria-hidden="activeIndex !== index"
                :inert="activeIndex !== index"
              >
                <div class="osi__expand-inner">
                  <div class="osi__detail">
                    <div class="osi__detail-content">
                      <p>{{ feature.description }}</p>
                    </div>
                    <div v-if="feature.image" class="osi__detail-media">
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
