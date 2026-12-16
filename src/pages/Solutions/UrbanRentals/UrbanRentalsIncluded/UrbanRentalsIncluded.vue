<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { includedHeading, panels } from "./UrbanRentalsIncludedData.js";
import "./UrbanRentalsIncluded.css";

const root = ref(null);
let observer;

onMounted(() => {
  if (!root.value) return;
  const elements = root.value.querySelectorAll("[data-urrw-reveal]");
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  root.value.classList.add("urrw--animated");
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
    class="urrw-section section"
    aria-labelledby="urban-rentals-included-title"
  >
    <div class="container">
      <div ref="root" class="urrw">
        <header class="urrw__heading" data-urrw-reveal>
          <h2 id="urban-rentals-included-title">{{ includedHeading.title }}</h2>
          <p class="lead">{{ includedHeading.description }}</p>
        </header>

        <div class="urrw__frame">
          <article
            v-for="panel in panels"
            :key="panel.id"
            class="urrw-panel"
            data-urrw-reveal
          >
            <div class="urrw-copy">
              <div class="urrw-copy__top">
                <span class="urrw-pill">{{ panel.label }}</span>
              </div>
              <h3>{{ panel.title }}</h3>
              <ol class="urrw-steps">
                <li
                  v-for="(step, index) in panel.steps"
                  :key="step.number"
                  class="urrw-step"
                  :style="{ '--index': index }"
                >
                  <span class="urrw-step__num">{{ step.number }}</span>
                  <span class="urrw-step__text">{{ step.text }}</span>
                </li>
              </ol>
            </div>

            <div class="urrw-scene">
              <img
                v-if="panel.image"
                :src="panel.image"
                alt=""
                class="urrw-scene__image"
                loading="lazy"
                decoding="async"
              />
              <div class="urrw-scene__shade" aria-hidden="true"></div>
              <div class="urrw-stack">
                <div
                  v-for="(win, index) in panel.windows"
                  :key="win.title"
                  class="urrw-win urrw-win--float"
                  :class="{ 'urrw-win--late': index > 0 }"
                >
                  <div class="urrw-win__head">
                    <span class="urrw-win__brand"
                      ><i class="urrw-dot"></i>{{ win.title }}</span
                    >
                    <span class="urrw-tag">{{ win.tag }}</span>
                  </div>

                  <div v-if="win.fields" class="urrw-fields">
                    <div
                      v-for="field in win.fields"
                      :key="field.label"
                      class="urrw-field"
                    >
                      <span>{{ field.label }}</span>
                      <strong>{{ field.value }}</strong>
                    </div>
                  </div>

                  <div class="urrw-lines">
                    <div
                      v-for="line in win.lines"
                      :key="line.label"
                      class="urrw-line"
                    >
                      <span class="urrw-line__name">{{ line.label }}</span>
                      <span
                        :class="{
                          'urrw-status': line.tone === 'green',
                          'urrw-chip': line.tone === 'lime',
                        }"
                      >
                        {{ line.value }}
                      </span>
                    </div>
                  </div>

                  <div v-if="win.stages" class="urrw-stages">
                    <span
                      v-for="(stage, i) in win.stages"
                      :key="stage"
                      class="urrw-stage"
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

        <p class="urrw-demo-note">
          Illustrative preview · Example urban rental data only
        </p>
      </div>
    </div>
  </section>
</template>
