<script setup>
import {
  ref,
  computed,
  onMounted,
  onBeforeUnmount
} from 'vue'

import {
  RouterLink,
  useRouter
} from 'vue-router'

import {
  directory,
  otaCard,
  channels,
  connectivity,
  payments,
  phone,
  food,
  prepareLogo
} from './IntegrationDirectoryData.js'

import './IntegrationDirectory.css'

const router = useRouter()
const root = ref(null)

const activeChannel = ref(channels[0].slug)
const logos = ref({})

const selectedChannel = computed(() =>
  channels.find(
    channel => channel.slug === activeChannel.value
  ) || channels[0]
)

const hasDetailPage = computed(() => {
  const record = router
    .resolve(selectedChannel.value.href)
    .matched.at(-1)

  return Boolean(
    record &&
    !record.redirect &&
    !record.path.includes(':pathMatch') &&
    !record.path.includes('(.*)')
  )
})

function selectChannel(channel) {
  activeChannel.value = channel.slug
}

/* =========================================
   SCROLL ANIMATION AND LOGOS
========================================= */

let observer

onMounted(() => {
  channels.forEach(async channel => {
    logos.value[channel.slug] = await prepareLogo(
      channel.logo,
      channel.slug
    )
  })

  if (
    !root.value ||
    !('IntersectionObserver' in window) ||
    window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
  ) {
    return
  }

  root.value.classList.add('pms-bento--animated')

  observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle(
          'is-in-view',
          entry.isIntersecting
        )

        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
        }
      })
    },
    {
      threshold: 0.12
    }
  )

  root.value
    .querySelectorAll('[data-reveal]')
    .forEach(el => observer.observe(el))
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <section
    ref="root"
    class="pms-bento section integration-directory"
    aria-labelledby="integration-directory-title"
  >

    <div class="container">

      <!-- SECTION HEADING -->

      <header
        class="pms-bento__head"
        data-reveal
      >
        <h2 id="integration-directory-title">
          {{ directory.title }}
        </h2>

        <p class="lead">
          {{ directory.description }}
        </p>
      </header>

      <div class="pms-bento__grid">

        <!-- =====================================
             CARD 01 — OTA PHOTO CARD
        ====================================== -->

        <article
          class="pms-bento__card pms-bento__hero igd-ota"
          :class="{ 'igd-no-image': !otaCard.image }"
          data-reveal
          style="--i:0"
        >

          <img
            v-if="otaCard.image"
            class="pms-bento__hero-image"
            :src="otaCard.image"
            alt="Hotel accommodation"
            loading="lazy"
            decoding="async"
          />

          <div
            class="pms-bento__hero-shade"
            aria-hidden="true"
          ></div>

          <!-- OTA LOGOS -->

          <div
            class="igd-logos"
            role="group"
            aria-label="Select a booking channel"
          >

            <button
              v-for="channel in channels"
              :key="channel.slug"
              type="button"
              class="igd-logo"
              :class="{
                'is-active': activeChannel === channel.slug
              }"
              :aria-pressed="activeChannel === channel.slug"
              :aria-label="channel.name"
              aria-controls="igd-channel-panel"
              @click="selectChannel(channel)"
            >

              <img
                v-if="logos[channel.slug]"
                :src="logos[channel.slug]"
                alt=""
                @error="logos[channel.slug] = ''"
              />

              <span
                v-else
                :style="{ color: channel.color }"
              >
                {{ channel.name }}
              </span>

            </button>

          </div>

          <!-- SELECTED CHANNEL -->

          <Transition
            name="igd-change"
            mode="out-in"
          >

            <div
              :key="selectedChannel.slug"
              class="pms-bento__hero-copy"
            >

              <h3>
                {{ selectedChannel.name }} integration
              </h3>

              <p>
                {{ otaCard.description }}
              </p>

            </div>

          </Transition>

          <!-- CARD FOOTER -->

          <div class="pms-bento__hero-foot">

            <div class="pms-bento__team">

              <div>
                <strong>
                  {{ selectedChannel.label }}
                </strong>

                <small>
                  Online distribution
                </small>
              </div>

            </div>

            <RouterLink
              v-if="hasDetailPage"
              :to="selectedChannel.href"
              class="pms-bento__cta"
            >
              {{ otaCard.cta }}
            </RouterLink>

            <a
              v-else
              href="https://saasbeds.com/book-a-demo/"
              class="pms-bento__cta"
            >
              Ask about {{ selectedChannel.name }}
            </a>

          </div>

        </article>

        <!-- =====================================
             CARD 02 — CHANNEL CONNECTIVITY
        ====================================== -->

        <article
          id="igd-channel-panel"
          class="pms-bento__card pms-bento__status"
          data-reveal
          style="--i:1"
        >

          <div class="pms-bento__status-top">

            <Transition
              name="igd-change"
              mode="out-in"
            >

              <div
                :key="selectedChannel.slug"
                aria-live="polite"
              >

                <h3>
                  Connect with {{ selectedChannel.name }}
                </h3>

                <p>
                  {{ selectedChannel.description }}
                </p>

              </div>

            </Transition>

            <!-- ORIGINAL PMS ANIMATED TILES -->

            <div
              class="pms-bento__tiles"
              aria-hidden="true"
            >

              <span
                v-for="n in 24"
                :key="n"
                :style="{ '--n': n }"
              >

                <svg viewBox="0 0 30 34">

                  <path
                    d="M7 1h16Q29 1 28 8l-4 19q-1 6-6 6h-6q-5 0-6-6L2 8Q1 1 7 1Z"
                    fill="currentColor"
                  />

                </svg>

              </span>

            </div>

          </div>

          <span class="pms-bento__pill">
            {{ connectivity.note }}
          </span>

          <p>
            {{ connectivity.description }}
          </p>

          <!-- SYNC TYPES -->

          <div class="pms-bento__status-foot">

            <div class="pms-bento__sources igd-sync-items">

              <div
                v-for="item in connectivity.items"
                :key="item.title"
                class="igd-sync"
              >

                <span aria-hidden="true">

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.7"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path :d="item.icon" />
                  </svg>

                </span>

                <small>
                  {{ item.title }}
                </small>

                <small>
                  {{ item.direction }}
                </small>

              </div>

            </div>

            <div class="pms-bento__stat">

              <strong>
                {{ connectivity.items.length }}
              </strong>

              <small>
                {{ connectivity.suffix }}
              </small>

            </div>

          </div>

        </article>

        <!-- =====================================
             CARD 03 — PAYMENTS
        ====================================== -->

        <article
          class="pms-bento__card pms-bento__info"
          data-reveal
          style="--i:2"
        >

          <div
            class="pms-bento__avatars pms-bento__avatars--small igd-payment-icons"
            aria-hidden="true"
          >

            <span
              v-for="item in payments.features"
              :key="item.title"
              class="pms-bento__icon"
            >

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path :d="item.icon" />
              </svg>

            </span>

          </div>

          <h3>
            {{ payments.title }}
          </h3>

          <p>
            {{ payments.description }}
          </p>

          <span class="pms-bento__chip">
            {{ payments.chip }}
          </span>

          <p class="pms-bento__group-detail">
            {{ payments.detail }}
          </p>

          <div class="pms-bento__info-foot">

            <div class="pms-bento__stat">

              <strong>
                {{ payments.features.length }}
              </strong>

              <small>
                {{ payments.suffix }}
              </small>

            </div>

          </div>

        </article>

        <!-- =====================================
             CARD 04 — HOTEL PHONE SYSTEM
        ====================================== -->

        <article
          class="pms-bento__card pms-bento__metric"
          data-reveal
          style="--i:3"
        >

          <div class="pms-bento__title-row">

            <span class="pms-bento__icon">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M8 3H5a2 2 0 0 0-2 2c0 9 7 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2a13 13 0 0 1-6-6l2-2z"
                />
              </svg>

            </span>

            <h3>
              {{ phone.title }}
            </h3>

          </div>

          <p>
            {{ phone.description }}
          </p>

          <!-- 3CX BRAND -->

          <div
            class="pms-bento__stat pms-bento__search-stat igd-brand-stat"
          >

            <img
              v-if="phone.logo"
              :src="phone.logo"
              :alt="phone.name"
            />

            <strong v-else>
              {{ phone.name }}
            </strong>

            <small>
              {{ phone.note }}
            </small>

          </div>

          <!-- ORIGINAL PMS ANIMATED BARS -->

          <div
            class="pms-bento__bars"
            aria-hidden="true"
          >

            <span
              v-for="n in 24"
              :key="n"
              :style="{ '--n': n }"
            ></span>

          </div>

          <div class="pms-bento__macro">

            <div
              v-for="item in phone.features"
              :key="item.label"
            >

              <strong>
                {{ item.label }}
              </strong>

              <small>
                {{ item.value }}
              </small>

            </div>

          </div>

        </article>

        <!-- =====================================
             CARD 05 — FOOD MARKETPLACE
        ====================================== -->

        <article
          class="pms-bento__card pms-bento__report"
          data-reveal
          style="--i:4"
        >

          <div class="pms-bento__title-row">

            <span class="pms-bento__icon">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >

                <path
                  d="M4 3v6a3 3 0 0 0 6 0V3 M7 3v18 M17 3c-2 3-3 6-3 9h5 M19 3v18"
                />

              </svg>

            </span>

            <h3>
              {{ food.title }}
            </h3>

          </div>

          <p>
            {{ food.description }}
          </p>

          <!-- ORIGINAL PMS WAVE ANIMATION -->

          <div
            class="pms-bento__profile-wave"
            aria-hidden="true"
          >

            <svg
              viewBox="0 0 320 116"
              fill="none"
            >

              <defs>

                <linearGradient
                  id="igd-food-gradient"
                  x1="0"
                  y1="0"
                  x2="320"
                  y2="0"
                  gradientUnits="userSpaceOnUse"
                >

                  <stop stop-color="#d2eff6"/>

                  <stop
                    offset=".5"
                    stop-color="#75c4dc"
                  />

                  <stop
                    offset="1"
                    stop-color="#d8f1f6"
                  />

                </linearGradient>

              </defs>

              <path
                class="pms-bento__wave-muted"
                pathLength="1"
                d="M4 85 C56 112 78 27 123 29 S180 109 229 90 S276 30 316 65"
                stroke="#d9f2f7"
                stroke-width="7"
                stroke-linecap="round"
              />

              <path
                class="pms-bento__wave"
                pathLength="1"
                d="M4 90 C52 19 80 4 111 32 S167 115 205 85 S263 16 316 72"
                stroke="url(#igd-food-gradient)"
                stroke-width="7"
                stroke-linecap="round"
              />

              <circle
                class="pms-bento__wave-dot"
                cx="88"
                cy="22"
                r="8"
                fill="#83c8dd"
                stroke="white"
                stroke-width="3"
              />

            </svg>

          </div>

          <div class="pms-bento__report-foot">

            <div class="igd-food-brand">

              <img
                v-if="food.logo"
                :src="food.logo"
                :alt="food.name"
              />

              <strong v-else>
                {{ food.name }}
              </strong>

            </div>

            <div class="pms-bento__history">

              <small>
                {{ food.note }}
              </small>

              <strong>
                {{ food.features.join(' · ') }}
              </strong>

            </div>

          </div>

        </article>

      </div>

    </div>

  </section>
</template>