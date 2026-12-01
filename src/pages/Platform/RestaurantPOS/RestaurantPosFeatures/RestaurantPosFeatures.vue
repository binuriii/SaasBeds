<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

import {
  heading,
  orders,
  pms,
  stock,
  customers,
  business,
  online
} from './RestaurantPosFeatures.js'

import './RestaurantPosFeatures.css'

const root = ref(null)

let observer = null

const statusLabel = (tone) =>
  orders.statuses.find((status) => status.tone === tone)?.label || ''


/* =========================================
   AREA CHART (customers)
========================================= */

const CHART_W = 200
const CHART_H = 64
const CHART_PAD = 6

const history = customers.card.history
const historyMin = Math.min(...history)
const historyMax = Math.max(...history)

const sparkPoints = history.map((value, index) => [
  CHART_PAD + (index / (history.length - 1)) * (CHART_W - CHART_PAD * 2),
  8 + (1 - (value - historyMin) / (historyMax - historyMin)) * (CHART_H - 20)
])

const sparkLine =
  'M' +
  sparkPoints
    .map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(' L')

const sparkArea = `${sparkLine} L${CHART_W - CHART_PAD} ${CHART_H} L${CHART_PAD} ${CHART_H} Z`

const sparkLast = sparkPoints[sparkPoints.length - 1]


/* =========================================
   SCROLL ANIMATION
========================================= */

