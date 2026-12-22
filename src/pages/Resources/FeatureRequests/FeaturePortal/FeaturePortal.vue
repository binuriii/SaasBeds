<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'

import { useReveal } from '../useReveal.js'
import {
  portalUrl,
  statuses,
  categories,
  sortOptions,
  sampleIdeas
} from '../shared.js'
import { portalHeading, portalNav } from './FeaturePortal.js'
import './FeaturePortal.css'

const root = ref(null)
useReveal(root)

/* =========================================
   STATE
========================================= */

const query = ref('')
const category = ref('all')
const status = ref('all')
const sort = ref('votes')
const voted = ref([])

const statusById = Object.fromEntries(statuses.map(item => [item.id, item]))
const categoryById = Object.fromEntries(categories.map(item => [item.id, item]))

/* =========================================
   DERIVED DATA
========================================= */

const ideas = computed(() =>
  sampleIdeas.map(idea => ({
    ...idea,
    votes: idea.votes + (voted.value.includes(idea.id) ? 1 : 0)
  }))
)

const categoryCounts = computed(() => {
  const counts = {}

  sampleIdeas.forEach(idea => {
    counts[idea.category] = (counts[idea.category] || 0) + 1
  })

  return counts
})

const sorters = {
  votes: (a, b) => b.votes - a.votes,
  created: (a, b) => a.createdDays - b.createdDays,
  commented: (a, b) => a.commentedDays - b.commentedDays,
  completed: (a, b) =>
    (a.completedDays ?? 1e9) - (b.completedDays ?? 1e9) || b.votes - a.votes
}

const results = computed(() => {
  const term = query.value.trim().toLowerCase()

  const list = ideas.value.filter(idea => {
    const matchesCategory =
      category.value === 'all' || idea.category === category.value

    const matchesStatus =
      status.value === 'all' || idea.status === status.value

    const matchesText =
      !term ||
      idea.title.toLowerCase().includes(term) ||
      idea.excerpt.toLowerCase().includes(term)

    return matchesCategory && matchesStatus && matchesText
  })

  return [...list].sort(sorters[sort.value])
})

const activeNav = computed(() =>
  status.value === 'completed' ? 'completed' : 'all'
)

/* =========================================
   ACTIONS
========================================= */

function resetFilters() {
  query.value = ''
  category.value = 'all'
  status.value = 'all'
  sort.value = 'votes'
}

function goNav(id) {
  resetFilters()

  if (id === 'completed') {
    status.value = 'completed'
    sort.value = 'completed'
  }
}

function toggleVote(id) {
  voted.value = voted.value.includes(id)
    ? voted.value.filter(item => item !== id)
    : [...voted.value, id]
}
</script>

