<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { includedHeading, panels } from './VacationRentalsIncludedData.js'
import './VacationRentalsIncluded.css'

const root = ref(null)
let observer

onMounted(() => {
  if (!root.value) return
  const elements = root.value.querySelectorAll('[data-vrrw-reveal]')
  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  ) {
    elements.forEach((el) => el.classList.add('is-visible'))
    return
  }
  root.value.classList.add('vrrw--animated')
  observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) =>
        entry.target.classList.toggle('is-visible', entry.isIntersecting)
      ),
    { threshold: 0.08 }
  )
  elements.forEach((el) => observer.observe(el))
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section
    class="vrrw-section section"
    aria-labelledby="vacation-rentals-included-title"
  >
    <div class="container">
      <div ref="root" class="vrrw">
        <header class="vrrw__heading" data-vrrw-reveal>
          <h2 id="vacation-rentals-included-title">{{ includedHeading.title }}</h2>
          <p class="lead">{{ includedHeading.description }}</p>
        </header>

        <div class="vrrw__frame">
          <article
            v-for="panel in panels"
            :key="panel.id"
            class="vrrw-panel"
            data-vrrw-reveal
          >
            <div class="vrrw-copy">
              <div class="vrrw-copy__top">
                <span class="vrrw-pill">{{ panel.label }}</span>
              </div>
              <h3>{{ panel.title }}</h3>
              <ol class="vrrw-steps">
                <li
                  v-for="(step, index) in panel.steps"
                  :key="step.number"
                  class="vrrw-step"
                  :style="{ '--index': index }"
                >
                  <span class="vrrw-step__num">{{ step.number }}</span>
                  <span class="vrrw-step__text">{{ step.text }}</span>
                </li>
              </ol>
            </div>

            <div class="vrrw-scene">
              <img
                v-if="panel.image"
                :src="panel.image"
                alt=""
                class="vrrw-scene__image"
                loading="lazy"
                decoding="async"
              />
              <div class="vrrw-scene__shade" aria-hidden="true"></div>
              <div class="vrrw-stack">
                <div
                  v-for="(win, index) in panel.windows"
                  :key="win.title"
                  class="vrrw-win vrrw-win--float"
                  :class="{ 'vrrw-win--late': index > 0 }"
                >
                  <div class="vrrw-win__head">
                    <span class="vrrw-win__brand"
                      ><i class="vrrw-dot"></i>{{ win.title }}</span
                    >
                    <span class="vrrw-tag">{{ win.tag }}</span>
                  </div>

                  <div v-if="win.fields" class="vrrw-fields">
                    <div
                      v-for="field in win.fields"
                      :key="field.label"
                      class="vrrw-field"
                    >
                      <span>{{ field.label }}</span>
                      <strong>{{ field.value }}</strong>
                    </div>
                  </div>

                  <div class="vrrw-lines">
                    <div
                      v-for="line in win.lines"
                      :key="line.label"
                      class="vrrw-line"
                    >
                      <span class="vrrw-line__name">{{ line.label }}</span>
                      <span
                        :class="{
                          'vrrw-status': line.tone === 'green',
                          'vrrw-chip': line.tone === 'lime'
                        }"
                      >
                        {{ line.value }}
                      </span>
                    </div>
                  </div>

                  <div v-if="win.stages" class="vrrw-stages">
                    <span
                      v-for="(stage, i) in win.stages"
                      :key="stage"
                      class="vrrw-stage"
                      :class="{
                        'is-done': i < win.active,
                        'is-active': i === win.active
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

        <p class="vrrw-demo-note">
          Illustrative preview · Example vacation rental data only
        </p>
      </div>
    </div>
  </section>
</template>