onMounted(() => {
  if (!root.value) return

  const elements = root.value.querySelectorAll('[data-rpf-reveal]')

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'))
    return
  }

  root.value.classList.add('rpf--animated')

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-visible', entry.isIntersecting)
      })
    },
    { threshold: 0.08 }
  )

  elements.forEach((el) => observer.observe(el))
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <section class="rpf-section section" aria-labelledby="rpf-title">
    <div class="container">
      <div ref="root" class="rpf">

        <!-- SECTION HEADING -->
        <header class="rpf__heading" data-rpf-reveal>
          <h2 id="rpf-title">{{ heading.title }}</h2>
          <p class="lead">{{ heading.description }}</p>
        </header>

        <!-- BENTO GRID -->
        <div class="rpf__grid">

          <!-- 01 ORDERS AND SERVICE (table map) -->
          <article class="rpf-card rpf-orders" data-rpf-reveal>
            <div class="rpf-card__head">
              <div>
                <h3>{{ orders.title }}</h3>
                <p>{{ orders.description }}</p>
              </div>
            </div>

            <div class="rpf-orders__floors">
              <span
                v-for="(floor, index) in orders.floors"
                :key="floor"
                class="rpf-orders__floor rpf-stagger"
                :class="{ 'is-active': index === 0 }"
                :style="{ '--index': index }"
              >{{ floor }}</span>
            </div>

            <div class="rpf-orders__tables">
              <div
                v-for="(table, index) in orders.tables"
                :key="table.number"
                class="rpf-table rpf-stagger"
                :class="`rpf-table--${table.status}`"
                :style="{ '--index': index }"
              >
                <i class="rpf-table__dot"></i>
                <strong>{{ table.number }}</strong>
                <small>{{ statusLabel(table.status) }}</small>
              </div>
            </div>

            <div class="rpf-orders__ticket">
              <div class="rpf-orders__ticket-info">
                <strong>{{ orders.ticket.title }}</strong>
                <small>{{ orders.ticket.meta }}</small>
              </div>

              <div class="rpf-stages" aria-hidden="true">
                <span
                  v-for="(stage, index) in orders.ticket.stages"
                  :key="stage"
                  class="rpf-stage"
                  :class="{
                    'is-done': index < orders.ticket.activeStage,
                    'is-active': index === orders.ticket.activeStage
                  }"
                >{{ stage }}</span>
              </div>
            </div>
          </article>

          <!-- 02 PMS CONNECTION (posting list) -->
          <article class="rpf-card rpf-pms" data-rpf-reveal>
            <div class="rpf-card__head">
              <div>
                <h3>{{ pms.title }}</h3>
                <p>{{ pms.description }}</p>
              </div>
            </div>

            <div class="rpf-pms__body">
              <div class="rpf-panel rpf-pms__guest rpf-stagger" :style="{ '--index': 0 }">
                <span class="rpf-avatar rpf-tone--green">{{ pms.guest.initials }}</span>
                <strong>{{ pms.guest.name }}</strong>
                <span class="rpf-pill">{{ pms.guest.room }}</span>
              </div>

              <div class="rpf-pms__posts">
                <div
                  v-for="(post, index) in pms.posts"
                  :key="post.name"
                  class="rpf-panel rpf-post rpf-stagger"
                  :style="{ '--index': index + 1 }"
                >
                  <div class="rpf-post__info">
                    <strong>{{ post.name }}</strong>
                    <small>LKR {{ post.amount }}</small>
                  </div>

                  <span v-if="post.retry" class="rpf-retry">Retry</span>

                  <span class="rpf-status" :class="`rpf-tone--${post.tone}`">
                    {{ post.status }}
                  </span>
                </div>
              </div>
            </div>
          </article>

          <!-- 03 STOCK AND PURCHASING (ring gauges) -->
          <article class="rpf-card rpf-stock" data-rpf-reveal>
            <div class="rpf-card__head">
              <div>
                <h3>{{ stock.title }}</h3>
                <p>{{ stock.description }}</p>
              </div>
            </div>

            <div class="rpf-stock__rings">
              <div
                v-for="(item, index) in stock.items"
                :key="item.name"
                class="rpf-panel rpf-ring rpf-stagger"
                :class="{ 'is-low': item.low }"
                :style="{ '--index': index }"
              >
                <div
                  class="rpf-ring__chart"
                  role="img"
                  :aria-label="`${item.name} stock level ${item.level}%`"
                >
                  <svg viewBox="0 0 40 40" aria-hidden="true">
                    <circle
                      class="rpf-ring__track"
                      cx="20"
                      cy="20"
                      r="16"
                      pathLength="100"
                    />
                    <circle
                      class="rpf-ring__value"
                      cx="20"
                      cy="20"
                      r="16"
                      pathLength="100"
                      :style="{ '--level': item.level }"
                    />
                  </svg>
                  <span class="rpf-ring__percent">{{ item.level }}%</span>
                </div>

                <strong>{{ item.name }}</strong>
                <small>{{ item.amount }}</small>

                <span v-if="item.low" class="rpf-status rpf-tone--pink">Low</span>
              </div>
            </div>

            <p class="rpf-stock__note">{{ stock.note }}</p>
          </article>

          <!-- 04 CUSTOMERS AND REWARDS (area chart) -->
          <article class="rpf-card rpf-customers" data-rpf-reveal>
            <div class="rpf-card__head">
              <div>
                <h3>{{ customers.title }}</h3>
                <p>{{ customers.description }}</p>
              </div>
            </div>

            <div class="rpf-customers__body">
              <div class="rpf-loyalty rpf-stagger" :style="{ '--index': 0 }">
                <div class="rpf-loyalty__top">
                  <div>
                    <strong>{{ customers.card.name }}</strong>
                    <small>{{ customers.card.tier }}</small>
                  </div>
                  <span class="rpf-loyalty__points">
                    {{ customers.card.points.toLocaleString('en-US') }}
                    <small>pts</small>
                  </span>
                </div>

                <svg
                  class="rpf-area"
                  :viewBox="`0 0 ${CHART_W} ${CHART_H}`"
                  role="img"
                  :aria-label="customers.card.chartLabel"
                >
                  <defs>
                    <linearGradient id="rpf-area-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#EFFD90" stop-opacity="0.45" />
                      <stop offset="100%" stop-color="#EFFD90" stop-opacity="0" />
                    </linearGradient>
                  </defs>

                  <path class="rpf-area__fill" :d="sparkArea" fill="url(#rpf-area-fill)" />
                  <path
                    class="rpf-area__line"
                    :d="sparkLine"
                    pathLength="1"
                    fill="none"
                    stroke="#EFFD90"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <circle
                    class="rpf-area__dot"
                    :cx="sparkLast[0]"
                    :cy="sparkLast[1]"
                    r="3.5"
                    fill="#EFFD90"
                  />
                </svg>

                <div class="rpf-loyalty__foot">
                  <small>{{ customers.card.chartLabel }}</small>
                  <small>
                    {{ customers.card.goal - customers.card.points }} pts {{ customers.card.goalLabel }}
                  </small>
                </div>
              </div>

              <div class="rpf-customers__perks">
                <div
                  v-for="(perk, index) in customers.perks"
                  :key="perk.label"
                  class="rpf-panel rpf-perk rpf-stagger"
                  :style="{ '--index': index + 1 }"
                >
                  <small>{{ perk.label }}</small>
                  <strong>{{ perk.value }}</strong>
                </div>
              </div>
            </div>
          </article>

          <!-- 05 BUSINESS MANAGEMENT (column chart) -->
          <article class="rpf-card rpf-business" data-rpf-reveal>
            <div class="rpf-card__head">
              <div>
                <h3>{{ business.title }}</h3>
                <p>{{ business.description }}</p>
              </div>
            </div>

            <div class="rpf-business__body">
              <div
                class="rpf-panel rpf-columns rpf-stagger"
                :style="{ '--index': 0 }"
                role="img"
                :aria-label="business.chartLabel"
              >
                <small class="rpf-columns__title">{{ business.chartLabel }}</small>

                <div class="rpf-columns__plot">
                  <div
                    v-for="(day, index) in business.week"
                    :key="day.label"
                    class="rpf-columns__col"
                  >
                    <div class="rpf-columns__track">
                      <span
                        class="rpf-columns__bar"
                        :class="{ 'is-highlight': day.highlight }"
                        :style="{ '--height': `${day.value}%`, '--index': index }"
                      ></span>
                    </div>
                    <small>{{ day.label }}</small>
                  </div>
                </div>
              </div>

              <div class="rpf-business__side">
                <div class="rpf-panel rpf-business__session rpf-stagger" :style="{ '--index': 1 }">
                  <div>
                    <strong>{{ business.session.register }}</strong>
                    <small>Cash in drawer {{ business.session.cash }}</small>
                  </div>
                  <span class="rpf-status rpf-tone--green">{{ business.session.status }}</span>
                </div>

                <div class="rpf-panel rpf-business__branches rpf-stagger" :style="{ '--index': 2 }">
                  <div
                    v-for="branch in business.branches"
                    :key="branch.name"
                    class="rpf-branch"
                  >
                    <strong>{{ branch.name }}</strong>
                    <small>{{ branch.sales }}</small>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <!-- 06 ONLINE BUSINESS (storefront) -->
          <article class="rpf-card rpf-online" data-rpf-reveal>
            <div class="rpf-card__head">
              <div>
                <h3>{{ online.title }}</h3>
                <p>{{ online.description }}</p>
              </div>
            </div>

            <div class="rpf-online__body">
              <div class="rpf-store rpf-stagger" :style="{ '--index': 0 }">
                <div class="rpf-store__bar" aria-hidden="true">
                  <span class="rpf-store__lights"><i></i><i></i><i></i></span>
                  <span class="rpf-store__url">{{ online.url }}</span>
                </div>

                <div class="rpf-store__menu">
                  <div
                    v-for="item in online.menu"
                    :key="item.name"
                    class="rpf-store__item"
                  >
                    <div>
                      <strong>{{ item.name }}</strong>
                      <small>{{ item.price }}</small>
                    </div>
                    <span class="rpf-store__add" aria-hidden="true">+</span>
                  </div>
                </div>

                <div class="rpf-store__cart">
                  <span>{{ online.cart.label }}</span>
                  <strong>{{ online.cart.total }}</strong>
                </div>
              </div>

              <div class="rpf-online__row">
                <div class="rpf-online__tile rpf-stagger" :style="{ '--index': 1 }">
                  <div>
                    <strong>{{ online.order.id }}</strong>
                    <small>{{ online.order.channel }}</small>
                  </div>
                  <span class="rpf-status rpf-tone--lime">{{ online.order.status }}</span>
                </div>

                <div class="rpf-online__tile rpf-stagger" :style="{ '--index': 2 }">
                  <div>
                    <strong>{{ online.marketplace.name }}</strong>
                    <small>Food marketplace</small>
                  </div>
                  <span class="rpf-status rpf-tone--green">{{ online.marketplace.status }}</span>
                </div>
              </div>
            </div>
          </article>

        </div>
      </div>
    </div>
  </section>
</template>