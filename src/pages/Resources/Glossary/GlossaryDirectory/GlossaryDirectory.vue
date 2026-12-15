<script setup>
import { ref, computed } from 'vue'

import {
  RouterLink,
  useRouter,
  useRoute
} from 'vue-router'

import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'

import {
  directory,
  terms,
  alphabet
} from './GlossaryDirectoryData.js'

import './GlossaryDirectory.css'

const router = useRouter()
const route = useRoute()

const search = ref('')
const searchInput = ref(null)

/* =========================================
   SEARCH FUNCTIONALITY
========================================= */

function normalise(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

const filteredTerms = computed(() => {
  const words = normalise(search.value)
    .split(' ')
    .filter(Boolean)

  return terms.filter(item => {
    const text = normalise([
      item.term,
      item.fullName,
      item.definition,
      item.feature.name
    ].join(' '))

    return words.every(word => text.includes(word))
  })
})

/* =========================================
   ALPHABETICAL GROUPING
========================================= */

const groups = computed(() =>
  alphabet
    .map(letter => ({
      letter,

      items: filteredTerms.value.filter(
        item => item.term[0].toUpperCase() === letter
      )
    }))
    .filter(group => group.items.length)
)

const availableLetters = computed(() =>
  new Set(
    groups.value.map(group => group.letter)
  )
)

function clearSearch() {
  search.value = ''
  searchInput.value?.focus()
}

function letterId(letter) {
  return 'glossary-letter-' + letter.toLowerCase()
}

function letterLink(letter) {
  return {
    path: route.path,
    query: route.query,
    hash: '#' + letterId(letter)
  }
}

/* =========================================
   RELATED FEATURE LINKS
========================================= */

function featureLink(feature) {
  const matched = router.resolve(feature.href).matched

  const record = matched[matched.length - 1]

  const exists = Boolean(
    record &&
    !record.redirect &&
    !record.path.includes(':pathMatch') &&
    !record.path.includes('(.*)')
  )

  return exists
    ? {
        href: feature.href,
        label: feature.name,
        available: true
      }
    : {
        href: '/features',
        label: 'Explore all features',
        available: false
      }
}

const links = computed(() =>
  Object.fromEntries(
    terms.map(item => [
      item.id,
      featureLink(item.feature)
    ])
  )
)
</script>

<template>
  <CurvedSection tone="white">

    <section
      id="hotel-glossary"
      class="gdx"
      aria-labelledby="gdx-title"
    >

      <!-- =====================================
           SECTION HEADING
      ====================================== -->

      <header class="gdx__heading">

        <div>

          <h2 id="gdx-title">
            {{ directory.title }}
          </h2>

          <p class="lead">
            {{ directory.description }}
          </p>

        </div>

        <!-- SEARCH BAR -->

        <div class="gdx__search">

          <label
            for="gdx-search"
            class="gdx__sr-only"
          >
            Search hotel terms
          </label>

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            aria-hidden="true"
          >

            <circle
              cx="10.5"
              cy="10.5"
              r="6.5"
            />

            <path d="m15.5 15.5 5 5" />

          </svg>

          <input
            id="gdx-search"
            ref="searchInput"
            v-model="search"
            type="search"
            :placeholder="directory.placeholder"
            autocomplete="off"
          />

          <button
            v-if="search"
            type="button"
            class="gdx__clear"
            @click="clearSearch"
          >
            Clear
          </button>

        </div>

      </header>

      <!-- =====================================
           MAIN GLOSSARY LAYOUT
      ====================================== -->

      <div class="gdx__layout">

        <!-- =====================================
             LEFT SIDE — ALPHABETICAL INDEX
        ====================================== -->

        <aside class="gdx__sidebar">

          <div class="gdx__index">

            <div class="gdx__index-top">

              <h3>Browse A–Z</h3>

              <span
                class="gdx__book"
                aria-hidden="true"
              >

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >

                  <path
                    d="M12 6.5C9.5 4 6.5 4 3 5v14c3.5-1 6.5-1 9 2 2.5-3 5.5-3 9-2V5c-3.5-1-6.5-1-9 1.5Z"
                  />

                  <path
                    d="M12 6.5V21M6 9h3M15 9h3M6 13h3M15 13h3"
                  />

                </svg>

              </span>

            </div>

            <!-- TOTAL TERMS -->

            <div class="gdx__total">

              <strong>
                {{ terms.length }}
              </strong>

              <span>hotel terms</span>

            </div>

            <!-- ALPHABET BUTTONS -->

            <nav
              class="gdx__alphabet"
              aria-label="Glossary alphabetical navigation"
            >

              <template
                v-for="letter in alphabet"
                :key="letter"
              >

                <RouterLink
                  v-if="availableLetters.has(letter)"
                  :to="letterLink(letter)"
                  class="gdx__letter"
                  :class="{
                    'is-active':
                      route.hash === '#' + letterId(letter)
                  }"
                  :aria-label="'Jump to letter ' + letter"
                >
                  {{ letter }}
                </RouterLink>

                <span
                  v-else
                  class="gdx__letter gdx__letter--disabled"
                  aria-disabled="true"
                >
                  {{ letter }}
                </span>

              </template>

            </nav>

            <!-- RESULT COUNT -->

            <div class="gdx__index-foot">

              <span role="status">
                {{ filteredTerms.length }} of
                {{ terms.length }} terms
              </span>

              <button
                v-if="search"
                type="button"
                @click="clearSearch"
              >
                Show all
              </button>

            </div>

          </div>

        </aside>

        <!-- =====================================
             RIGHT SIDE — GLOSSARY DEFINITIONS
        ====================================== -->

        <div
          v-if="groups.length"
          class="gdx__results"
        >

          <section
            v-for="group in groups"
            :key="group.letter"
            :id="letterId(group.letter)"
            class="gdx__group"
            :aria-labelledby="
              letterId(group.letter) + '-heading'
            "
          >

            <!-- LETTER -->

            <header class="gdx__group-head">

              <h3
                :id="letterId(group.letter) + '-heading'"
              >
                {{ group.letter }}
              </h3>

              <span>
                {{ group.items.length }}

                {{
                  group.items.length === 1
                    ? 'term'
                    : 'terms'
                }}
              </span>

            </header>

            <!-- DEFINITIONS -->

            <div class="gdx__definitions">

              <article
                v-for="item in group.items"
                :key="item.id"
                :id="'glossary-term-' + item.id"
                class="gdx__term"
              >

                <h4>
                  {{ item.term }}
                </h4>

                <p class="gdx__meaning">
                  {{ item.fullName }}
                </p>

                <p class="gdx__definition">
                  {{ item.definition }}
                </p>

                <!-- RELATED FEATURE -->

                <footer class="gdx__related">

                  <span v-if="!links[item.id].available">
                    {{ item.feature.name }}
                  </span>

                  <RouterLink :to="links[item.id].href">
                    {{ links[item.id].label }}
                  </RouterLink>

                </footer>

              </article>

            </div>

          </section>

        </div>

        <!-- EMPTY SEARCH RESULTS -->

        <div
          v-else
          class="gdx__empty"
        >

          <h3>No matching terms found</h3>

          <p>
            Try another word, or browse all hotel terms.
          </p>

          <button
            type="button"
            @click="clearSearch"
          >
            Show all terms
          </button>

        </div>

      </div>

    </section>

  </CurvedSection>
</template>