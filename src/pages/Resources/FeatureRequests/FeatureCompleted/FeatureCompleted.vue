<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useReveal } from '../useReveal.js'
import { portalUrl, categories, sampleIdeas } from '../shared.js'
import { completedHeading, productUpdatesHref } from './FeatureCompleted.js'
import './FeatureCompleted.css'

const root = ref(null)
useReveal(root)

const categoryById = Object.fromEntries(categories.map(item => [item.id, item]))

const completed = computed(() =>
  sampleIdeas
    .filter(idea => idea.status === 'completed')
    .sort((a, b) => a.completedDays - b.completedDays)
    .slice(0, 3)
)
</script>

<template>
  <section
    ref="root"
    class="fr fr-completed section"
    aria-labelledby="fr-completed-title"
  >
    <div class="container">

      <header class="fr__head" data-fr-reveal>
        <h2 id="fr-completed-title">{{ completedHeading.title }}</h2>
        <p class="lead">{{ completedHeading.description }}</p>
      </header>

      <ul class="fr-completed__list">

        <li
          v-for="(idea, index) in completed"
          :key="idea.id"
          class="fr-card fr-completed__card"
          :style="{ '--delay': `${index * 100}ms` }"
          data-fr-reveal
        >

          <div class="fr-completed__top">

            <span class="fr-completed__icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            </span>

            <span class="fr-completed__votes">{{ idea.votes }} votes</span>

          </div>

          <h3>{{ idea.title }}</h3>

          <span class="fr-tag">{{ categoryById[idea.category].label }}</span>

          <RouterLink :to="productUpdatesHref" class="fr-completed__link">
            Read the product update
          </RouterLink>

        </li>

      </ul>

      <div class="fr-completed__more" data-fr-reveal>
        <a :href="portalUrl" class="btn btn-outline">See all completed ideas</a>
      </div>

    </div>
  </section>
</template>
