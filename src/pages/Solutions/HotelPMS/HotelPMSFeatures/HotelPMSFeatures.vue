<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { pmsHeading, panels } from './HotelPMSFeaturesData.js'
import './HotelPMSFeatures.css'

const root = ref(null)
let observer

onMounted(() => {
  if (!root.value) return
  const elements = root.value.querySelectorAll('[data-pmsrw-reveal]')
  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  ) {
    elements.forEach((el) => el.classList.add('is-visible'))
    return
  }
  root.value.classList.add('pmsrw--animated')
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
  <section class="pmsrw-section section" aria-labelledby="hotel-pms-features-title">
    <div class="container">
      <div ref="root" class="pmsrw">
        <header class="pmsrw__heading" data-pmsrw-reveal>
          <h2 id="hotel-pms-features-title">{{ pmsHeading.title }}</h2>
          <p class="lead">{{ pmsHeading.description }}</p>
        </header>

        <div class="pmsrw__frame">
          <article
            v-for="panel in panels"
            :key="panel.id"
            class="pmsrw-panel"
            data-pmsrw-reveal
          >
            <div class="pmsrw-copy">
              <div class="pmsrw-copy__top">
                <span class="pmsrw-pill">{{ panel.label }}</span>
              </div>
              <h3>{{ panel.title }}</h3>
              <ol class="pmsrw-steps">
                <li
                  v-for="(step, index) in panel.steps"
                  :key="step.number"
                  class="pmsrw-step"
                  :style="{ '--index': index }"
                >
                  <span class="pmsrw-step__num">{{ step.number }}</span>
                  <span class="pmsrw-step__text">{{ step.text }}</span>
                </li>
              </ol>
            </div>

            <div class="pmsrw-scene">
              <img
                v-if="panel.image"
                :src="panel.image"
                alt=""
                class="pmsrw-scene__image"
                loading="lazy"
                decoding="async"
              />
              <div class="pmsrw-scene__shade" aria-hidden="true"></div>
              <div class="pmsrw-stack">
                <div
                  v-for="(win, index) in panel.windows"
                  :key="win.title"
                  class="pmsrw-win pmsrw-win--float"
                  :class="{ 'pmsrw-win--late': index > 0 }"
                >
                  <div class="pmsrw-win__head">
                    <span class="pmsrw-win__brand"
                      ><i class="pmsrw-dot"></i>{{ win.title }}</span
                    >
                    <span class="pmsrw-tag">{{ win.tag }}</span>
                  </div>

                  <div v-if="win.fields" class="pmsrw-fields">
                    <div
                      v-for="field in win.fields"
                      :key="field.label"
                      class="pmsrw-field"
                    >
                      <span>{{ field.label }}</span>
                      <strong>{{ field.value }}</strong>
                    </div>
                  </div>

                  <div class="pmsrw-lines">
                    <div
                      v-for="line in win.lines"
                      :key="line.label"
                      class="pmsrw-line"
                    >
                      <span class="pmsrw-line__name">{{ line.label }}</span>
                      <span
                        :class="{
                          'pmsrw-status': line.tone === 'green',
                          'pmsrw-chip': line.tone === 'lime'
                        }"
                      >
                        {{ line.value }}
                      </span>
                    </div>
                  </div>

                  <div v-if="win.stages" class="pmsrw-stages">
                    <span
                      v-for="(stage, i) in win.stages"
                      :key="stage"
                      class="pmsrw-stage"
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

        <p class="pmsrw-demo-note">
          Illustrative preview · Example hotel PMS data only
        </p>
      </div>
    </div>
  </section>
</template>