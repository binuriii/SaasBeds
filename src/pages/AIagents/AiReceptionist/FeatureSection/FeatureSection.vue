<script setup>
import {
  ref,
  computed,
  onMounted,
  onBeforeUnmount
} from 'vue'

import {
  heading,
  receptionistMode,
  reservationDrafts,
  businessOps,
  controlledAccess,
  onEveryPage
} from './FeatureSection.js'

import './FeatureSection.css'


/* =========================================
   DATA
========================================= */

const root = ref(null)

const activeRooms = ref(
  receptionistMode.rooms.map(room => ({ ...room }))
)

const highlightedRoom = ref(null)

let observer = null
let roomTimer = null
let highlightTimer = null
let roomIndex = 0


/* =========================================
   HELPERS
========================================= */

const statusLabel = tone =>
  receptionistMode.statuses.find(
    status => status.tone === tone
  )?.label || ''

const statusCounts = computed(() =>
  receptionistMode.statuses.map(status => ({
    ...status,
    count: activeRooms.value.filter(
      room => room.status === status.tone
    ).length
  }))
)


/* =========================================
   LIVE INVENTORY ANIMATION
========================================= */

const animateRooms = () => {
  if (roomTimer !== null) return

  roomTimer = setInterval(() => {
    const availableRooms = activeRooms.value.filter(
      room => room.status !== 'lime'
    )

    if (!availableRooms.length) return

    const room =
      availableRooms[roomIndex % availableRooms.length]

    const sequence = ['pink', 'blue', 'green']

    const current = sequence.indexOf(room.status)

    room.status =
      sequence[(current + 1) % sequence.length]

    highlightedRoom.value = room.number

    clearTimeout(highlightTimer)

    highlightTimer = setTimeout(() => {
      highlightedRoom.value = null
    }, 650)

    roomIndex++
  }, 1800)
}

const stopRooms = () => {
  clearInterval(roomTimer)
  clearTimeout(highlightTimer)

  roomTimer = null
  highlightTimer = null
  highlightedRoom.value = null
}


/* =========================================
   SCROLL ANIMATION
========================================= */

onMounted(() => {
  if (!root.value) return

  const elements = root.value.querySelectorAll(
    '[data-arf-reveal]'
  )

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (
    reducedMotion ||
    !('IntersectionObserver' in window)
  ) {
    elements.forEach(element => {
      element.classList.add('is-visible')
    })

    return
  }

  root.value.classList.add('arf--animated')

  observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle(
          'is-visible',
          entry.isIntersecting
        )

        if (entry.target.classList.contains('arf-board')) {
          if (entry.isIntersecting) {
            animateRooms()
          } else {
            stopRooms()
          }
        }
      })
    },
    { threshold: 0 }
  )

  elements.forEach(element => {
    observer.observe(element)
  })
})

onBeforeUnmount(() => {
  observer?.disconnect()
  stopRooms()
})
</script>

