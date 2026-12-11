<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { includedHeading, panels } from "./ServicedApartmentsIncludedData.js";
import "./ServicedApartmentsIncluded.css";

const root = ref(null);
let observer;

onMounted(() => {
  if (!root.value) return;
  const elements = root.value.querySelectorAll("[data-sarw-reveal]");
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  root.value.classList.add("sarw--animated");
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
    class="sarw-section section"
    aria-labelledby="serviced-apartments-included-title"
  >
    <div class="container">
      <div ref="root" class="sarw">
        <header class="sarw__heading" data-sarw-reveal>
          <h2 id="serviced-apartments-included-title">
            {{ includedHeading.title }}
          </h2>
          <p class="lead">{{ includedHeading.description }}</p>
        </header>

        <div class="sarw__frame">
          <article
            v-for="panel in panels"
            :key="panel.id"
            class="sarw-panel"
            data-sarw-reveal
          >
            <div class="sarw-copy">
              <div class="sarw-copy__top">
                <span class="sarw-pill">{{ panel.label }}</span>
              </div>
              <h3>{{ panel.title }}</h3>
              <ol class="sarw-steps">
                <li
                  v-for="(step, index) in panel.steps"
                  :key="step.number"
                  class="sarw-step"
                  :style="{ '--index': index }"
                >
                  <span class="sarw-step__num">{{ step.number }}</span>
                  <span class="sarw-step__text">{{ step.text }}</span>
                </li>
              </ol>
            </div>

            <div class="sarw-scene">
              <img
                v-if="panel.image"
                :src="panel.image"
                alt=""
                class="sarw-scene__image"
                loading="lazy"
                decoding="async"
              />
              <div class="sarw-scene__shade" aria-hidden="true"></div>
              <div class="sarw-stack">
                <div
                  v-for="(win, index) in panel.windows"
                  :key="win.title"
                  class="sarw-win sarw-win--float"
                  :class="{ 'sarw-win--late': index > 0 }"
                >
                  <div class="sarw-win__head">
                    <span class="sarw-win__brand"
                      ><i class="sarw-dot"></i>{{ win.title }}</span
                    >
                    <span class="sarw-tag">{{ win.tag }}</span>
                  </div>

                  <div v-if="win.fields" class="sarw-fields">
                    <div
                      v-for="field in win.fields"
                      :key="field.label"
                      class="sarw-field"
                    >
                      <span>{{ field.label }}</span>
                      <strong>{{ field.value }}</strong>
                    </div>
                  </div>

                  <div class="sarw-lines">
                    <div
                      v-for="line in win.lines"
                      :key="line.label"
                      class="sarw-line"
                    >
                      <span class="sarw-line__name">{{ line.label }}</span>
                      <span
                        :class="{
                          'sarw-status': line.tone === 'green',
                          'sarw-chip': line.tone === 'lime',
                        }"
                      >
                        {{ line.value }}
                      </span>
                    </div>
                  </div>

                  <div v-if="win.stages" class="sarw-stages">
                    <span
                      v-for="(stage, i) in win.stages"
                      :key="stage"
                      class="sarw-stage"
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

        <p class="sarw-demo-note">
          Illustrative preview · Example serviced apartment data only
        </p>
      </div>
    </div>
  </section>
</template>
