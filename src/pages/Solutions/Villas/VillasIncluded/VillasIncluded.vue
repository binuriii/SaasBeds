<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { includedHeading, panels } from "./VillasIncludedData.js";
import "./VillasIncluded.css";

const root = ref(null);
let observer;

onMounted(() => {
  if (!root.value) return;
  const elements = root.value.querySelectorAll("[data-vrw-reveal]");
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  root.value.classList.add("vrw--animated");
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
  <section class="vrw-section section" aria-labelledby="villas-included-title">
    <div class="container">
      <div ref="root" class="vrw">
        <header class="vrw__heading" data-vrw-reveal>
          <h2 id="villas-included-title">{{ includedHeading.title }}</h2>
          <p class="lead">{{ includedHeading.description }}</p>
        </header>

        <div class="vrw__frame">
          <article
            v-for="panel in panels"
            :key="panel.id"
            class="vrw-panel"
            data-vrw-reveal
          >
            <div class="vrw-copy">
              <div class="vrw-copy__top">
                <span class="vrw-pill">{{ panel.label }}</span>
              </div>
              <h3>{{ panel.title }}</h3>
              <ol class="vrw-steps">
                <li
                  v-for="(step, index) in panel.steps"
                  :key="step.number"
                  class="vrw-step"
                  :style="{ '--index': index }"
                >
                  <span class="vrw-step__num">{{ step.number }}</span>
                  <span class="vrw-step__text">{{ step.text }}</span>
                </li>
              </ol>
            </div>

            <div class="vrw-scene">
              <img
                v-if="panel.image"
                :src="panel.image"
                alt=""
                class="vrw-scene__image"
                loading="lazy"
                decoding="async"
              />
              <div class="vrw-scene__shade" aria-hidden="true"></div>
              <div class="vrw-stack">
                <div
                  v-for="(win, index) in panel.windows"
                  :key="win.title"
                  class="vrw-win vrw-win--float"
                  :class="{ 'vrw-win--late': index > 0 }"
                >
                  <div class="vrw-win__head">
                    <span class="vrw-win__brand"
                      ><i class="vrw-dot"></i>{{ win.title }}</span
                    >
                    <span class="vrw-tag">{{ win.tag }}</span>
                  </div>

                  <div v-if="win.fields" class="vrw-fields">
                    <div
                      v-for="field in win.fields"
                      :key="field.label"
                      class="vrw-field"
                    >
                      <span>{{ field.label }}</span>
                      <strong>{{ field.value }}</strong>
                    </div>
                  </div>

                  <div class="vrw-lines">
                    <div
                      v-for="line in win.lines"
                      :key="line.label"
                      class="vrw-line"
                    >
                      <span class="vrw-line__name">{{ line.label }}</span>
                      <span
                        :class="{
                          'vrw-status': line.tone === 'green',
                          'vrw-chip': line.tone === 'lime',
                        }"
                      >
                        {{ line.value }}
                      </span>
                    </div>
                  </div>

                  <div v-if="win.stages" class="vrw-stages">
                    <span
                      v-for="(stage, i) in win.stages"
                      :key="stage"
                      class="vrw-stage"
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

        <p class="vrw-demo-note">
          Illustrative preview · Example villa data only
        </p>
      </div>
    </div>
  </section>
</template>