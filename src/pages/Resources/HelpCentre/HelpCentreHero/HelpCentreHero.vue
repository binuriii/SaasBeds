<script setup>
import {
  ref,
  onMounted,
  onBeforeUnmount
} from 'vue'

import { RouterLink } from 'vue-router'

import {
  hero,
  search,
  popular,
  contact
} from '../HelpCentreData.js'

import {
  useHelpSearch,
  categoryName
} from '../useHelpSearch.js'

import './HelpCentreHero.css'

const {
  query,
  activeCategory,
  activeTitle,
  showResults,
  results,
  searchFor,
  clearAll,
  scrollToResults
} = useHelpSearch()

const input = ref(null)
const current = ref(0)

let timer = null

/* Escape clears the search */

function onKeydown(event) {
  if (
    event.key === 'Escape' &&
    document.activeElement === input.value
  ) {
    clearAll()
    input.value?.blur()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)

  /* Rotating second line of the heading */

  const reduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (!reduced && hero.rotatingLines.length > 1) {
    timer = setInterval(() => {
      current.value =
        (current.value + 1) % hero.rotatingLines.length
    }, 2800)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  clearInterval(timer)
})
</script>

<template>
  <section
    class="hch"
    aria-labelledby="hch-title"
  >

    <div class="hch__inner">

      <h1 id="hch-title" class="hch__title">

        <span>{{ hero.firstLine }}</span>

        <span class="hch__rotate">

          <Transition name="hch-word" mode="out-in">

            <span
              :key="current"
              class="hch__accent"
            >
              {{ hero.rotatingLines[current] }}
            </span>

          </Transition>

        </span>

      </h1>

      <p class="lead hch__lead">
        {{ hero.description }}
      </p>

      <!-- SEARCH -->

      <form
        id="help-search"
        role="search"
        class="hch__form"
        @submit.prevent="scrollToResults"
      >

        <label for="hch-input" class="sr-only">
          {{ search.label }}
        </label>

        <div class="hch__field">

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>

          <input
            id="hch-input"
            ref="input"
            v-model="query"
            type="search"
            autocomplete="off"
            :placeholder="search.placeholder"
          />

          <button
            v-if="query"
            type="button"
            class="hch__clear"
            aria-label="Clear search"
            @click="query = ''"
          >
            ✕
          </button>

        </div>

      </form>

      <!-- POPULAR SEARCHES -->

      <div class="hch__popular">

        <small>{{ search.popularLabel }}</small>

        <button
          v-for="term in popular"
          :key="term"
          type="button"
          class="badge badge--blue"
          @click="searchFor(term)"
        >
          {{ term }}
        </button>

      </div>

      <p class="hch__call">
        {{ search.callText }}
        <a :href="contact.phoneHref">
          Call {{ contact.phone }}
        </a>
      </p>

      <!-- RESULTS -->

      <Transition name="hch-fade">

        <div
          v-if="showResults"
          id="hch-results"
          class="hch__results"
          aria-live="polite"
        >

          <div class="hch__results-head">

            <strong>
              {{
                activeTitle ||
                `Results for “${query.trim()}”`
              }}
            </strong>

            <button
              type="button"
              class="btn-text"
              @click="clearAll"
            >
              Clear
            </button>

          </div>

          <ul v-if="results.length">

            <li
              v-for="item in results"
              :key="item.id"
            >

              <span class="eyebrow hch__tag">
                {{ categoryName(item.category) }}
              </span>

              <h3 class="h4">
                <strong>{{ item.question }}</strong>
              </h3>

              <p>{{ item.answer }}</p>

              <RouterLink
                v-if="item.link && item.link.to"
                :to="item.link.to"
                class="btn-text"
              >
                {{ item.link.label }} →
              </RouterLink>

              <a
                v-else-if="item.link && item.link.href"
                :href="item.link.href"
                target="_blank"
                rel="noopener"
                class="btn-text"
              >
                {{ item.link.label }} →
              </a>

            </li>

          </ul>

          <div v-else class="hch__empty">

            <p>
              {{
                activeCategory && !query.trim()
                  ? 'No quick answers here yet. Our team can walk you through it.'
                  : 'No matching answers. Try different words, or ask our team.'
              }}
            </p>

            <a class="btn btn-cta" :href="contact.phoneHref">
              Call {{ contact.phone }}
            </a>

          </div>

        </div>

      </Transition>

    </div>

  </section>
</template>
