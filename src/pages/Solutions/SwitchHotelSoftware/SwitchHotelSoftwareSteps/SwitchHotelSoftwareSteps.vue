<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { switchHeading, panels } from "./SwitchHotelSoftwareStepsData.js";
import "./SwitchHotelSoftwareSteps.css";

const root = ref(null);
let observer;

onMounted(() => {
  if (!root.value) return;
  const elements = root.value.querySelectorAll("[data-swrw-reveal]");
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  root.value.classList.add("swrw--animated");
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
  <section class="swrw-section section" aria-labelledby="switch-steps-title">
    <div class="container">
      <div ref="root" class="swrw">
        <header class="swrw__heading" data-swrw-reveal>
          <h2 id="switch-steps-title">{{ switchHeading.title }}</h2>
          <p class="lead">{{ switchHeading.description }}</p>
        </header>

        <div class="swrw__frame">
          <article
            v-for="panel in panels"
            :key="panel.id"
            class="swrw-panel"
            data-swrw-reveal
          >
            <div class="swrw-copy">
              <div class="swrw-copy__top">
                <span class="swrw-pill">{{ panel.label }}</span>
              </div>
              <h3>{{ panel.title }}</h3>
              <ol class="swrw-steps">
                <li
                  v-for="(step, index) in panel.steps"
                  :key="step.number"
                  class="swrw-step"
                  :style="{ '--index': index }"
                >
                  <span class="swrw-step__num">{{ step.number }}</span>
                  <span class="swrw-step__text">{{ step.text }}</span>
                </li>
              </ol>
            </div>

            <div class="swrw-scene">
              <img
                v-if="panel.image"
                :src="panel.image"
                alt=""
                class="swrw-scene__image"
                loading="lazy"
                decoding="async"
              />
              <div class="swrw-scene__shade" aria-hidden="true"></div>
              <div class="swrw-stack">
                <div
                  v-for="(win, index) in panel.windows"
                  :key="win.title"
                  class="swrw-win swrw-win--float"
                  :class="{ 'swrw-win--late': index > 0 }"
                >
                  <div class="swrw-win__head">
                    <span class="swrw-win__brand"
                      ><i class="swrw-dot"></i>{{ win.title }}</span
                    >
                    <span class="swrw-tag">{{ win.tag }}</span>
                  </div>

                  <div v-if="win.fields" class="swrw-fields">
                    <div
                      v-for="field in win.fields"
                      :key="field.label"
                      class="swrw-field"
                    >
                      <span>{{ field.label }}</span>
                      <strong>{{ field.value }}</strong>
                    </div>
                  </div>

                  <div class="swrw-lines">
                    <div
                      v-for="line in win.lines"
                      :key="line.label"
                      class="swrw-line"
                    >
                      <span class="swrw-line__name">{{ line.label }}</span>
                      <span
                        :class="{
                          'swrw-status': line.tone === 'green',
                          'swrw-chip': line.tone === 'lime',
                        }"
                      >
                        {{ line.value }}
                      </span>
                    </div>
                  </div>

                  <div v-if="win.stages" class="swrw-stages">
                    <span
                      v-for="(stage, i) in win.stages"
                      :key="stage"
                      class="swrw-stage"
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

        <p class="swrw-demo-note">
          Illustrative preview · Example migration checklist only
        </p>
      </div>
    </div>
  </section>
</template>
