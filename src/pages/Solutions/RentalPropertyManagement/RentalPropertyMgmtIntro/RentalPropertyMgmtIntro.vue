<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import CurvedSection from "../../../../components/InnerPages/CurvedSection.vue";
import { rpmIntro, rpmFeatures } from "./RentalPropertyMgmtIntroData.js";
import "./RentalPropertyMgmtIntro.css";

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
      class="rpmi"
      :class="{
        'rpmi--js': ready,
        'rpmi--visible': visible,
      }"
    >
      <div class="rpmi__grid">
        <div class="rpmi__left rpmi__reveal">
          <div class="rpmi__heading">
            <h2>{{ rpmIntro.title }}</h2>
          </div>

          <div class="rpmi__main-media" v-if="rpmIntro.image">
            <img
              :src="rpmIntro.image"
              :alt="rpmIntro.alt"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div class="rpmi__right rpmi__reveal">
          <div class="rpmi__accordion">
            <article
              v-for="(feature, index) in rpmFeatures"
              :key="feature.id"
              class="rpmi__item"
              :class="{ 'rpmi__item--active': activeIndex === index }"
              :style="{ '--rpmi-index': index }"
            >
              <h3 class="rpmi__item-heading">
                <button
                  type="button"
                  class="rpmi__trigger"
                  :id="`rpmi-trigger-${feature.id}`"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`rpmi-panel-${feature.id}`"
                  @click="toggleFeature(index)"
                >
                  <span class="rpmi__number">{{ feature.id }}.</span>
                  <span class="rpmi__item-title">{{ feature.title }}</span>
                  <span class="rpmi__arrow" aria-hidden="true">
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
                :id="`rpmi-panel-${feature.id}`"
                class="rpmi__expand"
                role="region"
                :aria-labelledby="`rpmi-trigger-${feature.id}`"
                :aria-hidden="activeIndex !== index"
                :inert="activeIndex !== index"
              >
                <div class="rpmi__expand-inner">
                  <div class="rpmi__detail">
                    <div class="rpmi__detail-content">
                      <p>{{ feature.description }}</p>
                    </div>
                    <div v-if="feature.image" class="rpmi__detail-media">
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

          <p v-if="rpmIntro.description" class="rpmi__note">
            {{ rpmIntro.description }}
          </p>
        </div>
      </div>
    </div>
  </CurvedSection>
</template>