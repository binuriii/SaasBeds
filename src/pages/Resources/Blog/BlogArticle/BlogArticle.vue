<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { posts, articlePath } from './BlogArticleData.js'
import { formatBlocks } from './formatBlocks.js'
import { topics, summaries } from '../BlogHome/BlogHomeData.js'
import './BlogArticle.css'

// The contents list starts closed on small screens, where it would push the article down.
const wide = window.matchMedia('(min-width: 961px)').matches
const route = useRoute()
const router = useRouter()
const post = computed(() => posts.find(p => p.slug === route.params.slug))
const topic = computed(() => topics[post.value?.category])
const blocks = computed(() => (post.value ? formatBlocks(post.value.blocks) : []))
const contents = computed(() => blocks.value.filter(b => b.type === 'h2'))
const related = computed(() => {
  const same = posts.filter(p => p.category === post.value?.category)
  const at = same.findIndex(p => p.id === post.value?.id)
  return [1, 2, 3].map(n => same[(at + n) % same.length]).filter(p => p && p.id !== post.value?.id)
})
// Some articles point to a page that is not built yet. Hide the link until it is.
const product = computed(() => {
  const href = post.value?.relatedHref
  if (!href || href === '/demo') return null
  const known = router.resolve(href).matched.some(r => !r.path.includes('pathMatch'))
  return known ? { href, label: post.value.relatedLabel } : null
})
</script>

<template>
  <div class="ba">
    <template v-if="post">
      <header class="ba-hero" :style="{ background: topic?.tint }">
        <div class="ba-wrap">
          <RouterLink class="ba-back" to="/blog/">Back to all articles</RouterLink>
          <div class="ba-hero__grid">
            <div>
              <h1>{{ post.title }}</h1>
              <p class="ba-lead">{{ post.description }}</p>
              <p class="ba-meta">
                <RouterLink :to="{ path: '/blog/', query: { category: post.category }, hash: '#blog-library' }">{{ post.category }}</RouterLink>
                <span>{{ post.readingTime }} min read</span>
              </p>
            </div>
            <div class="ba-art" aria-hidden="true"><svg viewBox="0 0 24 24"><path :d="topic?.icon" /></svg></div>
          </div>
        </div>
      </header>

      <div class="ba-wrap ba-main">
        <nav class="ba-toc" aria-label="In this article">
          <details :open="wide">
            <summary>In this article</summary>
            <ul><li v-for="h in contents" :key="h.id"><RouterLink :to="{ hash: `#${h.id}` }">{{ h.text }}</RouterLink></li></ul>
          </details>
        </nav>

        <article class="ba-body">
          <p v-if="!post.date" class="ba-draft">Editorial preview. Review source claims and examples before publishing.</p>
          <template v-for="(b, i) in blocks" :key="i">
            <h2 v-if="b.type === 'h2'" :id="b.id">{{ b.text }}</h2>
            <ol v-else-if="b.type === 'ol'"><li v-for="(t, n) in b.items" :key="n">{{ t }}</li></ol>
            <ul v-else-if="b.type === 'ul'"><li v-for="(t, n) in b.items" :key="n">{{ t }}</li></ul>
            <ul v-else-if="b.type === 'check'" class="ba-check"><li v-for="(t, n) in b.items" :key="n">{{ t }}</li></ul>
            <details v-else-if="b.type === 'qa'" class="ba-qa"><summary>{{ b.question }}</summary><p>{{ b.answer }}</p></details>
            <p v-else>{{ b.text }}</p>
          </template>
        </article>
      </div>

      <section class="ba-next" aria-labelledby="ba-next">
        <div class="ba-wrap">
          <h2 id="ba-next">Read next</h2>
          <div class="ba-next__grid">
            <RouterLink v-for="item in related" :key="item.id" :to="articlePath(item)">
              <strong>{{ item.title }}</strong><span>{{ summaries[item.id] || item.description }}</span>
            </RouterLink>
          </div>
        </div>
      </section>

      <section class="ba-cta">
        <div class="ba-wrap ba-cta__row">
          <div>
            <h2>Want to see how it works for your hotel?</h2>
            <p>We’ll show you SaaSBeds step by step and answer your questions.</p>
          </div>
          <div class="ba-cta__links">
            <RouterLink class="ba-cta__main" to="/book-a-demo/">Book a demo</RouterLink>
            <RouterLink v-if="product" class="ba-cta__more" :to="product.href">See {{ product.label }}</RouterLink>
          </div>
        </div>
      </section>
    </template>

    <div v-else class="ba-wrap ba-missing">
      <h1>We couldn’t find that article</h1>
      <p>It may have moved. You can find every article on the blog page.</p>
      <RouterLink class="ba-back" to="/blog/">See all articles</RouterLink>
    </div>
  </div>
</template>
