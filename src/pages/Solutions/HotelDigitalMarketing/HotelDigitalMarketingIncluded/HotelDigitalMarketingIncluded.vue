<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import {
  includedHeading,
  panels,
} from "./HotelDigitalMarketingIncludedData.js";
import "./HotelDigitalMarketingIncluded.css";

const root = ref(null);
let observer;

onMounted(() => {
  if (!root.value) return;
  const elements = root.value.querySelectorAll("[data-hdmrw-reveal]");
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  root.value.classList.add("hdmrw--animated");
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
    class="hdmrw-section section"
    aria-labelledby="hotel-digital-marketing-included-title"
  >
    <div class="container">
      <div ref="root" class="hdmrw">
        <header class="hdmrw__heading" data-hdmrw-reveal>
          <h2 id="hotel-digital-marketing-included-title">
            {{ includedHeading.title }}
          </h2>
          <p class="lead">{{ includedHeading.description }}</p>
        </header>

        <div class="hdmrw__frame">
          <article
            v-for="panel in panels"
            :key="panel.id"
            class="hdmrw-panel"
            data-hdmrw-reveal
          >
            <div class="hdmrw-copy">
              <div class="hdmrw-copy__top">
                <span class="hdmrw-pill">{{ panel.label }}</span>
              </div>
              <h3>{{ panel.title }}</h3>
              <ol class="hdmrw-steps">
                <li
                  v-for="(step, index) in panel.steps"
                  :key="step.number"
                  class="hdmrw-step"
                  :style="{ '--index': index }"
                >
                  <span class="hdmrw-step__num">{{ step.number }}</span>
                  <span class="hdmrw-step__text">{{ step.text }}</span>
                </li>
              </ol>
            </div>

            <div class="hdmrw-scene">
              <img
                v-if="panel.image"
                :src="panel.image"
                alt=""
                class="hdmrw-scene__image"
                loading="lazy"
                decoding="async"
              />
              <div class="hdmrw-scene__shade" aria-hidden="true"></div>
              <div class="hdmrw-stack">
                <div
                  v-for="(win, index) in panel.windows"
                  :key="win.title"
                  class="hdmrw-win hdmrw-win--float"
                  :class="{ 'hdmrw-win--late': index > 0 }"
                >
                  <div class="hdmrw-win__head">
                    <span class="hdmrw-win__brand"
                      ><i class="hdmrw-dot"></i>{{ win.title }}</span
                    >
                    <span class="hdmrw-tag">{{ win.tag }}</span>
                  </div>

                  <div v-if="win.fields" class="hdmrw-fields">
                    <div
                      v-for="field in win.fields"
                      :key="field.label"
                      class="hdmrw-field"
                    >
                      <span>{{ field.label }}</span>
                      <strong>{{ field.value }}</strong>
                    </div>
                  </div>

                  <div class="hdmrw-lines">
                    <div
                      v-for="line in win.lines"
                      :key="line.label"
                      class="hdmrw-line"
                    >
                      <span class="hdmrw-line__name">{{ line.label }}</span>
                      <span
                        :class="{
                          'hdmrw-status': line.tone === 'green',
                          'hdmrw-chip': line.tone === 'lime',
                        }"
                      >
                        {{ line.value }}
                      </span>
                    </div>
                  </div>

                  <div v-if="win.stages" class="hdmrw-stages">
                    <span
                      v-for="(stage, i) in win.stages"
                      :key="stage"
                      class="hdmrw-stage"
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

        <p class="hdmrw-demo-note">
          Illustrative preview · Example hotel digital marketing metrics only
        </p>
      </div>
    </div>
  </section>
</template>
