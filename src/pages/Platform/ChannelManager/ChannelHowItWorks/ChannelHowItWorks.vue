<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

import {
  howItWorksContent,
  howItWorksPanels,
  mappingDemo,
  rateDemo,
  registerDemo,
  calendarDemo
} from './ChannelHowItWorksData.js'

import './ChannelHowItWorks.css'

const root = ref(null)

let observer = null

onMounted(() => {
  if (!root.value) return

  const elements = root.value.querySelectorAll('[data-chw-reveal]')

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'))
    return
  }

  root.value.classList.add('chw--animated')

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-visible', entry.isIntersecting)
      })
    },
    { threshold: 0.12 }
  )

  elements.forEach((el) => observer.observe(el))
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <section class="chw-section section" aria-labelledby="chw-title">
    <div class="container">
      <div ref="root" class="chw">

        <header class="chw__heading" data-chw-reveal>
          <h2 id="chw-title">{{ howItWorksContent.title }}</h2>
          <p v-if="howItWorksContent.description" class="lead">
            {{ howItWorksContent.description }}
          </p>
        </header>

        <div class="chw__frame">
          <article
            v-for="panel in howItWorksPanels"
            :key="panel.id"
            class="chw-panel"
            :class="`chw-panel--${panel.id}`"
            data-chw-reveal
          >

            <!-- COPY -->
            <div class="chw-copy">
              <div class="chw-copy__top">
                <span class="chw-pill">{{ panel.label }}</span>
              </div>

              <h3>{{ panel.title }}</h3>

              <ol class="chw-steps">
                <li
                  v-for="(step, index) in panel.steps"
                  :key="step.number"
                  class="chw-step"
                  :style="{ '--index': index }"
                >
                  <span class="chw-step__num">{{ step.number }}</span>
                  <span class="chw-step__text">{{ step.text }}</span>
                </li>
              </ol>
            </div>

            <!-- SCENE -->
            <div class="chw-scene">
              <img
                v-if="panel.image"
                :src="panel.image"
                alt=""
                class="chw-scene__image"
                loading="lazy"
                decoding="async"
              />
              <div class="chw-scene__shade" aria-hidden="true"></div>

              <!-- 01 ROOM MAPPING -->
              <div v-if="panel.id === 'map'" class="chw-win chw-win--float">
                <div class="chw-win__head">
                  <span class="chw-win__brand">
                    <i class="chw-dot"></i>{{ mappingDemo.title }}
                  </span>
                  <span class="chw-tag">{{ mappingDemo.pill }}</span>
                </div>

                <div class="chw-table chw-table--3" role="presentation">
                  <div class="chw-table__row chw-table__row--head">
                    <span v-for="col in mappingDemo.columns" :key="col">{{ col }}</span>
                  </div>

                  <div
                    v-for="(row, index) in mappingDemo.rows"
                    :key="index"
                    class="chw-table__row"
                  >
                    <span>{{ row[0] }}</span>
                    <span>{{ row[1] }}</span>
                    <span class="chw-status">{{ row[2] }}</span>
                  </div>
                </div>
              </div>

              <!-- 02 CM RATE -->
              <div v-else-if="panel.id === 'rates'" class="chw-win chw-win--float">
                <div class="chw-win__head">
                  <span class="chw-win__brand">
                    <i class="chw-dot"></i>{{ rateDemo.title }}
                  </span>
                  <span class="chw-tag">{{ rateDemo.pill }}</span>
                </div>

                <div class="chw-fields">
                  <div class="chw-field">
                    <span>Room type</span>
                    <strong>{{ rateDemo.roomType }}</strong>
                  </div>
                  <div class="chw-field">
                    <span>Channel</span>
                    <strong class="chw-chip">{{ rateDemo.channel }}</strong>
                  </div>
                </div>

                <div class="chw-rates">
                  <div
                    v-for="item in rateDemo.days"
                    :key="item.day"
                    class="chw-rate"
                    :class="{ 'is-peak': item.peak }"
                  >
                    <span>{{ item.day }}</span>
                    <strong>{{ item.price }}</strong>
                  </div>
                </div>
              </div>

              <!-- 03 OTA REGISTER + FRONT DESK CALENDAR -->
              <div v-else class="chw-stack">
                <div class="chw-win chw-win--float">
                  <div class="chw-win__head">
                    <span class="chw-win__brand">
                      <i class="chw-dot"></i>{{ registerDemo.title }}
                    </span>
                    <span class="chw-tag">{{ registerDemo.pill }}</span>
                  </div>

                  <div class="chw-table" role="presentation">
                    <div class="chw-table__row chw-table__row--head">
                      <span v-for="col in registerDemo.columns" :key="col">{{ col }}</span>
                    </div>

                    <div
                      v-for="row in registerDemo.rows"
                      :key="row[0]"
                      class="chw-table__row"
                    >
                      <span>{{ row[0] }}</span>
                      <span>{{ row[1] }}</span>
                      <span>{{ row[2] }}</span>
                      <span class="chw-status">{{ row[3] }}</span>
                    </div>
                  </div>
                </div>

                <div class="chw-win chw-win--float chw-win--late">
                  <div class="chw-win__head">
                    <span class="chw-win__brand">
                      <i class="chw-dot"></i>{{ calendarDemo.title }}
                    </span>
                  </div>

                  <div class="chw-cal" role="presentation">
                    <div class="chw-cal__row chw-cal__row--head">
                      <span></span>
                      <span v-for="day in calendarDemo.days" :key="day">{{ day }}</span>
                    </div>

                    <div
                      v-for="row in calendarDemo.rows"
                      :key="row.room"
                      class="chw-cal__row"
                    >
                      <span class="chw-cal__room">{{ row.room }}</span>
                      <span
                        class="chw-cal__bar"
                        :class="`chw-cal__bar--${row.source}`"
                        :style="{ gridColumn: `${row.start + 1} / span ${row.nights}` }"
                      >{{ row.label }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </article>
        </div>

      </div>
    </div>
  </section>
</template>