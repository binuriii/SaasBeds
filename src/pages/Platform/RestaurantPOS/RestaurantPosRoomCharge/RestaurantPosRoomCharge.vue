<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

import {
  roomChargeContent,
  roomChargePanels,
  orderDemo,
  kitchenDemo,
  paymentDemo,
  folioDemo,
  pmsDemo
} from './RestaurantPosRoomChargeData.js'

import './RestaurantPosRoomCharge.css'

const root = ref(null)

let observer = null

onMounted(() => {
  if (!root.value) return

  const elements = root.value.querySelectorAll('[data-rcw-reveal]')

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'))
    return
  }

  root.value.classList.add('rcw--animated')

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
  <section class="rcw-section section" aria-labelledby="rcw-title">
    <div class="container">
      <div ref="root" class="rcw">

        <header class="rcw__heading" data-rcw-reveal>
          <h2 id="rcw-title">{{ roomChargeContent.title }}</h2>
          <p class="lead">{{ roomChargeContent.description }}</p>
        </header>

        <div class="rcw__frame">
          <article
            v-for="panel in roomChargePanels"
            :key="panel.id"
            class="rcw-panel"
            :class="`rcw-panel--${panel.id}`"
            data-rcw-reveal
          >

            <!-- COPY -->
            <div class="rcw-copy">
              <div class="rcw-copy__top">

                <span class="rcw-pill">{{ panel.label }}</span>
              </div>

              <h3>{{ panel.title }}</h3>

              <ol class="rcw-steps">
                <li
                  v-for="(step, index) in panel.steps"
                  :key="step.number"
                  class="rcw-step"
                  :style="{ '--index': index }"
                >
                  <span class="rcw-step__num">{{ step.number }}</span>
                  <span class="rcw-step__text">{{ step.text }}</span>
                </li>
              </ol>
            </div>

            <!-- SCENE -->
            <div class="rcw-scene">
              <img
                v-if="panel.image"
                :src="panel.image"
                alt=""
                class="rcw-scene__image"
                loading="lazy"
                decoding="async"
              />
              <div class="rcw-scene__shade" aria-hidden="true"></div>

              <!-- 01-02 ORDER -->
              <div v-if="panel.id === 'order'" class="rcw-win rcw-win--float">
                <div class="rcw-win__head">
                  <span class="rcw-win__brand">
                    <i class="rcw-dot"></i>{{ orderDemo.title }}
                  </span>
                  <span class="rcw-tag">{{ orderDemo.pill }}</span>
                </div>

                <div class="rcw-fields">
                  <div class="rcw-field">
                    <span>Guest</span>
                    <strong>{{ orderDemo.guest }}</strong>
                  </div>
                  <div class="rcw-field">
                    <span>Room</span>
                    <strong class="rcw-chip">{{ orderDemo.room }}</strong>
                  </div>
                </div>

                <div class="rcw-lines">
                  <div
                    v-for="item in orderDemo.items"
                    :key="item.name"
                    class="rcw-line"
                  >
                    <span class="rcw-line__qty">{{ item.qty }}×</span>
                    <span class="rcw-line__name">{{ item.name }}</span>
                    <span class="rcw-line__price">{{ item.price }}</span>
                  </div>
                </div>

                <div class="rcw-total">
                  <span>Total</span>
                  <strong>LKR {{ orderDemo.total }}</strong>
                </div>
              </div>

              <!-- 03-04 KITCHEN + PAYMENT -->
              <div v-else-if="panel.id === 'kitchen'" class="rcw-stack">
                <div class="rcw-win rcw-win--float">
                  <div class="rcw-win__head">
                    <span class="rcw-win__brand">
                      <i class="rcw-dot"></i>{{ kitchenDemo.title }}
                    </span>
                    <span class="rcw-tag">{{ kitchenDemo.pill }}</span>
                  </div>

                  <p class="rcw-meta">{{ kitchenDemo.meta }}</p>

                  <ul class="rcw-ticket">
                    <li v-for="line in kitchenDemo.items" :key="line">{{ line }}</li>
                  </ul>

                  <div class="rcw-stages" aria-hidden="true">
                    <span
                      v-for="(stage, index) in kitchenDemo.stages"
                      :key="stage"
                      class="rcw-stage"
                      :class="{
                        'is-done': index < kitchenDemo.activeStage,
                        'is-active': index === kitchenDemo.activeStage
                      }"
                    >{{ stage }}</span>
                  </div>
                </div>

                <div class="rcw-win rcw-win--float rcw-win--late">
                  <div class="rcw-win__head">
                    <span class="rcw-win__brand">
                      <i class="rcw-dot"></i>{{ paymentDemo.title }}
                    </span>
                    <strong class="rcw-amount">{{ paymentDemo.amount }}</strong>
                  </div>

                  <div class="rcw-options">
                    <span
                      v-for="(option, index) in paymentDemo.options"
                      :key="option"
                      class="rcw-option"
                      :class="{ 'is-selected': index === paymentDemo.selected }"
                    >
                      <svg
                        v-if="index === paymentDemo.selected"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m5 12 5 5 9-10" />
                      </svg>
                      {{ option }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- 05-06 FOLIO + PMS -->
              <div v-else class="rcw-stack">
                <div class="rcw-win rcw-win--float">
                  <div class="rcw-win__head">
                    <span class="rcw-win__brand">
                      <i class="rcw-dot"></i>{{ folioDemo.title }}
                    </span>
                    <span class="rcw-tag">{{ folioDemo.pill }}</span>
                  </div>

                  <div class="rcw-lines">
                    <div
                      v-for="line in folioDemo.lines"
                      :key="line.name"
                      class="rcw-line rcw-line--folio"
                    >
                      <span class="rcw-line__name">{{ line.name }}</span>
                      <span class="rcw-line__price">{{ line.amount }}</span>
                      <span class="rcw-status">{{ line.status }}</span>
                    </div>
                  </div>
                </div>

                <div class="rcw-win rcw-win--float rcw-win--late">
                  <div class="rcw-win__head">
                    <span class="rcw-win__brand">
                      <i class="rcw-dot"></i>{{ pmsDemo.path }}
                    </span>
                  </div>

                  <div class="rcw-table" role="presentation">
                    <div class="rcw-table__row rcw-table__row--head">
                      <span v-for="col in pmsDemo.columns" :key="col">{{ col }}</span>
                    </div>

                    <div
                      v-for="row in pmsDemo.rows"
                      :key="row[0]"
                      class="rcw-table__row"
                    >
                      <span>{{ row[0] }}</span>
                      <span>{{ row[1] }}</span>
                      <span>{{ row[2] }}</span>
                      <span class="rcw-status">{{ row[3] }}</span>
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