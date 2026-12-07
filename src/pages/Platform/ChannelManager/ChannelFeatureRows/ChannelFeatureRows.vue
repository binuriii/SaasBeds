<script setup>
import {
  channelFeatureRowsIntro,
  channelFeatureRowsCards,
  rateTableDemo,
  viewsDemo,
  registerDemo,
  alertsDemo,
  historyDemo
} from './ChannelFeatureRows.js'

import './ChannelFeatureRows.css'

const cards = channelFeatureRowsCards
</script>

<template>
  <section
    class="channel-feature-rows-section section"
    aria-labelledby="channel-feature-rows-title"
  >
    <div class="container">
      <div class="channel-feature-rows">

        <div class="channel-feature-rows__head">
          <h2 id="channel-feature-rows-title">
            {{ channelFeatureRowsIntro.title }}
          </h2>

          <p
            v-if="channelFeatureRowsIntro.description"
            class="lead channel-feature-rows__lead"
          >
            {{ channelFeatureRowsIntro.description }}
          </p>
        </div>

        <div class="channel-feature-rows__grid">

          <!-- 01: Rate calendar -->

          <article
            class="channel-feature-rows__card channel-feature-rows__card--hero"
          >
            <div class="channel-feature-rows__hero-image">
              <img
                v-if="cards[0].image"
                :src="cards[0].image"
                :alt="cards[0].alt"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div
              class="channel-feature-rows__hero-overlay"
              aria-hidden="true"
            ></div>

            <div class="channel-feature-rows__hero-content">

              <span class="channel-feature-rows__mini">
                {{ cards[0].eyebrow }}
              </span>

              <h3>{{ cards[0].title }}</h3>

              <p>{{ cards[0].description }}</p>

              <div class="channel-feature-rows__hero-bottom">

                <span class="channel-feature-rows__pill">
                  {{ cards[0].note }}
                </span>

                <div class="channel-feature-rows__hero-stat">
                  <strong>{{ cards[0].value }}</strong>
                  <small>{{ cards[0].suffix }}</small>
                </div>

              </div>
            </div>
          </article>

          <!-- 02: CM Rate table + Flexible views -->

          <article
            class="channel-feature-rows__card channel-feature-rows__card--rates"
          >
            <div class="channel-feature-rows__card-top">

              <span class="channel-feature-rows__mini">
                {{ cards[1].eyebrow }}
              </span>

              <h3>{{ cards[1].title }}</h3>

              <p>{{ cards[1].description }}</p>

            </div>

            <div
              class="channel-feature-rows__panel"
              aria-hidden="true"
            >
              <div class="channel-feature-rows__panel-head">

                <span class="channel-feature-rows__group">
                  {{ rateTableDemo.group }}
                </span>

                <div class="channel-feature-rows__views">

                  <span
                    v-for="(option, index) in viewsDemo.options"
                    :key="option"
                    class="channel-feature-rows__view"
                    :class="{ 'is-active': index === viewsDemo.active }"
                  >
                    {{ option }}
                  </span>

                </div>
              </div>

              <div class="channel-feature-rows__scroll">
                <div class="channel-feature-rows__rate-table">

                  <div
                    class="channel-feature-rows__rate-row channel-feature-rows__rate-row--head"
                  >
                    <span></span>

                    <span
                      v-for="day in rateTableDemo.days"
                      :key="day.label"
                    >
                      {{ day.label }}
                    </span>
                  </div>

                  <div
                    v-for="row in rateTableDemo.rows"
                    :key="row.label"
                    class="channel-feature-rows__rate-row"
                  >
                    <span class="channel-feature-rows__rate-label">
                      {{ row.label }}
                    </span>

                    <span
                      v-for="(price, index) in row.prices"
                      :key="index"
                      class="channel-feature-rows__rate-cell"
                      :class="{
                        'is-peak': rateTableDemo.days[index].peak
                      }"
                    >
                      {{ price }}
                    </span>

                  </div>
                </div>
              </div>
            </div>

            <div class="channel-feature-rows__rates-bottom">
              <strong>{{ cards[1].badge }}</strong>
              <small>{{ cards[1].meta }}</small>
            </div>
          </article>

          <!-- 03: OTA booking register -->

          <article
            class="channel-feature-rows__card channel-feature-rows__card--info"
          >
            <div class="channel-feature-rows__card-top">

              <!-- Original overlapping circles with channel images -->

              <div class="channel-feature-rows__tiny-avatars">

                <span
                  v-for="channel in registerDemo.channels"
                  :key="channel.name"
                  :title="channel.name"
                >
                  <img
                    v-if="channel.image"
                    :src="channel.image"
                    :alt="channel.name"
                    loading="lazy"
                    decoding="async"
                  />

                  <template v-else>
                    {{ channel.initial }}
                  </template>
                </span>

              </div>

              <h3>{{ cards[2].title }}</h3>

              <p>{{ cards[2].description }}</p>

            </div>

            <ul
              class="channel-feature-rows__register"
              aria-hidden="true"
            >
              <li
                v-for="row in registerDemo.rows"
                :key="row.channel"
                class="channel-feature-rows__register-row"
              >
                <strong>{{ row.channel }}</strong>

                <span class="channel-feature-rows__time">
                  {{ row.time }}
                </span>

                <small>
                  {{ row.status }}
                  <em v-if="row.split">
                    · {{ row.split }}
                  </em>
                </small>

              </li>
            </ul>
          </article>

          <!-- 04: Booking alerts -->

          <article
            class="channel-feature-rows__card channel-feature-rows__card--metric"
          >
            <div class="channel-feature-rows__metric-top">

              <span
                class="channel-feature-rows__metric-icon"
                aria-hidden="true"
              >
                •
              </span>

              <h3>{{ cards[3].title }}</h3>

            </div>

            <p class="channel-feature-rows__metric-copy">
              {{ cards[3].description }}
            </p>

            <div class="channel-feature-rows__metric-main">
              <strong>{{ cards[3].value }}</strong>
              <small>{{ cards[3].note }}</small>
            </div>

            <div
              class="channel-feature-rows__bars"
              aria-hidden="true"
            >
              <span
                v-for="n in 18"
                :key="n"
                :style="{ '--channel-feature-rows-bar-index': n }"
              ></span>
            </div>

            <div class="channel-feature-rows__macro">

              <div
                v-for="stat in alertsDemo.stats"
                :key="stat.label"
              >
                <strong>{{ stat.label }}</strong>
                <small>{{ stat.value }}</small>
              </div>

            </div>
          </article>

          <!-- 05: Change history -->

          <article
            class="channel-feature-rows__card channel-feature-rows__card--report"
          >
            <div class="channel-feature-rows__metric-top">

              <span
                class="channel-feature-rows__metric-icon"
                aria-hidden="true"
              >
                •
              </span>

              <h3>{{ cards[4].title }}</h3>

            </div>

            <p class="channel-feature-rows__metric-copy">
              {{ cards[4].description }}
            </p>

            <ul
              class="channel-feature-rows__log"
              aria-hidden="true"
            >
              <li
                v-for="row in historyDemo.rows"
                :key="row.name"
                class="channel-feature-rows__log-row"
              >
                <span class="channel-feature-rows__log-name">
                  {{ row.name }}
                </span>

                <span class="channel-feature-rows__time">
                  {{ row.time }}
                </span>

                <span class="channel-feature-rows__log-change">

                  <s>{{ row.from }}</s>

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>

                  <strong>{{ row.to }}</strong>

                </span>
              </li>
            </ul>

            <div class="channel-feature-rows__report-bottom">
              <strong>{{ cards[4].heading }}</strong>
              <small>{{ cards[4].note }}</small>
            </div>
          </article>

        </div>
      </div>
    </div>
  </section>
</template>