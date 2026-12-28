<script setup>
import { ref } from 'vue'
import { useReveal } from '../useReveal.js'
import {
  accessHeading,
  accessPoints,
  accessActions,
  consoleMock
} from './FeatureAccess.js'
import './FeatureAccess.css'

const root = ref(null)
useReveal(root)
</script>

<template>
  <section
    ref="root"
    class="fr fr-access section"
    aria-labelledby="fr-access-title"
  >
    <div class="container">

      <div class="fr-access__grid">

        <div class="fr-access__copy" data-fr-reveal>

          <header class="fr-access__intro">
            <h2 id="fr-access-title">{{ accessHeading.title }}</h2>
            <p class="lead">{{ accessHeading.description }}</p>
          </header>

          <ul class="fr-access__list">
            <li
              v-for="point in accessPoints"
              :key="point.title"
              class="fr-access__item"
            >
              <h3>{{ point.title }}</h3>
              <p>{{ point.text }}</p>
            </li>
          </ul>

          <div class="fr-access__actions">
            <a :href="accessActions.primaryHref" class="btn btn-cta">
              {{ accessActions.primaryText }}
            </a>

            <a :href="accessActions.secondaryHref" class="btn btn-outline">
              {{ accessActions.secondaryText }}
            </a>
          </div>

        </div>

        <div
          class="fr-access__visual"
          style="--delay: 120ms"
          data-fr-reveal
          aria-hidden="true"
        >

          <div class="fr-console">

            <div class="fr-console__bar">
              <span class="fr-console__dots"><i></i><i></i><i></i></span>
              <span>{{ consoleMock.url }}</span>
            </div>

            <div class="fr-console__body">

              <div class="fr-console__top">
                <span class="fr-console__module">{{ consoleMock.module }}</span>
                <span class="fr-console__help">Help</span>
              </div>

              <ul class="fr-console__menu">
                <li
                  v-for="item in consoleMock.menu"
                  :key="item"
                  :class="{ 'is-active': item === 'Feature requests' }"
                >
                  <span>{{ item }}</span>

                  <svg
                    v-if="item === 'Feature requests'"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </li>
              </ul>

              <div class="fr-console__rows">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <span class="fr-console__suggest">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.4 1 2.5h6c0-1.1.3-1.8 1-2.5A6 6 0 0 0 12 3z" />
                </svg>
                {{ consoleMock.suggest }}
              </span>

            </div>

          </div>

        </div>

      </div>

    </div>
  </section>
</template>
