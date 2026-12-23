<script setup>
import { ref } from 'vue'
import { useReveal } from '../useReveal.js'
import { statuses } from '../shared.js'
import { statusHeading, ideaPage } from './FeatureStatuses.js'
import './FeatureStatuses.css'

const root = ref(null)
useReveal(root)
</script>

<template>
  <section
    ref="root"
    class="fr fr-statuses section"
    aria-labelledby="fr-statuses-title"
  >
    <div class="container">

      <header class="fr__head" data-fr-reveal>
        <h2 id="fr-statuses-title">{{ statusHeading.title }}</h2>
        <p class="lead">{{ statusHeading.description }}</p>
      </header>

      <div class="fr-statuses__grid">

        <article
          v-for="(item, index) in statuses"
          :key="item.id"
          class="fr-card fr-statuses__card"
          :style="{ '--delay': `${(index % 4) * 80}ms` }"
          data-fr-reveal
        >
          <span class="fr-status" :class="`fr-status--${item.id}`">
            {{ item.label }}
          </span>

          <p>{{ item.text }}</p>
        </article>

        <article
          class="fr-card fr-statuses__idea"
          data-fr-reveal
        >
          <div>
            <h3>{{ ideaPage.title }}</h3>
            <p>{{ ideaPage.description }}</p>
          </div>

          <ul class="fr-statuses__items">
            <li v-for="item in ideaPage.items" :key="item">{{ item }}</li>
          </ul>
        </article>

      </div>

    </div>
  </section>
</template>
