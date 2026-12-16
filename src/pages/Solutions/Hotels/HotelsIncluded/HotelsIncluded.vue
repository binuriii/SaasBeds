<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { includedHeading, panels } from "./HotelsIncludedData.js";
import "./HotelsIncluded.css";

const root = ref(null);
let observer;

onMounted(() => {
  if (!root.value) return;
  const elements = root.value.querySelectorAll("[data-hrw-reveal]");
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  root.value.classList.add("hrw--animated");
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
  <section class="hrw-section section" aria-labelledby="hotels-included-title">
    <div class="container">
      <div ref="root" class="hrw">
        <header class="hrw__heading" data-hrw-reveal>
          <h2 id="hotels-included-title">{{ includedHeading.title }}</h2>
          <p class="lead">{{ includedHeading.description }}</p>
        </header>

        <div class="hrw__frame">
          <article
            v-for="panel in panels"
            :key="panel.id"
            class="hrw-panel"
            data-hrw-reveal
          >
            <div class="hrw-copy">
              <div class="hrw-copy__top">
                <span class="hrw-pill">{{ panel.label }}</span>
              </div>
              <h3>{{ panel.title }}</h3>
              <ol class="hrw-steps">
                <li
                  v-for="(step, index) in panel.steps"
                  :key="step.number"
                  class="hrw-step"
                  :style="{ '--index': index }"
                >
                  <span class="hrw-step__num">{{ step.number }}</span>
                  <span class="hrw-step__text">{{ step.text }}</span>
                </li>
              </ol>
            </div>

            <div class="hrw-scene">
              <img
                :src="panel.image"
                alt=""
                class="hrw-scene__image"
                loading="lazy"
                decoding="async"
              />
              <div class="hrw-scene__shade" aria-hidden="true"></div>
              <div class="hrw-stack">
                <div
                  v-for="(win, index) in panel.windows"
                  :key="win.title"
                  class="hrw-win hrw-win--float"
                  :class="{ 'hrw-win--late': index > 0 }"
                >
                  <div class="hrw-win__head">
                    <span class="hrw-win__brand"
                      ><i class="hrw-dot"></i>{{ win.title }}</span
                    >
                    <span class="hrw-tag">{{ win.tag }}</span>
                  </div>

                  <div v-if="win.fields" class="hrw-fields">
                    <div
                      v-for="field in win.fields"
                      :key="field.label"
                      class="hrw-field"
                    >
                      <span>{{ field.label }}</span>
                      <strong>{{ field.value }}</strong>
                    </div>
                  </div>

                  <div class="hrw-lines">
                    <div
                      v-for="line in win.lines"
                      :key="line.label"
                      class="hrw-line"
                    >
                      <span class="hrw-line__name">{{ line.label }}</span>
                      <span
                        :class="{
                          'hrw-status': line.tone === 'green',
                          'hrw-chip': line.tone === 'lime',
                        }"
                      >
                        {{ line.value }}
                      </span>
                    </div>
                  </div>

                  <div v-if="win.stages" class="hrw-stages">
                    <span
                      v-for="(stage, i) in win.stages"
                      :key="stage"
                      class="hrw-stage"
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

        <p class="hrw-demo-note">
          Illustrative preview · Example hotel data only
        </p>
      </div>
    </div>
  </section>
</template>
