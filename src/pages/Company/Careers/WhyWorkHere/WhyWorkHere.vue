<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import {
  whyWorkHereIntro,
  whyWorkHereImages as images,
  whyWorkHereToasts as toasts,
  whyWorkHereValues as values,
  whyWorkHereBenefits as benefits
} from './WhyWorkHere.js'
import './WhyWorkHere.css'

const icons = {
  bell: 'M4 18h16M6 18a6 6 0 0 1 12 0M12 12V9M10 9h4',
  check: 'm5 12 5 5 9-10',
  team: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 19c0-6 12-6 12 0M16 5a3 3 0 0 1 0 6M18 15c2 .5 3 2 3 4',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2',
  book: 'M12 6c-2-2-5-2-9-1v13c4-1 7-1 9 1 2-2 5-2 9-1V5c-4-1-7-1-9 1v13',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19',
  heart: 'M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11Z'
}

const root = ref(null)
const visible = ref(false)
const ready = ref(false)

let observer
onMounted(() => {
  if (!root.value) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    visible.value = true
    return
  }
  ready.value = true
  observer = new IntersectionObserver(([entry]) => { visible.value = entry.isIntersecting }, { threshold: 0.08 })
  observer.observe(root.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <CurvedSection tone="white">
    <div ref="root" class="ww" :class="{ 'ww--js': ready, 'ww--visible': visible }">
      <header class="ww__heading ww__reveal">
        <h2 id="why-work-here-title">{{ whyWorkHereIntro.title }}</h2>
        <p class="lead">{{ whyWorkHereIntro.description }}</p>
      </header>

      <div class="ww__grid" role="region" aria-labelledby="why-work-here-title">
        <figure class="ww__photo ww__photo--main ww__reveal" style="--i:0">
          <img v-if="images.main" :src="images.main" :alt="images.mainAlt" loading="lazy" decoding="async" />
          <div class="ww__toast" aria-hidden="true">
            <span v-for="(text, i) in toasts.main" :key="text" :style="{ '--n': i }">{{ text }}</span>
          </div>
        </figure>

        <article class="ww__values ww__reveal" style="--i:1">
          <div class="ww__ui">
            <h3 class="ww__ui-title">{{ values.title }}</h3>
            <div v-for="(item, i) in values.items" :key="item.title" class="ww__value" :style="{ '--n': i }">
              <svg :class="['ww__icon', `ww__icon--${item.icon}`]" viewBox="0 0 24 24" aria-hidden="true"><path :d="icons[item.icon]" pathLength="1" /></svg>
              <span class="ww__label">{{ item.title }}</span>
              <span class="ww__caption">{{ item.text }}</span>
            </div>
          </div>
        </article>

        <figure class="ww__photo ww__photo--side ww__reveal" style="--i:2">
          <img v-if="images.side" :src="images.side" :alt="images.sideAlt" loading="lazy" decoding="async" />
          <div class="ww__toast" aria-hidden="true">
            <span v-for="(text, i) in toasts.side" :key="text" :style="{ '--n': i }">{{ text }}</span>
          </div>
        </figure>

        <article class="ww__benefits ww__reveal" style="--i:3">
          <div class="ww__benefits-copy">
            <h3>{{ benefits.title }}</h3>
            <p>{{ benefits.text }}</p>
          </div>

          <div class="ww__ui ww__ui--list">
            <h4 class="ww__ui-title">{{ benefits.cardTitle }}</h4>
            <ul class="ww__list">
              <li v-for="(item, i) in benefits.items" :key="item.title" :style="{ '--n': i }">
                <svg :class="['ww__icon', `ww__icon--${item.icon}`]" viewBox="0 0 24 24" aria-hidden="true"><path :d="icons[item.icon]" pathLength="1" /></svg>
                {{ item.title }}
              </li>
            </ul>
            <a v-if="benefits.cta" class="ww__cta" :href="benefits.href">{{ benefits.cta }}</a>
          </div>
        </article>
      </div>
    </div>
  </CurvedSection>
</template>