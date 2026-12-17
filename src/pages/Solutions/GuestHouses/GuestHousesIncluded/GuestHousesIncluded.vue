<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { includedHeading, panels } from "./GuestHousesIncludedData.js";
import "./GuestHousesIncluded.css";

const root = ref(null);
let observer;

onMounted(() => {
  if (!root.value) return;
  const elements = root.value.querySelectorAll("[data-ghrw-reveal]");
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  root.value.classList.add("ghrw--animated");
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
  <section class="ghrw-section section" aria-labelledby="guesthouses-included-title">
    <div class="container">
      <div ref="root" class="ghrw">
        <header class="ghrw__heading" data-ghrw-reveal>
          <h2 id="guesthouses-included-title">{{ includedHeading.title }}</h2>
          <p class="lead">{{ includedHeading.description }}</p>
        </header>

        <div class="ghrw__frame">
          <article
            v-for="panel in panels"
            :key="panel.id"
            class="ghrw-panel"
            data-ghrw-reveal
          >
            <div class="ghrw-copy">
              <div class="ghrw-copy__top">
                <span class="ghrw-pill">{{ panel.label }}</span>
              </div>
              <h3>{{ panel.title }}</h3>
              <ol class="ghrw-steps">
                <li
                  v-for="(step, index) in panel.steps"
                  :key="step.number"
                  class="ghrw-step"
                  :style="{ '--index': index }"
                >
                  <span class="ghrw-step__num">{{ step.number }}</span>
                  <span class="ghrw-step__text">{{ step.text }}</span>
                </li>
              </ol>
            </div>

            <div class="ghrw-scene">
              <img
                v-if="panel.image"
                :src="panel.image"
                alt=""
                class="ghrw-scene__image"
                loading="lazy"
                decoding="async"
              />
              <div class="ghrw-scene__shade" aria-hidden="true"></div>
              <div class="ghrw-stack">
                <div
                  v-for="(win, index) in panel.windows"
                  :key="win.title"
                  class="ghrw-win ghrw-win--float"
                  :class="{ 'ghrw-win--late': index > 0 }"
                >
                  <div class="ghrw-win__head">
                    <span class="ghrw-win__brand"
                      ><i class="ghrw-dot"></i>{{ win.title }}</span
                    >
                    <span class="ghrw-tag">{{ win.tag }}</span>
                  </div>

                  <div v-if="win.fields" class="ghrw-fields">
                    <div
                      v-for="field in win.fields"
                      :key="field.label"
                      class="ghrw-field"
                    >
                      <span>{{ field.label }}</span>
                      <strong>{{ field.value }}</strong>
                    </div>
                  </div>

                  <div class="ghrw-lines">
                    <div
                      v-for="line in win.lines"
                      :key="line.label"
                      class="ghrw-line"
                    >
                      <span class="ghrw-line__name">{{ line.label }}</span>
                      <span
                        :class="{
                          'ghrw-status': line.tone === 'green',
                          'ghrw-chip': line.tone === 'lime',
                        }"
                      >
                        {{ line.value }}
                      </span>
                    </div>
                  </div>

                  <div v-if="win.stages" class="ghrw-stages">
                    <span
                      v-for="(stage, i) in win.stages"
                      :key="stage"
                      class="ghrw-stage"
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

        <p class="ghrw-demo-note">
          Illustrative preview · Example guest house data only
        </p>
      </div>
    </div>
  </section>
</template>