<template>
  <section
    class="arf-section section"
    aria-labelledby="arf-title"
  >
    <div class="container">
      <div ref="root" class="arf">
        <!-- SECTION HEADING -->
        <header
          class="arf__heading"
          data-arf-reveal
        >
          <h2 id="arf-title">{{ heading.title }}</h2>
          <p class="lead">{{ heading.description }}</p>
        </header>

        <!-- BENTO GRID -->
        <div class="arf__grid">
          <!-- ===================================
               01 — RECEPTIONIST MODE (LIVE INVENTORY)
          ==================================== -->
          <article
            class="arf-card arf-board"
            data-arf-reveal
            style="--delay: 0ms"
          >
            <div class="arf-card__head">
              <div>
                <h3>{{ receptionistMode.title }}</h3>
                <p>{{ receptionistMode.description }}</p>
              </div>

              <span class="arf-pill arf-pill--soft">
                <i class="arf-live-dot"></i>
                Live inventory
              </span>
            </div>

            <!-- Segmented filters -->
            <div class="arf-board__filters">
              <span
                v-for="(filter, index) in receptionistMode.filters"
                :key="filter"
                class="arf-board__filter arf-stagger"
                :class="{ 'is-active': index === 0 }"
                :style="{ '--index': index }"
              >
                {{ filter }}
              </span>
            </div>

            <!-- Summary bar + counts -->
            <div class="arf-board__summary">
              <div class="arf-board__bar" aria-hidden="true">
                <template
                  v-for="item in statusCounts"
                  :key="item.tone"
                >
                  <span
                    v-if="item.count"
                    :class="`arf-tone--${item.tone}`"
                    :style="{ flexGrow: item.count }"
                  ></span>
                </template>
              </div>

              <div class="arf-board__legend">
                <span
                  v-for="item in statusCounts"
                  :key="item.tone"
                >
                  <i :class="`arf-dot--${item.tone}`"></i>
                  {{ item.label }}
                  <b>{{ item.count }}</b>
                </span>
              </div>
            </div>

            <!-- Room tiles -->
            <div class="arf-board__rooms">
              <div
                v-for="(room, index) in activeRooms"
                :key="room.number"
                class="arf-room arf-stagger"
                :class="[
                  `arf-room--${room.status}`,
                  { 'is-changing': highlightedRoom === room.number }
                ]"
                :style="{ '--index': index }"
              >
                <div class="arf-room__top">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 18v-8M21 18v-8M3 15h18" />
                    <path d="M5 15V7h14v8M5 11h14M12 7v4" />
                  </svg>

                  <i class="arf-room__dot"></i>
                </div>

                <div class="arf-room__info">
                  <strong>{{ room.number }}</strong>
                  <small>{{ statusLabel(room.status) }}</small>
                </div>
              </div>
            </div>
          </article>

          <!-- ===================================
               02 — RESERVATION DRAFTS
          ==================================== -->
          <article
            class="arf-card arf-drafts"
            data-arf-reveal
            style="--delay: 100ms"
          >
            <div class="arf-card__head">
              <div>
                <h3>{{ reservationDrafts.title }}</h3>
                <p>{{ reservationDrafts.description }}</p>
              </div>
            </div>

            <div class="arf-drafts__list">
              <div
                v-for="(item, index) in reservationDrafts.breakdown"
                :key="item.label"
                class="arf-draft-row arf-stagger"
                :style="{ '--index': index }"
              >
                <div class="arf-draft-row__top">
                  <span
                    class="arf-draft-row__avatar"
                    :class="`arf-tone--${item.tone}`"
                  >
                    {{ item.initials }}
                  </span>

                  <div class="arf-draft-row__name">
                    <strong>{{ item.label }}</strong>
                    <small>{{ item.detail }}</small>
                  </div>

                  <span class="arf-draft-row__value">
                    {{ item.value }}
                  </span>
                </div>

                <div
                  class="arf-progress"
                  role="progressbar"
                  :aria-label="`${item.label} verification`"
                  :aria-valuenow="item.percent"
                  aria-valuemin="0"
                  aria-valuemax="100"
                >
                  <span
                    :style="{
                      '--progress': `${item.percent}%`,
                      '--index': index
                    }"
                  ></span>
                </div>
              </div>
            </div>

            <div class="arf-drafts__footer">
              <span class="arf-pill">
                <i class="arf-status-dot"></i>
                Staff confirmed
              </span>

              <span class="arf-pill">Live price re-check</span>
            </div>
          </article>

          <!-- ===================================
               03 — BUSINESS & OPS MODE
          ==================================== -->
          <article
            class="arf-card arf-ops"
            data-arf-reveal
            style="--delay: 0ms"
          >
            <div class="arf-card__head">
              <div>
                <h3>{{ businessOps.title }}</h3>
                <p>{{ businessOps.description }}</p>
              </div>
            </div>

            <div class="arf-ops__list">
              <div
                v-for="(item, index) in businessOps.queries"
                :key="item.topic"
                class="arf-ops-item arf-stagger"
                :style="{ '--index': index }"
              >
                <span
                  class="arf-ops-item__number"
                  :class="`arf-tone--${item.tone}`"
                >
                  {{ String(index + 1).padStart(2, '0') }}
                </span>

                <div class="arf-ops-item__info">
                  <strong>{{ item.topic }}</strong>
                  <small>{{ item.question }}</small>
                </div>

                <span class="arf-ops-item__badge">{{ item.badge }}</span>
              </div>
            </div>
          </article>

          <!-- ===================================
               04 — CONTROLLED ACCESS
          ==================================== -->
          <article
            class="arf-card arf-access"
            data-arf-reveal
            style="--delay: 100ms"
          >
            <div class="arf-card__head">
              <div>
                <h3>{{ controlledAccess.title }}</h3>
                <p>{{ controlledAccess.description }}</p>
              </div>
            </div>

            <div class="arf-access__visual">
              <div
                class="arf-access__orbit"
                aria-hidden="true"
              ></div>

              <div class="arf-access__core">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>

                <strong>{{ controlledAccess.code }}</strong>
                <small>{{ controlledAccess.status }}</small>
              </div>

              <span class="arf-access__badge">
                {{ controlledAccess.badge }}
              </span>
            </div>

            <div class="arf-access__steps">
              <div
                v-for="(step, index) in controlledAccess.steps"
                :key="step"
                class="arf-access__step arf-stagger"
                :class="{
                  'is-complete': index === 0,
                  'is-current': index === 1
                }"
                :style="{ '--index': index }"
              >
                <span class="arf-step-dot"></span>
                {{ step }}
              </div>
            </div>
          </article>

          <!-- ===================================
               05 — ON EVERY PAGE
          ==================================== -->
          <article
            class="arf-card arf-pages"
            data-arf-reveal
            style="--delay: 200ms"
          >
            <div class="arf-card__head">
              <div>
                <h3>{{ onEveryPage.title }}</h3>
                <p>{{ onEveryPage.description }}</p>
              </div>
            </div>

            <div class="arf-pages__metrics">
              <div
                v-for="(metric, index) in onEveryPage.metrics"
                :key="metric.label"
                class="arf-metric arf-stagger"
                :style="{ '--index': index }"
              >
                <span>{{ metric.label }}</span>
                <strong>{{ metric.value }}</strong>
              </div>
            </div>

            <div
              class="arf-chart"
              role="img"
              aria-label="Illustrative console module availability chart"
            >
              <div class="arf-chart__lines">
                <span v-for="n in 4" :key="n"></span>
              </div>

              <div
                v-for="(screen, index) in onEveryPage.screens"
                :key="screen.label"
                class="arf-chart__column"
              >
                <div class="arf-chart__bars">
                  <span
                    class="arf-chart__bar arf-chart__bar--primary"
                    :style="{
                      '--height': `${screen.primary}%`,
                      '--index': index
                    }"
                  ></span>

                  <span
                    class="arf-chart__bar arf-chart__bar--secondary"
                    :style="{
                      '--height': `${screen.secondary}%`,
                      '--index': index
                    }"
                  ></span>
                </div>

                <small>{{ screen.label }}</small>
              </div>
            </div>

            <div class="arf-pages__legend">
              <span><i></i>Receptionist mode</span>
              <span><i></i>Business & Ops</span>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>