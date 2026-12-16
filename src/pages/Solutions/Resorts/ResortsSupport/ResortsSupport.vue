<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import {
  supportHeading,
  supportSummary,
  supportPillars,
} from "./ResortsSupportData.js";
import "./ResortsSupport.css";

const root = ref(null);
let observer;

onMounted(() => {
  if (!root.value) return;
  const elements = root.value.querySelectorAll("[data-hsp-reveal]");
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  root.value.classList.add("hsp--animated");
  observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) =>
        entry.target.classList.toggle("is-visible", entry.isIntersecting),
      ),
    { threshold: 0.08 },
  );
  elements.forEach((el) => observer.observe(el));
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <section class="hsp-section section" aria-labelledby="resorts-support-title">
    <div class="container">
      <div ref="root" class="hsp">
        <div class="hsp__grid">
          <div class="hsp__left" data-hsp-reveal>
            <div class="hsp__heading">
              <span class="hsp__pill">{{ supportHeading.eyebrow }}</span>
              <h2 id="resorts-support-title">{{ supportHeading.title }}</h2>
              <p class="lead">{{ supportHeading.description }}</p>
            </div>

            <div class="hsp__summary">
              <div class="hsp__summary-top">
                <span class="hsp__live"
                  ><i></i>{{ supportSummary.statusLabel }}</span
                >
                <span class="hsp__timeline-label">{{
                  supportSummary.timelineLabel
                }}</span>
              </div>

              <div class="hsp__summary-main">
                <strong>{{ supportSummary.timelineValue }}</strong>
                <p>{{ supportSummary.timelineNote }}</p>
              </div>

              <div class="hsp__summary-tags">
                <span v-for="tag in supportSummary.tags" :key="tag">{{
                  tag
                }}</span>
              </div>
            </div>
          </div>

          <div class="hsp__frame" data-hsp-reveal>
            <article
              v-for="(pillar, index) in supportPillars"
              :key="pillar.id"
              class="hsp-card"
              :style="{ '--i': index }"
            >
              <div
                class="hsp-card__icon"
                :class="`hsp-tone--${pillar.tone}`"
                aria-hidden="true"
              >
                <svg
                  v-if="pillar.icon === 'setup'"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M12 3v3M12 18v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M3 12h3M18 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"
                  />
                  <circle cx="12" cy="12" r="3.5" />
                </svg>
                <svg
                  v-else-if="pillar.icon === 'team'"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <circle cx="9" cy="8" r="3.5" />
                  <path
                    d="M3 19a6 6 0 0 1 12 0M16 7a3 3 0 0 1 0 6m5 6a5 5 0 0 0-4-4.9"
                  />
                </svg>
                <svg
                  v-else
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
                  <rect x="2" y="13" width="4" height="6" rx="2" />
                  <rect x="18" y="13" width="4" height="6" rx="2" />
                  <path d="M20 19a3 3 0 0 1-3 3h-3" />
                </svg>
              </div>

              <div class="hsp-card__body">
                <div class="hsp-card__meta">
                  <span class="hsp-card__step">{{ pillar.step }}</span>
                  <span class="hsp-card__tag">{{ pillar.tag }}</span>
                </div>
                <h3>{{ pillar.title }}</h3>
                <p>{{ pillar.description }}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
