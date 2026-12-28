<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { valueIntro, portrait, card } from './BlogFeaturedData.js'
import { articlePath } from '../BlogArticle/BlogArticleData.js'
import './BlogFeatured.css'

const root = ref(null)
const ready = ref(false)
const visible = ref(false)
const route = useRoute()
let observer

onMounted(() => {
  if (!root.value) return
  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    visible.value = true
    return
  }
  ready.value = true
  observer = new IntersectionObserver(([entry]) => {
    visible.value = entry.isIntersecting
  }, { threshold: 0.08 })
  observer.observe(root.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <CurvedSection tone="white">
    <div ref="root" class="blf" :class="{'blf--js': ready, 'blf--visible': visible}">
      <div class="blf__grid">
        <div class="blf__left blf-reveal">
          <div class="blf__heading">
            <h2>{{ valueIntro.title }}</h2>
            <p class="lead">{{ valueIntro.description }}</p>
            <ul class="blf__tags">
              <li v-for="(tag, index) in valueIntro.tags" :key="tag" class="blf__tag" :class="{'is-active': (route.query.category || valueIntro.tags[0]) === tag}" :style="{'--index': index}">
                <RouterLink :to="{path: '/blog', query: {category: tag}, hash: '#blog-library'}">
                  <span class="blf__tag-dot" aria-hidden="true"></span>{{ tag }}
                </RouterLink>
              </li>
            </ul>
          </div>
          <p class="blf__footnote">{{ valueIntro.footnote }}</p>
        </div>

        <RouterLink :to="articlePath(portrait)" class="blf__portrait blf-reveal" :aria-label="portrait.title">
          <img v-if="portrait.image" :src="portrait.image" alt="" class="blf__portrait-image" loading="lazy" decoding="async" />
          <div class="blf__portrait-overlay" aria-hidden="true"></div>
          <span class="blf__badge" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3L12 3z"/></svg>
          </span>
          <div class="blf__portrait-top">
            <h3>{{ portrait.displayTitle }}</h3>
            <p>{{ portrait.shortDescription }}</p>
          </div>
          <ul class="blf__pills blf__pills--glass">
            <li v-for="item in portrait.pills" :key="item">{{ item }}</li>
          </ul>
        </RouterLink>

        <RouterLink :to="articlePath(card)" class="blf__card blf-reveal" :aria-label="card.title">
          <span class="blf__card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5M4 19h16M8 15l4-4 3 3 5-7M16 7h4v4"/></svg>
          </span>
          <div class="blf__card-heading">
            <h3>{{ card.displayTitle }}</h3>
            <p>{{ card.shortDescription }}</p>
          </div>
          <div class="blf__card-media">
            <img v-if="card.image" :src="card.image" alt="" loading="lazy" decoding="async" />
          </div>
          <div class="blf__decoration" aria-hidden="true">
            <svg viewBox="0 0 320 200" fill="none">
              <path v-for="n in 12" :key="n" :d="`M ${160-n*12} 210 Q ${160-n*18} ${110-n*12},160 ${30-n*8} Q ${160+n*18} ${110-n*12},${160+n*12} 210`" stroke="currentColor" stroke-width="2" />
            </svg>
          </div>
          <ul class="blf__pills">
            <li v-for="item in card.pills" :key="item">{{ item }}</li>
          </ul>
        </RouterLink>
      </div>
    </div>
  </CurvedSection>
</template>
