<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import CurvedSection from "../../../../components/InnerPages/CurvedSection.vue";
import { hwdIntro, hwdFeatures } from "./HotelWebsiteDesignIntroData.js";
import "./HotelWebsiteDesignIntro.css";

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
      class="hwdi"
      :class="{
        'hwdi--js': ready,
        'hwdi--visible': visible,
      }"
    >
      <div class="hwdi__grid">
        <div class="hwdi__left hwdi__reveal">
          <div class="hwdi__heading">
            <h2>{{ hwdIntro.title }}</h2>
          </div>

          <div class="hwdi__main-media" v-if="hwdIntro.image">
            <img
              :src="hwdIntro.image"
              :alt="hwdIntro.alt"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div class="hwdi__right hwdi__reveal">
          <div class="hwdi__accordion">
            <article
              v-for="(feature, index) in hwdFeatures"
              :key="feature.id"
              class="hwdi__item"
              :class="{ 'hwdi__item--active': activeIndex === index }"
              :style="{ '--hwdi-index': index }"
            >
              <h3 class="hwdi__item-heading">
                <button
                  type="button"
                  class="hwdi__trigger"
                  :id="`hwdi-trigger-${feature.id}`"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`hwdi-panel-${feature.id}`"
                  @click="toggleFeature(index)"
                >
                  <span class="hwdi__number">{{ feature.id }}.</span>
                  <span class="hwdi__item-title">{{ feature.title }}</span>
                  <span class="hwdi__arrow" aria-hidden="true">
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
                :id="`hwdi-panel-${feature.id}`"
                class="hwdi__expand"
                role="region"
                :aria-labelledby="`hwdi-trigger-${feature.id}`"
                :aria-hidden="activeIndex !== index"
                :inert="activeIndex !== index"
              >
                <div class="hwdi__expand-inner">
                  <div class="hwdi__detail">
                    <div class="hwdi__detail-content">
                      <p>{{ feature.description }}</p>
                    </div>
                    <div v-if="feature.image" class="hwdi__detail-media">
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

          <p v-if="hwdIntro.description" class="hwdi__note">
            {{ hwdIntro.description }}
          </p>
        </div>
      </div>
    </div>
  </CurvedSection>
</template>