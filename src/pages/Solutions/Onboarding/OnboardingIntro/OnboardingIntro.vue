<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import CurvedSection from "../../../../components/InnerPages/CurvedSection.vue";
import { onboardingIntro, onboardingFeatures } from "./OnboardingIntroData.js";
import "./OnboardingIntro.css";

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
      class="obi"
      :class="{
        'obi--js': ready,
        'obi--visible': visible,
      }"
    >
      <div class="obi__grid">
        <div class="obi__left obi__reveal">
          <div class="obi__heading">
            <h2>{{ onboardingIntro.title }}</h2>
          </div>

          <div class="obi__main-media" v-if="onboardingIntro.image">
            <img
              :src="onboardingIntro.image"
              :alt="onboardingIntro.alt"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div class="obi__right obi__reveal">
          <div class="obi__accordion">
            <article
              v-for="(feature, index) in onboardingFeatures"
              :key="feature.id"
              class="obi__item"
              :class="{ 'obi__item--active': activeIndex === index }"
              :style="{ '--obi-index': index }"
            >
              <h3 class="obi__item-heading">
                <button
                  type="button"
                  class="obi__trigger"
                  :id="`obi-trigger-${feature.id}`"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`obi-panel-${feature.id}`"
                  @click="toggleFeature(index)"
                >
                  <span class="obi__number">{{ feature.id }}.</span>
                  <span class="obi__item-title">{{ feature.title }}</span>
                  <span class="obi__arrow" aria-hidden="true">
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
                :id="`obi-panel-${feature.id}`"
                class="obi__expand"
                role="region"
                :aria-labelledby="`obi-trigger-${feature.id}`"
                :aria-hidden="activeIndex !== index"
                :inert="activeIndex !== index"
              >
                <div class="obi__expand-inner">
                  <div class="obi__detail">
                    <div class="obi__detail-content">
                      <p>{{ feature.description }}</p>
                    </div>
                    <div v-if="feature.image" class="obi__detail-media">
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
