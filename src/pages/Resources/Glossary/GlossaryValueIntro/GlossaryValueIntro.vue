<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { valueIntro, features } from './GlossaryValueIntroData.js'
import './GlossaryValueIntro.css'
const root = ref(null), visible = ref(false), ready = ref(false), activeIndex = ref(1)
const route = useRoute()
let observer
function toggleFeature(index) { activeIndex.value = activeIndex.value === index ? -1 : index }
onMounted(() => {
  if (!root.value) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) { visible.value = true; return }
  ready.value = true
  observer = new IntersectionObserver(([entry]) => { visible.value = entry.isIntersecting }, {threshold:.08})
  observer.observe(root.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>
<template>
  <CurvedSection tone="white">
    <div ref="root" class="glossary-value-intro" :class="{'glossary-value-intro--js':ready,'glossary-value-intro--visible':visible}">
      <div class="glossary-value-intro__grid">
        <div class="glossary-value-intro__left glossary-value-intro__reveal">
          <div class="glossary-value-intro__heading"><h2>{{ valueIntro.title }}</h2></div>
          <div class="glossary-value-intro__main-media"><img :src="valueIntro.image" :alt="valueIntro.alt" loading="lazy" decoding="async" /></div>
        </div>
        <div class="glossary-value-intro__right glossary-value-intro__reveal">
          <div class="glossary-value-intro__accordion">
            <article v-for="(feature,index) in features" :key="feature.id" class="glossary-value-intro__item" :class="{'glossary-value-intro__item--active':activeIndex===index}" :style="{'--glossary-value-intro-index':index}">
              <h3 class="glossary-value-intro__item-heading">
                <button type="button" class="glossary-value-intro__trigger" :id="`gvi-trigger-${feature.id}`" :aria-expanded="activeIndex===index" :aria-controls="`gvi-panel-${feature.id}`" @click="toggleFeature(index)">
                  <span class="glossary-value-intro__number">{{ feature.id }}.</span>
                  <span class="glossary-value-intro__item-title">{{ feature.title }}</span>
                  <span class="glossary-value-intro__arrow" aria-hidden="true"><span>{{ activeIndex===index ? '−' : '+' }}</span></span>
                </button>
              </h3>
              <div :id="`gvi-panel-${feature.id}`" class="glossary-value-intro__expand" role="region" :aria-labelledby="`gvi-trigger-${feature.id}`" :aria-hidden="activeIndex!==index" :inert="activeIndex!==index">
                <div class="glossary-value-intro__expand-inner"><div class="glossary-value-intro__detail">
                  <div class="glossary-value-intro__detail-content"><p>{{ feature.description }}</p><RouterLink :to="{path:route.path,hash:feature.hash}">Explore terms</RouterLink></div>
                  <div class="glossary-value-intro__detail-media"><img :src="feature.image" :alt="feature.alt" loading="lazy" decoding="async" /></div>
                </div></div>
              </div>
            </article>
          </div>
          <p class="glossary-value-intro__note">{{ valueIntro.note }}</p>
        </div>
      </div>
    </div>
  </CurvedSection>
</template>
