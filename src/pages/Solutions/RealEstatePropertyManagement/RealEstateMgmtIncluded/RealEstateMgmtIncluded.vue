<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { includedHeading, panels } from "./RealEstateMgmtIncludedData.js";
import "./RealEstateMgmtIncluded.css";

const root = ref(null);
let observer;

onMounted(() => {
  if (!root.value) return;
  const elements = root.value.querySelectorAll("[data-rerw-reveal]");
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  root.value.classList.add("rerw--animated");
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
  <section
    class="rerw-section section"
    aria-labelledby="real-estate-included-title"
  >
    <div class="container">
      <div ref="root" class="rerw">
        <header class="rerw__heading" data-rerw-reveal>
          <h2 id="real-estate-included-title">{{ includedHeading.title }}</h2>
          <p class="lead">{{ includedHeading.description }}</p>
        </header>

        <div class="rerw__frame">
          <article
            v-for="panel in panels"
            :key="panel.id"
            class="rerw-panel"
            data-rerw-reveal
          >
            <div class="rerw-copy">
              <div class="rerw-copy__top">
                <span class="rerw-pill">{{ panel.label }}</span>
              </div>
              <h3>{{ panel.title }}</h3>
              <ol class="rerw-steps">
                <li
                  v-for="(step, index) in panel.steps"
                  :key="step.number"
                  class="rerw-step"
                  :style="{ '--index': index }"
                >
                  <span class="rerw-step__num">{{ step.number }}</span>
                  <span class="rerw-step__text">{{ step.text }}</span>
                </li>
              </ol>
            </div>

            <div class="rerw-scene">
              <img
                v-if="panel.image"
                :src="panel.image"
                alt=""
                class="rerw-scene__image"
                loading="lazy"
                decoding="async"
              />
              <div class="rerw-scene__shade" aria-hidden="true"></div>
              <div class="rerw-stack">
                <div
                  v-for="(win, index) in panel.windows"
                  :key="win.title"
                  class="rerw-win rerw-win--float"
                  :class="{ 'rerw-win--late': index > 0 }"
                >
                  <div class="rerw-win__head">
                    <span class="rerw-win__brand"
                      ><i class="rerw-dot"></i>{{ win.title }}</span
                    >
                    <span class="rerw-tag">{{ win.tag }}</span>
                  </div>

                  <div v-if="win.fields" class="rerw-fields">
                    <div
                      v-for="field in win.fields"
                      :key="field.label"
                      class="rerw-field"
                    >
                      <span>{{ field.label }}</span>
                      <strong>{{ field.value }}</strong>
                    </div>
                  </div>

                  <div class="rerw-lines">
                    <div
                      v-for="line in win.lines"
                      :key="line.label"
                      class="rerw-line"
                    >
                      <span class="rerw-line__name">{{ line.label }}</span>
                      <span
                        :class="{
                          'rerw-status': line.tone === 'green',
                          'rerw-chip': line.tone === 'lime',
                        }"
                      >
                        {{ line.value }}
                      </span>
                    </div>
                  </div>

                  <div v-if="win.stages" class="rerw-stages">
                    <span
                      v-for="(stage, i) in win.stages"
                      :key="stage"
                      class="rerw-stage"
                      :class="{
                        'is-done': i < win.active,
                        'is-active': i === win.active,
                      }"
                    >
                      {{ stage }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>

        <p class="rerw-demo-note">
          Illustrative preview · Example real estate unit data only
        </p>
      </div>
    </div>
  </section>
</template>
