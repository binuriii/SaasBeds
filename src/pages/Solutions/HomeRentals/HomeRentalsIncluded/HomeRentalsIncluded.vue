<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { includedHeading, panels } from "./HomeRentalsIncludedData.js";
import "./HomeRentalsIncluded.css";

const root = ref(null);
let observer;

onMounted(() => {
  if (!root.value) return;
  const elements = root.value.querySelectorAll("[data-hrrw-reveal]");
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  root.value.classList.add("hrrw--animated");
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
    class="hrrw-section section"
    aria-labelledby="home-rentals-included-title"
  >
    <div class="container">
      <div ref="root" class="hrrw">
        <header class="hrrw__heading" data-hrrw-reveal>
          <h2 id="home-rentals-included-title">{{ includedHeading.title }}</h2>
          <p class="lead">{{ includedHeading.description }}</p>
        </header>

        <div class="hrrw__frame">
          <article
            v-for="panel in panels"
            :key="panel.id"
            class="hrrw-panel"
            data-hrrw-reveal
          >
            <div class="hrrw-copy">
              <div class="hrrw-copy__top">
                <span class="hrrw-pill">{{ panel.label }}</span>
              </div>
              <h3>{{ panel.title }}</h3>
              <ol class="hrrw-steps">
                <li
                  v-for="(step, index) in panel.steps"
                  :key="step.number"
                  class="hrrw-step"
                  :style="{ '--index': index }"
                >
                  <span class="hrrw-step__num">{{ step.number }}</span>
                  <span class="hrrw-step__text">{{ step.text }}</span>
                </li>
              </ol>
            </div>

            <div class="hrrw-scene">
              <img
                v-if="panel.image"
                :src="panel.image"
                alt=""
                class="hrrw-scene__image"
                loading="lazy"
                decoding="async"
              />
              <div class="hrrw-scene__shade" aria-hidden="true"></div>
              <div class="hrrw-stack">
                <div
                  v-for="(win, index) in panel.windows"
                  :key="win.title"
                  class="hrrw-win hrrw-win--float"
                  :class="{ 'hrrw-win--late': index > 0 }"
                >
                  <div class="hrrw-win__head">
                    <span class="hrrw-win__brand"
                      ><i class="hrrw-dot"></i>{{ win.title }}</span
                    >
                    <span class="hrrw-tag">{{ win.tag }}</span>
                  </div>

                  <div v-if="win.fields" class="hrrw-fields">
                    <div
                      v-for="field in win.fields"
                      :key="field.label"
                      class="hrrw-field"
                    >
                      <span>{{ field.label }}</span>
                      <strong>{{ field.value }}</strong>
                    </div>
                  </div>

                  <div class="hrrw-lines">
                    <div
                      v-for="line in win.lines"
                      :key="line.label"
                      class="hrrw-line"
                    >
                      <span class="hrrw-line__name">{{ line.label }}</span>
                      <span
                        :class="{
                          'hrrw-status': line.tone === 'green',
                          'hrrw-chip': line.tone === 'lime',
                        }"
                      >
                        {{ line.value }}
                      </span>
                    </div>
                  </div>

                  <div v-if="win.stages" class="hrrw-stages">
                    <span
                      v-for="(stage, i) in win.stages"
                      :key="stage"
                      class="hrrw-stage"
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

        <p class="hrrw-demo-note">
          Illustrative preview · Example home rental data only
        </p>
      </div>
    </div>
  </section>
</template>
