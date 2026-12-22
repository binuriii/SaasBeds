<script setup>
import { computed, ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { posts, categories, articlePath } from '../BlogArticle/BlogArticleData.js'
import { libraryHeading, blogImages, shortTitles } from './BlogLibraryData.js'
// Loads the Media Coverage styles from wherever that file sits inside src/
import.meta.glob('/src/**/MediaCoverage.css', { eager: true })
import './BlogLibrary.css'

// One photo per article, named by post id (AI-01.jpg, HR-02.webp ...)
const photos = import.meta.glob('../../../../assets/Resources/Blog/*.{png,jpg,jpeg,webp,avif}',
  { eager: true, query: '?url', import: 'default' })
const photoById = Object.fromEntries(
  Object.entries(photos).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]))

// Media Coverage photos (MediaCoverage1.jpg ...) plus the two resource photos
const coverage = import.meta.glob(
  '../../../../assets/Company/{PressReleases,MediaCoverage}/MediaCoverage*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' })
const pool = [...new Set([
  ...Object.keys(coverage).sort().map(path => coverage[path]),
  ...Object.values(blogImages)
])]
// Own photo first, otherwise take the next one from the pool (stays the same when filtering)
const photoFor = post => photoById[post.id] || pool[posts.indexOf(post) % pool.length]

const route = useRoute()
const router = useRouter()
const root = ref(null)
const track = ref(null)
const query = ref('')
const canPrev = ref(false)
const canNext = ref(false)
const tones = ['blue', 'lime', 'pink']

const selected = computed(() => categories.includes(route.query.category) ? route.query.category : 'All')
const filtered = computed(() => {
  const term = query.value.trim().toLowerCase()
  return posts.filter(post =>
    (selected.value === 'All' || post.category === selected.value) &&
    `${post.title} ${post.description} ${post.keyword} ${shortTitles[post.id] || ''}`.toLowerCase().includes(term)
  )
})

function choose(category) {
  const next = { ...route.query }
  if (category === 'All') delete next.category
  else next.category = category
  router.replace({ query: next, hash: route.hash })
}
function clearFilters() {
  query.value = ''
  choose('All')
}

function updateEdges() {
  const el = track.value
  if (!el) return
  canPrev.value = el.scrollLeft > 4
  canNext.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4
}
function scrollByCard(dir) {
  const el = track.value
  const card = el?.querySelector('.mc__card')
  if (!card) return
  const step = card.getBoundingClientRect().width + (parseFloat(getComputedStyle(el).columnGap) || 0)
  el.scrollBy({ left: dir * step, behavior: 'smooth' })
}

// New filter or search: go back to the first card
watch([selected, query], () => nextTick(() => {
  if (track.value) track.value.scrollLeft = 0
  updateEdges()
}))

let observer
onMounted(() => {
  updateEdges()
  window.addEventListener('resize', updateEdges)
  if (!root.value || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  root.value.classList.add('mc--animated')
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('is-visible') })
  }, { threshold: 0.12 })
  root.value.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el))
})
onBeforeUnmount(() => {
  observer?.disconnect()
  window.removeEventListener('resize', updateEdges)
})
</script>

<template>
  <section id="blog-library" ref="root" class="mc section" aria-labelledby="bll-title">
    <div class="container">
      <header class="mc__head" data-reveal>
        <h2 id="bll-title">{{ libraryHeading.title }}</h2>
        <p class="lead">{{ libraryHeading.description }}</p>
      </header>

      <div class="bll__tools" data-reveal>
        <div class="bll__filters" role="group" aria-label="Filter articles">
          <button v-for="category in categories" :key="category" type="button"
            :class="{ 'is-active': selected === category }" :aria-pressed="selected === category"
            @click="choose(category)">{{ category }}</button>
        </div>
        <label class="bll__search">
          <span class="mc__sr">Search articles</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
          <input v-model="query" type="search" placeholder="Search articles" />
        </label>
      </div>
      <p class="bll__count" aria-live="polite">{{ filtered.length }} articles</p>

      <div v-show="filtered.length" class="mc__controls" data-reveal>
        <div class="mc__buttons">
          <button type="button" class="mc__nav mc__nav--prev" aria-label="Previous articles" :disabled="!canPrev" @click="scrollByCard(-1)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" class="mc__nav mc__nav--next" aria-label="Next articles" :disabled="!canNext" @click="scrollByCard(1)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>

      <div v-show="filtered.length" ref="track" class="mc__track" data-reveal style="--i:1" @scroll.passive="updateEdges">
        <article v-for="(post, index) in filtered" :key="post.id" class="mc__card">
          <RouterLink class="mc__media" :class="`mc__tone--${tones[index % 3]}`" :to="articlePath(post)" tabindex="-1" aria-hidden="true">
            <img v-if="photoFor(post)" class="mc__photo" :src="photoFor(post)" alt="" loading="lazy" decoding="async" />
            <span class="mc__ui">
              <span class="mc__ui-head">
                <span class="mc__ui-logo">{{ post.category.charAt(0) }}</span>
                <span class="mc__ui-who">
                  <strong>{{ post.category }}</strong>
                  <small>{{ post.readingTime }} min read</small>
                </span>
              </span>
              <span class="mc__ui-box">
                <span class="mc__bar mc__bar--head"></span>
                <span class="mc__bar mc__bar--head mc__bar--short"></span>
                <span class="mc__bar"></span>
                <span class="mc__bar mc__bar--mid"></span>
                <span class="mc__bar mc__bar--short"></span>
              </span>
              <span class="mc__ui-row">
                <span class="mc__ui-chip mc__ui-chip--dark">Read article</span>
                <span class="mc__ui-chip">{{ post.category }}</span>
              </span>
            </span>
          </RouterLink>

          <div class="mc__copy">
            <p class="mc__meta">
              <span>{{ post.category }}</span>
              <span aria-hidden="true">·</span>
              <time v-if="post.date" :datetime="post.date">{{ post.date }}</time>
              <span v-else>{{ post.readingTime }} min read</span>
            </p>
            <h3 class="mc__title">{{ post.title }}</h3>
            <RouterLink class="mc__link" :to="articlePath(post)" :aria-label="`Read ${post.title}`">Read article</RouterLink>
          </div>
        </article>
      </div>

      <div v-if="!filtered.length" class="bll__empty">
        <h3>No articles found</h3>
        <p>Try another keyword or category.</p>
        <button type="button" @click="clearFilters">Clear filters</button>
      </div>
    </div>
  </section>
</template>