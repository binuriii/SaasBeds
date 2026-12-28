<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { updates } from './ProductUpdatesList.js'
import './ProductUpdatesList.css'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'

const entries = [...updates].sort((a, b) => b.date.localeCompare(a.date))
const formatDate = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

const root = ref(null)
let observer
onMounted(() => {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  root.value.classList.add('pu-bento--animated')
  observer = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('is-visible')
  }), { threshold: 0.12 })
  root.value.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el))
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <CurvedSection tone="white">
    <div id="updates" ref="root" class="pu-bento">
      <header class="pu-bento__head" data-reveal>
        <h2 id="pu-title">Latest releases</h2>
        <p class="lead">New features, improvements and fixes, newest first.</p>
      </header>

      <div class="pu-bento__grid">
        <article v-for="(item, i) in entries" :key="item.date + item.title" class="pu-bento__card" data-reveal>
          <div class="pu-bento__copy">
            <div class="pu-bento__meta">
              <time :datetime="item.date">{{ formatDate(item.date) }}</time>
              <span class="pu-bento__pill" :class="'pu-bento__pill--' + item.tag.toLowerCase()">{{ item.tag }}</span>
              <span class="pu-bento__chip">{{ item.module }}</span>
              <span v-if="item.sample" class="pu-bento__chip">Sample entry</span>
            </div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.summary }}</p>
            <a class="pu-bento__cta" :href="item.href">Read help article<span aria-hidden="true">→</span></a>
          </div>
          <div class="pu-bento__image">
            <img :src="item.image" :alt="item.title + ' screenshot'" :loading="i ? 'lazy' : 'eager'" />
          </div>
        </article>
      </div>
    </div>
  </CurvedSection>
</template>
