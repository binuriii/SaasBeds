<script setup>
import { computed, ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { posts, categories, articlePath } from '../BlogArticle/BlogArticleData.js'
import { libraryHeading, pageSize, blogImages, categoryHeadings, shortTitles } from './BlogLibraryData.js'
import './BlogLibrary.css'

const route = useRoute()
const router = useRouter()
const root = ref(null)
const query = ref('')
const page = ref(1)
const selected = computed(() => categories.includes(route.query.category) ? route.query.category : 'All')
const filtered = computed(() => {
  const term = query.value.trim().toLowerCase()
  return posts.filter(post =>
    (selected.value === 'All' || post.category === selected.value) &&
    `${post.title} ${post.description} ${post.keyword} ${shortTitles[post.id] || ''}`.toLowerCase().includes(term)
  )
})
const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize)))
const panels = computed(() => {
  const offset = (page.value - 1) * pageSize
  const items = filtered.value.slice(offset, offset + pageSize)
  return Array.from({ length: Math.ceil(items.length / 2) }, (_, i) => {
    const pair = items.slice(i * 2, i * 2 + 2)
    const category = pair[0].category
    const sameCategory = pair.every(post => post.category === category)
    return {
      id: pair[0].id,
      category: sameCategory ? category : 'Hotel insights',
      title: sameCategory ? categoryHeadings[category] : 'More ideas for your hotel',
      image: blogImages[category],
      articles: pair.map((post, j) => ({
        ...post,
        number: String(offset + i * 2 + j + 1).padStart(2, '0'),
        shortTitle: shortTitles[post.id] || post.title
      }))
    }
  })
})

function choose(category) {
  const next = { ...route.query }
  if (category === 'All') delete next.category
  else next.category = category
  router.replace({ query: next, hash: route.hash })
}

function go(n) {
  page.value = Math.min(totalPages.value, Math.max(1, n))
  nextTick(() => root.value?.querySelector('.bll__tools')?.scrollIntoView({
    block: 'start',
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  }))
}

function clearFilters() {
  query.value = ''
  choose('All')
}

watch([selected, query], () => { page.value = 1 })

let observer
function observe() {
  observer?.disconnect()
  if (!root.value || !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  root.value.classList.add('bll--animated')
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('is-visible', entry.isIntersecting))
  }, { threshold: 0.08 })
  root.value.querySelectorAll('[data-bll-reveal]').forEach(el => observer.observe(el))
}
onMounted(observe)
watch(panels, observe, { flush: 'post' })
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section id="blog-library" class="bll-section section" aria-labelledby="bll-title">
    <div class="container">
      <div ref="root" class="bll">
        <header class="bll__heading" data-bll-reveal>
          <h2 id="bll-title">{{ libraryHeading.title }}</h2>
          <p class="lead">{{ libraryHeading.description }}</p>
        </header>

        <div class="bll__tools">
          <div class="bll__filters" role="group" aria-label="Filter articles">
            <button v-for="category in categories" :key="category" type="button"
              :class="{ 'is-active': selected === category }" :aria-pressed="selected === category"
              @click="choose(category)">{{ category }}</button>
          </div>
          <label class="bll__search">
            <span class="bll__sr">Search articles</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
            <input v-model="query" type="search" placeholder="Search articles" />
          </label>
        </div>
        <p class="bll__count" aria-live="polite">{{ filtered.length }} articles</p>

        <div v-if="panels.length" class="bll__frame">
          <article v-for="panel in panels" :key="panel.id" class="bll-panel" data-bll-reveal>
            <div class="bll-copy">
              <div class="bll-copy__top"><span class="bll-pill">{{ panel.category }}</span></div>
              <h3>{{ panel.title }}</h3>
              <ol class="bll-steps">
                <li v-for="(post, index) in panel.articles" :key="post.id" class="bll-step" :style="{ '--index': index }">
                  <RouterLink :to="articlePath(post)" :aria-label="post.title">
                    <span class="bll-step__num" aria-hidden="true">{{ post.number }}</span>
                    <span class="bll-step__text">{{ post.shortTitle }}</span>
                  </RouterLink>
                </li>
              </ol>
            </div>

            <div class="bll-scene">
              <img v-if="panel.image" :src="panel.image" class="bll-scene__image" alt="" loading="lazy" decoding="async" />
              <div class="bll-scene__shade" aria-hidden="true"></div>
              <div class="bll-stack">
                <RouterLink v-for="(post, index) in panel.articles" :key="post.id" :to="articlePath(post)"
                  class="bll-win" :style="{ '--index': index }" :aria-label="`Read ${post.title}`">
                  <div class="bll-win__head">
                    <span class="bll-win__brand"><i class="bll-dot" aria-hidden="true"></i>{{ post.category }}</span>
                    <span class="bll-tag">{{ post.readingTime }} min read</span>
                  </div>
                  <div class="bll-win__body">
                    <h4>{{ post.title }}</h4>
                  </div>
                  <time v-if="post.date" class="bll-win__date" :datetime="post.date">{{ post.date }}</time>
                </RouterLink>
              </div>
            </div>
          </article>
        </div>
        <div v-else class="bll__empty">
          <h3>No articles found</h3>
          <p>Try another keyword or category.</p>
          <button type="button" @click="clearFilters">Clear filters</button>
        </div>
        <nav v-if="totalPages > 1" class="bll__pagination" aria-label="Blog pagination">
          <button type="button" :disabled="page === 1" @click="go(page - 1)">Previous</button>
          <span>Page {{ page }} of {{ totalPages }}</span>
          <button type="button" :disabled="page === totalPages" @click="go(page + 1)">Next</button>
        </nav>
      </div>
    </div>
  </section>
</template>
