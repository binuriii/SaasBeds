<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { posts, articlePath } from '../BlogArticle/BlogArticleData.js'
import { topics, startHere, summaries, words } from './BlogHomeData.js'
import './BlogHome.css'

const PAGE = 9
const route = useRoute()
const router = useRouter()
const query = ref('')
const count = ref(PAGE)
const library = ref(null)

const topicNames = Object.keys(topics)
const byTopic = Object.fromEntries(topicNames.map(name => [name, posts.filter(p => p.category === name)]))
const starters = startHere.map(id => posts.find(p => p.id === id)).filter(Boolean)

// Mix the topics so the first cards are not all about one subject.
const mixed = []
for (let i = 0; mixed.length < posts.length && i < posts.length; i++) {
  topicNames.forEach(name => { if (byTopic[name][i]) mixed.push(byTopic[name][i]) })
}

const topic = computed(() => (topicNames.includes(route.query.category) ? route.query.category : ''))
const term = computed(() => query.value.trim().toLowerCase())
const hits = computed(() => {
  const list = topic.value ? byTopic[topic.value] : mixed
  if (!term.value) return list
  return list.filter(p =>
    `${p.title} ${p.description} ${p.keyword} ${summaries[p.id] || ''} ${p.category} ${topics[p.category]?.goal || ''}`
      .toLowerCase().includes(term.value))
})
const shown = computed(() => hits.value.slice(0, count.value))
const heading = computed(() => (term.value ? 'Search results' : topic.value ? topics[topic.value].goal : 'Good articles to read next'))

watch([topic, term], () => { count.value = PAGE })

function scrollToLibrary() {
  nextTick(() => library.value?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  }))
}
async function choose(name) {
  const next = { ...route.query }
  if (!name || name === topic.value) delete next.category
  else next.category = name
  await router.replace({ query: next })
  if (next.category) scrollToLibrary()
}
function reset() {
  query.value = ''
  choose('')
}
</script>

<template>
  <div class="bh">
    <section class="bh-hero">
      <div class="bh-wrap bh-hero__grid">
        <div class="bh-hero__copy">
          <h1>The hotel management blog in plain words</h1>
          <p class="bh-hero__lead">Short, simple articles that help you fill rooms, look after guests and run your property. No technical knowledge needed.</p>
          <form role="search" @submit.prevent="scrollToLibrary">
            <label for="bh-search">What do you need help with?</label>
            <div class="bh-search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M16.5 16.5 21 21" /></svg>
              <input id="bh-search" v-model="query" type="search" enterkeyhint="search" autocomplete="off" placeholder="Try: commission, menu, staff" />
              <button type="submit">Search</button>
            </div>
          </form>
        </div>
        <div class="bh-start">
          <h2>New here? Start with these</h2>
          <p>Read them in order.</p>
          <ol>
            <li v-for="(post, i) in starters" :key="post.id">
              <span class="bh-start__num" aria-hidden="true">{{ i + 1 }}</span>
              <RouterLink :to="articlePath(post)"><strong>{{ post.title }}</strong><span>{{ summaries[post.id] }}</span></RouterLink>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <section class="bh-wrap bh-topics" aria-labelledby="bh-topics">
      <h2 id="bh-topics">What would you like to do?</h2>
      <p>Choose one and we’ll show you the right articles.</p>
      <div class="bh-topics__grid">
        <button v-for="(t, name) in topics" :key="name" type="button" :style="{ background: t.tint }"
          :aria-pressed="topic === name" @click="choose(name)">
          <span class="bh-topics__icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path :d="t.icon" /></svg></span>
          <span><strong>{{ t.goal }}</strong><small>{{ name }}, {{ byTopic[name].length }} articles</small></span>
        </button>
      </div>
    </section>

    <section id="blog-library" ref="library" class="bh-wrap bh-library" aria-labelledby="bh-library">
      <div class="bh-library__head">
        <div>
          <h2 id="bh-library">{{ heading }}</h2>
          <p aria-live="polite">{{ hits.length ? `Showing ${shown.length} of ${hits.length} ${hits.length === 1 ? 'article' : 'articles'}` : 'No articles found' }}</p>
        </div>
        <button v-if="topic || term" type="button" class="bh-btn bh-btn--line" @click="reset">Show all topics</button>
      </div>
      <div v-if="shown.length" class="bh-cards">
        <RouterLink v-for="post in shown" :key="post.id" :to="articlePath(post)" class="bh-card">
          <span class="bh-card__art" :style="{ background: topics[post.category]?.tint }"><svg viewBox="0 0 24 24" aria-hidden="true"><path :d="topics[post.category]?.icon" /></svg></span>
          <span class="bh-card__meta">{{ post.category }}, {{ post.readingTime }} min read</span>
          <h3>{{ post.title }}</h3>
          <span class="bh-card__sum">{{ summaries[post.id] || post.description }}</span>
        </RouterLink>
      </div>
      <div v-else class="bh-empty">
        <strong>We couldn’t find an article with that word.</strong>
        <p>Try a simpler word like “booking”, “staff” or “menu”, or choose a topic above.</p>
      </div>
      <div v-if="hits.length > shown.length" class="bh-more">
        <button type="button" class="bh-btn" @click="count += PAGE">Show more articles</button>
      </div>
    </section>

    <section class="bh-all" aria-labelledby="bh-all">
      <div class="bh-wrap">
        <h2 id="bh-all">See every article</h2>
        <p>Open a topic to see its full list.</p>
        <div class="bh-all__grid">
          <details v-for="name in topicNames" :key="name">
            <summary>{{ topics[name].goal }}<span>{{ byTopic[name].length }}</span></summary>
            <ul><li v-for="post in byTopic[name]" :key="post.id"><RouterLink :to="articlePath(post)">{{ post.title }}</RouterLink></li></ul>
          </details>
        </div>
      </div>
    </section>

    <section class="bh-words" aria-labelledby="bh-words">
      <div class="bh-wrap bh-words__grid">
        <div>
          <h2 id="bh-words">Hotel words, made simple</h2>
          <p>You’ll see these short words in our articles. Here is what they mean.</p>
          <RouterLink to="/glossary/" class="bh-link">See the full hotel glossary</RouterLink>
        </div>
        <dl><div v-for="[word, meaning] in words" :key="word"><dt>{{ word }}</dt><dd>{{ meaning }}</dd></div></dl>
      </div>
    </section>
  </div>
</template>
