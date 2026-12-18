<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { currentOpeningsIntro as intro, jobGroups } from './CurrentOpenings.js'
import './CurrentOpenings.css'

const root = ref(null)
const query = ref('')
const salary = ref('')
const location = ref('')

const allJobs = jobGroups.flatMap(g => g.jobs)
const salaries = [...new Set(allJobs.map(j => j.salary))]
const locations = [...new Set(allJobs.map(j => j.location))]

const groups = computed(() => {
  const q = query.value.trim().toLowerCase()
  return jobGroups
    .map(g => ({
      ...g,
      jobs: g.jobs.filter(j =>
        (!q || `${j.title} ${j.text} ${g.department} ${j.location}`.toLowerCase().includes(q)) &&
        (!salary.value || j.salary === salary.value) &&
        (!location.value || j.location === location.value))
    }))
    .filter(g => g.jobs.length)
})
const total = computed(() => groups.value.reduce((n, g) => n + g.jobs.length, 0))
const clear = () => { query.value = salary.value = location.value = '' }

const icons = {
  location: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2ZM9 4v14M15 6v14',
  type: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
  salary: 'M3 6h18v12H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z'
}

let observer
onMounted(() => {
  if (!root.value || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  root.value.classList.add('co--animated')
  observer = new IntersectionObserver(entries => {
    entries.forEach(e => e.isIntersecting && e.target.classList.add('is-visible'))
  })
  root.value.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el))
})
onBeforeUnmount(() => observer?.disconnect())

const goToWhy = () => {
  document.getElementById('why-work-here-title')
    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <section ref="root" class="co section" aria-labelledby="current-openings-title">
    <div class="container">
      <header class="co__head" data-reveal>
        <div>
          <h2 id="current-openings-title">{{ intro.title }}</h2>
          <p class="lead">{{ intro.description }}</p>
        </div>
        <div class="co__actions">
          <a class="co__btn co__btn--dark" :href="intro.primary.href">{{ intro.primary.label }}</a>
          <a class="co__btn" :href="intro.secondary.href" @click.prevent="goToWhy">
            {{ intro.secondary.label }}
            </a>
        </div>
      </header>

      <div class="co__filters" data-reveal>
        <input v-model="query" class="co__field" type="search" placeholder="Search roles" aria-label="Search roles" />
        <select v-model="salary" class="co__field" aria-label="Salary range">
          <option value="">Salary range</option>
          <option v-for="s in salaries" :key="s" :value="s">{{ s }}</option>
        </select>
        <select v-model="location" class="co__field" aria-label="Location">
          <option value="">Location</option>
          <option v-for="l in locations" :key="l" :value="l">{{ l }}</option>
        </select>
      </div>

      <p class="co__sr" aria-live="polite">{{ total }} open roles shown</p>

      <div data-reveal>
        <div v-for="group in groups" :key="group.department" class="co__group">
          <h3 class="co__department">{{ group.department }}</h3>
          <ul class="co__grid">
            <li v-for="job in group.jobs" :key="job.id" class="co__card">
              <h4 class="co__title">
                <a :href="job.href">{{ job.title }}</a>
                <span v-if="job.isNew" class="co__new">New</span>
              </h4>
              <p class="co__text">{{ job.text }}</p>
              <ul class="co__meta">
                <li v-for="key in ['location', 'type', 'salary']" :key="key">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="icons[key]" /></svg>
                  {{ job[key] }}
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div v-if="!total" class="co__empty">
          <p>No roles match your search.</p>
          <button type="button" class="co__btn" @click="clear">Clear filters</button>
        </div>
      </div>
    </div>
  </section>
</template>