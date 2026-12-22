<script setup>
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'

import { categories } from '../HelpCentreData.js'
import { useHelpSearch } from '../useHelpSearch.js'

import './HelpCentreTopics.css'

const {
  activeCategory,
  counts,
  selectCategory
} = useHelpSearch()
</script>

<template>
  <CurvedSection tone="white">

    <section
      class="hct"
      aria-label="Browse help by topic"
    >

      <ul class="hct__grid">

        <li
          v-for="category in categories"
          :key="category.slug"
          class="reveal"
        >

          <button
            type="button"
            class="card hct__card"
            :class="{ 'is-active': activeCategory === category.slug }"
            :aria-pressed="activeCategory === category.slug"
            @click="selectCategory(category.slug)"
          >

            <span class="hct__icon" aria-hidden="true">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path :d="category.icon" />
              </svg>

            </span>

            <strong>
              {{ category.title }}
            </strong>

            <small>
              {{ category.description }}
            </small>

            <span class="eyebrow hct__count">
              {{
                counts[category.slug]
                  ? `${counts[category.slug]} quick ${counts[category.slug] === 1 ? 'answer' : 'answers'}`
                  : 'Ask support'
              }}
            </span>

          </button>

        </li>

      </ul>

    </section>

  </CurvedSection>
</template>
