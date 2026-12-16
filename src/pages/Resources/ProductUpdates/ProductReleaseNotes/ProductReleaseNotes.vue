<script setup>
import { ref, computed } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { releaseNotes, releases, modules, formatDate } from './ProductReleaseNotesData.js'
import './ProductReleaseNotes.css'

const search = ref('')
const activeType = ref('All updates')
const activeModule = ref('All modules')

const filtered = computed(() => {
  const query = search.value.trim().toLowerCase()

  return releases.filter(release =>
    (activeType.value === 'All updates' || release.tag === activeType.value) &&
    (activeModule.value === 'All modules' || release.module === activeModule.value) &&
    [release.title, release.description, release.module, release.tag]
      .join(' ').toLowerCase().includes(query)
  )
})

const groups = computed(() => {
  const months = new Map()

  for (const release of filtered.value) {
    const key = release.date.slice(0, 7)

    if (!months.has(key)) {
      months.set(key, {
        key,
        label: formatDate(release.date, { month: 'long', year: 'numeric' }),
        items: []
      })
    }

    months.get(key).items.push(release)
  }

  return [...months.values()]
})

function resetFilters() {
  search.value = ''
  activeType.value = 'All updates'
  activeModule.value = 'All modules'
}
</script>

<template>
  <CurvedSection tone="white">
    <section class="prn" aria-labelledby="product-release-notes">
      <header class="prn__head">
        <h2 id="product-release-notes" tabindex="-1">{{ releaseNotes.title }}</h2>
        <p class="lead">{{ releaseNotes.description }}</p>
        <small v-if="releases.some(release => release.sample)" class="prn__sample-note">Sample release content for development.</small>
      </header>

      <div class="prn__filters">
        <label class="prn__search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-width="1.7" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 4 4" stroke-linecap="round" />
          </svg>
          <input v-model="search" type="search" aria-label="Search product updates"
            placeholder="Search product updates..." />
        </label>

        <div class="prn__filter-row">
          <div class="prn__types" role="group" aria-label="Update type">
            <button v-for="type in releaseNotes.types" :key="type" type="button"
              :class="{ 'is-active': activeType === type }"
              :aria-pressed="activeType === type" @click="activeType = type">
              {{ type }}
            </button>
          </div>

          <select v-model="activeModule" aria-label="Filter by module">
            <option v-for="module in modules" :key="module" :value="module">
              {{ module }}
            </option>
          </select>
        </div>
      </div>

      <p class="prn__count" role="status">
        {{ filtered.length }} {{ filtered.length === 1 ? 'update' : 'updates' }}
      </p>

      <div v-if="groups.length" class="prn__timeline">
        <section v-for="group in groups" :key="group.key" class="prn__month">
          <h3 class="prn__month-title">{{ group.label }}</h3>

          <TransitionGroup name="prn-list" tag="div" class="prn__entries">
            <article v-for="release in group.items" :id="'release-' + release.id"
              :key="release.id" class="prn__entry">

              <div class="prn__date">
                <time :datetime="release.date">{{ formatDate(release.date) }}</time>
              </div>

              <div class="prn__card">
                <div class="prn__copy">
                  <div class="prn__meta">
                    <span class="prn__tag" :class="'prn__tag--' + release.tag.toLowerCase()">
                      {{ release.tag }}
                    </span>
                    <span>{{ release.module }}</span>
                  </div>

                  <h4>{{ release.title }}</h4>
                  <p>{{ release.description }}</p>

                  <a v-if="release.helpHref" :href="release.helpHref" class="prn__link">
                    Read help article
                  </a>
                  <small v-else class="prn__pending">Help article not yet available</small>
                </div>

                <div class="prn__visual">
                  <img v-if="release.image" :src="release.image" :alt="release.alt"
                    loading="lazy" decoding="async" />

                  <div v-else class="prn__mock" aria-hidden="true">
                    <div class="prn__mock-top">
                      <strong>SaaSBeds</strong>
                      <span>{{ release.module }}</span>
                    </div>
                    <div class="prn__mock-body">
                      <div class="prn__mock-side"><i v-for="n in 4" :key="n"></i></div>
                      <div class="prn__mock-content">
                        <div class="prn__mock-tiles"><i v-for="n in 3" :key="n"></i></div>
                        <div v-for="n in 3" :key="n" class="prn__mock-row">
                          <i></i><i></i><i></i>
                        </div>
                      </div>
                    </div>
                  </div>

                  <small v-if="release.sample" class="prn__preview">Sample release</small>
                </div>
              </div>
            </article>
          </TransitionGroup>
        </section>
      </div>

      <div v-else class="prn__empty">
        <h3>No matching updates</h3>
        <p>Try a different search or change your filters.</p>
        <button type="button" @click="resetFilters">Clear filters</button>
      </div>
    </section>
  </CurvedSection>
</template>