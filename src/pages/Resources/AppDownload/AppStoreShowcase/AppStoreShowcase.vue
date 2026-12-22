<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import {
  showcaseHeading,
  stores,
  screens,
  todayLabel,
  frontDesk,
  roomSeed,
  roomLabels,
  roomSteps,
  reportData
} from './AppStoreShowcase.js'
import './AppStoreShowcase.css'

/* =========================================
   STATE
========================================= */

const root = ref(null)
const armed = ref(false)
const visible = ref(false)

const tab = ref('arrivals')
const guests = computed(() => frontDesk[tab.value])

const rooms = ref(roomSeed.map(room => ({ ...room })))
const stepIndex = ref(0)
const lastChanged = ref('')
const toast = ref('')

const counts = computed(() => {
  const total = { clean: 0, dirty: 0, inspected: 0 }
  rooms.value.forEach(room => { total[room.status]++ })
  return total
})

const currency = ref('LKR')
const money = computed(() => reportData[currency.value])

const avatarTones = ['#d3f4ff', '#f7e1f6', '#effd90', '#d1f9d6']
const initials = name => name.split(' ').map(part => part[0]).join('').slice(0, 2)

const sourceClass = source =>
  ({
    Website: 'web',
    OTA: 'ota',
    'Front desk': 'desk',
    'Tour operator': 'tour'
  })[source]

/* =========================================
   MOTION
========================================= */

let observer = null
const timers = []

function advanceRooms() {
  if (stepIndex.value >= roomSteps.length) {
    rooms.value = roomSeed.map(room => ({ ...room }))
    stepIndex.value = 0
    lastChanged.value = ''
    toast.value = ''
    return
  }

  const step = roomSteps[stepIndex.value]
  const room = rooms.value.find(item => item.number === step.room)

  if (room) room.status = step.to

  lastChanged.value = step.room
  toast.value = `Room ${step.room} marked ${roomLabels[step.to]}`
  stepIndex.value++
}

function start() {
  if (timers.length) return

  timers.push(
    setInterval(() => {
      tab.value = tab.value === 'arrivals' ? 'departures' : 'arrivals'
    }, 3800),
    setInterval(advanceRooms, 2300),
    setInterval(() => {
      currency.value = currency.value === 'LKR' ? 'USD' : 'LKR'
    }, 3400)
  )
}

function stop() {
  timers.splice(0).forEach(clearInterval)
}

watch(visible, isVisible => (isVisible ? start() : stop()))

onMounted(() => {
  if (!root.value) return

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    visible.value = true
    return
  }

  armed.value = true

  observer = new IntersectionObserver(
    ([entry]) => { visible.value = entry.isIntersecting },
    { threshold: 0.25 }
  )

  observer.observe(root.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  stop()
})
</script>

