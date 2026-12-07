<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { valueIntro, portrait, card } from './HrmValueIntroData.js'
import './HrmValueIntro.css'
const root = ref(null)
const visible = ref(false)
const ready = ref(false)
let observer
onMounted(() => {
  if (!root.value) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) { visible.value = true; return }
  ready.value = true
  observer = new IntersectionObserver(([entry]) => { visible.value = entry.isIntersecting }, { threshold: 0.08 })
  observer.observe(root.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>
<template>
  <CurvedSection tone="white">
    <div ref="root" class="hrv" :class="{'hrv--js': ready, 'hrv--visible': visible}">
      <div class="hrv__grid">
        <div class="hrv__left hrv-reveal">
          <div class="hrv__heading">
            <h2>{{ valueIntro.title }}</h2>
            <p class="lead">{{ valueIntro.description }}</p>
            <ul class="hrv__tags">
              <li v-for="(tag,index) in valueIntro.tags" :key="tag" class="hrv__tag" :style="{'--index':index}"><span class="hrv__tag-dot" aria-hidden="true"></span>{{ tag }}</li>
            </ul>
          </div>
        </div>
        <article class="hrv__portrait hrv-reveal">
          <img :src="portrait.image" :alt="portrait.alt" class="hrv__portrait-image" loading="lazy" decoding="async" />
          <div class="hrv__portrait-overlay"></div>
          <span class="hrv__badge" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span>
          <div class="hrv__portrait-top"><h3>{{ portrait.title }}</h3><p>{{ portrait.description }}</p></div>
          <ul class="hrv__pills hrv__pills--glass"><li v-for="item in portrait.pills" :key="item">{{ item }}</li></ul>
        </article>
        <article class="hrv__card hrv-reveal">
          <span class="hrv__card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M5 3h14v18H5zM9 8h6M9 12h6M9 16h3"/></svg></span>
          <div class="hrv__card-heading"><h3>{{ card.title }}</h3><p>{{ card.description }}</p></div>
          <div class="hrv__card-media"><img :src="card.image" :alt="card.alt" loading="lazy" decoding="async"/></div>
          <div class="hrv__decoration" aria-hidden="true"><svg viewBox="0 0 320 200" fill="none"><path v-for="n in 12" :key="n" :d="`M ${160-n*12} 210 Q ${160-n*18} ${110-n*12},160 ${30-n*8} Q ${160+n*18} ${110-n*12},${160+n*12} 210`" stroke="currentColor" stroke-width="2"/></svg></div>
          <ul class="hrv__pills"><li v-for="item in card.pills" :key="item">{{ item }}</li></ul>
        </article>
      </div>
    </div>
  </CurvedSection>
</template>
