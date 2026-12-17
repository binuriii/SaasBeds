<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { buyer, handbook, images } from './GuidesShowcaseData.js'
import { guidePath } from '../GuideDetails/GuideDetailsData.js'
import './GuidesShowcase.css'
const root = ref(null)
let observer
onMounted(() => {
  if (!root.value || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  observer = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle('is-visible', e.isIntersecting)), { threshold: .08 })
  root.value.querySelectorAll('[data-guide-reveal]').forEach(el => observer.observe(el))
})
onBeforeUnmount(() => observer?.disconnect())
</script>
<template>
  <CurvedSection tone="white">
    <div id="guides-collection" ref="root" class="gds">
      <div class="gds__grid">
        <article class="gds__card gds__buyer" data-guide-reveal>
          <div class="gds__collage">
            <div class="gds__collage-copy"><p class="lead">{{ buyer.description }}</p><figure class="gds__photo gds__photo--small"><img :src="images.detail" alt="Hotel room" loading="lazy" /></figure></div>
            <figure class="gds__photo gds__photo--large"><img :src="images.feature" alt="Hotel exterior and pool" loading="lazy" /></figure>
          </div>
          <div class="gds__copy"><span class="gds__label">Free PDF guide</span><h2>{{ buyer.title }}</h2><p>Choose the right channel manager for your property.</p><RouterLink class="gds__button" :to="guidePath(buyer)">View guide</RouterLink></div>
        </article>
        <article class="gds__card gds__handbook" data-guide-reveal>
          <img :src="images.backdrop" class="gds__backdrop" alt="" loading="lazy" />
          <div class="gds__shade"></div>
          <figure class="gds__photo gds__orb"><img :src="images.topRight" alt="" loading="lazy" /></figure>
          <img :src="images.resort" class="gds__resort" alt="" loading="lazy" />
          <div class="gds__handbook-content">
            <div class="gds__top"><span class="gds__label">Free PDF handbook</span><h3>{{ handbook.title }}</h3></div>
            <p>{{ handbook.description }}</p>
            <div class="gds__bottom"><RouterLink class="gds__button gds__button--white" :to="guidePath(handbook)">View handbook</RouterLink><ul class="gds__pills"><li v-for="tag in handbook.tags" :key="tag">{{ tag }}</li></ul></div>
          </div>
        </article>
      </div>
    </div>
  </CurvedSection>
</template>