<template>
  <CurvedSection tone="white">

    <div
      id="download"
      ref="root"
      class="ad ad-store"
      :class="{ 'ad-store--armed': armed, 'ad-store--visible': visible }"
    >

      <div class="ad-store__grid">

        <!-- =========== LEFT: heading, badges, points =========== -->

        <div class="ad-store__intro">

          <h2>{{ showcaseHeading.title }}</h2>
          <p class="lead">{{ showcaseHeading.description }}</p>

          <div class="ad-store__badges">

            <component
              :is="store.href ? 'a' : 'span'"
              v-for="store in stores"
              :key="store.id"
              class="ad-badge"
              :class="{ 'is-pending': !store.href }"
              :href="store.href || undefined"
              :target="store.href ? '_blank' : undefined"
              :rel="store.href ? 'noopener' : undefined"
            >

              <!-- App Store -->
              <svg v-if="store.id === 'ios'" viewBox="0 0 24 24" aria-hidden="true">
                <defs>
                  <linearGradient id="ad-appstore-blue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#19c6fb" />
                    <stop offset="1" stop-color="#1d6ff2" />
                  </linearGradient>
                </defs>
                <rect x="1" y="1" width="22" height="22" rx="5.5" fill="url(#ad-appstore-blue)" />
                <path
                  d="M8 15.8 13.2 6.8M10.8 6.8 16 15.8M5 15.8h8.5M16.5 15.8H19M6.3 18.6l.7-1.2M17.7 18.6l-.7-1.2"
                  fill="none"
                  stroke="#fff"
                  stroke-width="1.7"
                  stroke-linecap="round"
                />
              </svg>

              <!-- Google Play -->
              <svg v-else viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#00c4ff" d="M3.6 2.3c-.4.2-.6.6-.6 1.1v17.2c0 .5.2.9.6 1.1L13.2 12z" />
                <path fill="#00e676" d="M3.6 2.3 13.2 12l3.3-3.3L5 2.2c-.5-.3-1-.2-1.4.1z" />
                <path fill="#ffca28" d="M16.5 8.7 13.2 12l3.3 3.3 3.9-2.2c.9-.5.9-1.7 0-2.2z" />
                <path fill="#ff3d47" d="M13.2 12 3.6 21.7c.4.3.9.4 1.4.1l11.5-6.5z" />
              </svg>

              <span class="ad-badge__text">
                <small>{{ store.small }}</small>
                <strong>{{ store.name }}</strong>
              </span>

            </component>

          </div>

          <ul class="ad-store__points">
            <li v-for="screen in screens" :key="screen.id">
              <span class="ad-store__dot" :style="{ background: screen.dot }"></span>
              <div>
                <strong>{{ screen.title }}</strong>
                <span>{{ screen.caption }}</span>
              </div>
            </li>
          </ul>

        </div>

        <!-- =========== RIGHT: three animated phones =========== -->

        <div class="ad-store__stage">

          <div
            v-for="(screen, index) in screens"
            :key="screen.id"
            class="ad-store__phone"
            :class="`ad-store__phone--${screen.id}`"
            :style="{ '--i': index }"
          >

            <div class="ad-phone">

              <img
                v-if="screen.image"
                :src="screen.image"
                :alt="screen.alt"
                class="ad-phone__image"
                loading="lazy"
                decoding="async"
              />

              <div v-else class="ad-ui" role="img" :aria-label="screen.alt">

                <div class="ad-ui__status" aria-hidden="true">
                  <span>9:41</span>
                  <i class="ad-ui__battery"></i>
                </div>

                <!-- ---------- Arrivals and departures ---------- -->

                <template v-if="screen.id === 'arrivals'">

                  <p class="ad-ui__eyebrow">{{ todayLabel }}</p>
                  <h4 class="ad-ui__title">Front desk</h4>

                  <div class="ad-ui__tabs">
                    <span :class="{ 'is-on': tab === 'arrivals' }">
                      Arrivals <b>{{ frontDesk.arrivals.length }}</b>
                    </span>
                    <span :class="{ 'is-on': tab === 'departures' }">
                      Departures <b>{{ frontDesk.departures.length }}</b>
                    </span>
                  </div>

                  <div :key="tab" class="ad-ui__list">
                    <div
                      v-for="(guest, n) in guests"
                      :key="guest.name"
                      class="ad-guest"
                    >
                      <span
                        class="ad-guest__avatar"
                        :style="{ background: avatarTones[n % avatarTones.length] }"
                      >{{ initials(guest.name) }}</span>

                      <span class="ad-guest__info">
                        <strong>{{ guest.name }}</strong>
                        <small>Room {{ guest.room }}</small>
                      </span>

                      <span class="ad-guest__side">
                        <strong>{{ guest.time }}</strong>
                        <em :class="`src-${sourceClass(guest.source)}`">{{ guest.source }}</em>
                      </span>
                    </div>
                  </div>

                  <span class="ad-ui__cta">+ New booking</span>

                </template>

                <!-- ---------- Room status ---------- -->

                <template v-else-if="screen.id === 'rooms'">

                  <p class="ad-ui__eyebrow">Housekeeping</p>
                  <h4 class="ad-ui__title">Room status</h4>

                  <div class="ad-ui__legend">
                    <span class="clean">Clean <b>{{ counts.clean }}</b></span>
                    <span class="dirty">Dirty <b>{{ counts.dirty }}</b></span>
                    <span class="inspected">Inspected <b>{{ counts.inspected }}</b></span>
                  </div>

                  <div class="ad-ui__rooms">
                    <span
                      v-for="room in rooms"
                      :key="room.number"
                      class="ad-room"
                      :class="[room.status, { 'is-changed': lastChanged === room.number }]"
                    >
                      <strong>{{ room.number }}</strong>
                      <small>{{ roomLabels[room.status] }}</small>
                    </span>
                  </div>

                  <Transition name="ad-toast" mode="out-in">
                    <span v-if="toast" :key="toast" class="ad-ui__toast">
                      <i></i>{{ toast }}
                    </span>
                  </Transition>

                </template>

                <!-- ---------- Reports ---------- -->

                <template v-else>

                  <p class="ad-ui__eyebrow">{{ reportData.period }}</p>
                  <h4 class="ad-ui__title">Reports</h4>

                  <div class="ad-ui__switch">
                    <span :class="{ 'is-on': currency === 'LKR' }">LKR</span>
                    <span :class="{ 'is-on': currency === 'USD' }">USD</span>
                  </div>

                  <div class="ad-ui__revenue">
                    <small>Revenue</small>
                    <strong :key="currency">{{ currency }} {{ money.revenue }}</strong>
                  </div>

                  <div class="ad-ui__metrics">
                    <div>
                      <small>Occupancy</small>
                      <strong>{{ reportData.occupancy }}</strong>
                    </div>
                    <div>
                      <small>ADR</small>
                      <strong :key="currency">{{ money.adr }}</strong>
                    </div>
                    <div>
                      <small>RevPAR</small>
                      <strong :key="currency">{{ money.revpar }}</strong>
                    </div>
                  </div>

                  <div class="ad-ui__chart">
                    <span
                      v-for="(day, n) in reportData.days"
                      :key="n"
                      :style="{ '--h': day.h + '%' }"
                    ><i></i><em>{{ day.d }}</em></span>
                  </div>

                </template>

                <!-- bottom bar -->

                <div class="ad-ui__nav" aria-hidden="true">
                  <span :class="{ 'is-on': screen.id === 'arrivals' }">Today</span>
                  <span :class="{ 'is-on': screen.id === 'rooms' }">Rooms</span>
                  <span>Bookings</span>
                  <span :class="{ 'is-on': screen.id === 'reports' }">Reports</span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  </CurvedSection>
</template>