<template>
  <section
    id="browse-ideas"
    ref="root"
    class="fr fr-portal section"
    aria-labelledby="fr-portal-title"
  >
    <div class="container">

      <header class="fr__head" data-fr-reveal>
        <h2 id="fr-portal-title">{{ portalHeading.title }}</h2>
        <p class="lead">{{ portalHeading.description }}</p>
      </header>

      <div class="fr-portal__frame" data-fr-reveal>

        <div class="fr-portal__window">

          <!-- Top bar -->

          <div class="fr-portal__bar">

            <span class="fr-portal__brand">SaaSBeds Feature Requests</span>

            <nav class="fr-portal__nav" aria-label="Portal preview">

              <button
                v-for="item in portalNav"
                :key="item.id"
                type="button"
                class="fr-portal__nav-btn"
                :class="{ 'is-active': item.id !== 'home' && activeNav === item.id }"
                @click="goNav(item.id)"
              >
                {{ item.label }}
              </button>

              <RouterLink
                class="fr-portal__nav-btn"
                :to="{ hash: '#faq' }"
              >
                FAQ
              </RouterLink>

            </nav>

            <div class="fr-portal__actions">

              <a :href="portalUrl" class="fr-portal__login">Log in</a>

              <a
                :href="portalUrl"
                class="btn btn-cta fr-portal__submit"
              >
                Submit an idea
              </a>

            </div>

          </div>

          <!-- Body -->

          <div class="fr-portal__body">

            <aside class="fr-portal__side">

              <label class="sr-only" for="fr-search">Search ideas</label>

              <div class="fr-portal__search">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="6.5" />
                  <path d="m16 16 4.5 4.5" />
                </svg>

                <input
                  id="fr-search"
                  v-model="query"
                  type="search"
                  placeholder="Search ideas"
                  autocomplete="off"
                />

              </div>

              <ul class="fr-portal__cats">

                <li>
                  <button
                    type="button"
                    class="fr-portal__cat"
                    :class="{ 'is-active': category === 'all' }"
                    :aria-pressed="category === 'all'"
                    @click="category = 'all'"
                  >
                    <span>All ideas</span>
                    <em>{{ sampleIdeas.length }}</em>
                  </button>
                </li>

                <li v-for="item in categories" :key="item.id">
                  <button
                    type="button"
                    class="fr-portal__cat"
                    :class="{ 'is-active': category === item.id }"
                    :aria-pressed="category === item.id"
                    @click="category = item.id"
                  >
                    <span>{{ item.label }}</span>
                    <em>{{ categoryCounts[item.id] || 0 }}</em>
                  </button>
                </li>

              </ul>

            </aside>

            <div class="fr-portal__main">

              <div class="fr-portal__toolbar">

                <p class="fr-portal__count" aria-live="polite">
                  {{ results.length }}
                  {{ results.length === 1 ? 'idea' : 'ideas' }}
                </p>

                <div class="fr-portal__filters">

                  <label class="sr-only" for="fr-status">Filter by status</label>
                  <select id="fr-status" v-model="status">
                    <option value="all">All statuses</option>
                    <option
                      v-for="item in statuses"
                      :key="item.id"
                      :value="item.id"
                    >
                      {{ item.label }}
                    </option>
                  </select>

                  <label class="sr-only" for="fr-sort">Sort ideas</label>
                  <select id="fr-sort" v-model="sort">
                    <option
                      v-for="item in sortOptions"
                      :key="item.value"
                      :value="item.value"
                    >
                      {{ item.label }}
                    </option>
                  </select>

                </div>

              </div>

              <ul v-if="results.length" class="fr-portal__ideas">

                <li
                  v-for="idea in results"
                  :key="idea.id"
                  class="fr-idea"
                >

                  <button
                    type="button"
                    class="fr-idea__vote"
                    :class="{ 'is-voted': voted.includes(idea.id) }"
                    :aria-pressed="voted.includes(idea.id)"
                    :aria-label="`Vote for ${idea.title}. ${idea.votes} votes`"
                    @click="toggleVote(idea.id)"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 14 6-6 6 6" />
                    </svg>
                    <strong>{{ idea.votes }}</strong>
                  </button>

                  <div class="fr-idea__body">

                    <h3>{{ idea.title }}</h3>
                    <p>{{ idea.excerpt }}</p>

                    <div class="fr-idea__meta">

                      <span
                        class="fr-status"
                        :class="`fr-status--${idea.status}`"
                      >
                        {{ statusById[idea.status].label }}
                      </span>

                      <span class="fr-tag">
                        {{ categoryById[idea.category].label }}
                      </span>

                      <span class="fr-idea__comments">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="1.7"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M4 5h16v11H9l-5 4z" />
                        </svg>
                        {{ idea.comments }}
                        <span class="sr-only">comments</span>
                      </span>

                    </div>

                    <p v-if="idea.note" class="fr-idea__note">
                      {{ idea.note }}
                      <RouterLink
                        v-if="idea.status === 'possible'"
                        to="/help"
                      >
                        Open the help centre
                      </RouterLink>
                    </p>

                  </div>

                </li>

              </ul>

              <div v-else class="fr-portal__empty">

                <h3>No ideas match your search</h3>
                <p>Clear the filters to see every idea, or submit a new one.</p>

                <div class="fr-portal__empty-actions">
                  <button
                    type="button"
                    class="btn btn-outline"
                    @click="resetFilters"
                  >
                    Clear filters
                  </button>

                  <a :href="portalUrl" class="btn btn-cta">Submit an idea</a>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  </section>
</template>
