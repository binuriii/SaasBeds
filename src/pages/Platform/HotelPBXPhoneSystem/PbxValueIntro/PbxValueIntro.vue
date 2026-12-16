<script setup>
import { ref } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { usePbxReveal } from '../components/usePbxReveal.js'
import { usePbxMotion } from '../components/usePbxMotion.js'
import { intro, returnStay, returnSlides, images, fallbackPhoto } from './PbxValueIntroData.js'
import './PbxValueIntro.css'
const root = ref(null)
const active = ref(0)
const paused = ref(false)
usePbxReveal(root)
const reduced = usePbxMotion(root, paused, {
  returnStay: { ms: 4200, run: () => { active.value = (active.value + 1) % returnSlides.length } }
})
</script>
<template>
  <CurvedSection tone="white">
    <div ref="root" class="pbx-intro pbxi-editorial" :class="{'pbx--paused': paused || reduced}" aria-labelledby="pbxi-title">
      <div class="pbxi-grid">
        <article class="pbxi-card pbxi-theme" data-pbx-reveal>
          <div class="pbxi-collage">
            <div class="pbxi-collage-copy">
              <p class="lead">{{ intro.description }}</p>
              <figure class="pbxi-photo pbxi-photo--small"><img :src="images.detail.src" :alt="images.detail.alt" loading="lazy" decoding="async" @error="fallbackPhoto($event,images.detail.fallback)" /></figure>
            </div>
            <figure class="pbxi-photo pbxi-photo--large"><img :src="images.feature.src" :alt="images.feature.alt" loading="lazy" decoding="async" @error="fallbackPhoto($event,images.feature.fallback)" /></figure>
          </div>
          <div class="pbxi-copy"><span class="pbxi-label">{{ intro.label }}</span><h2 id="pbxi-title">{{ intro.title }}</h2><p class="pbxi-theme-note">{{ intro.note }}</p></div>
        </article>
        <article class="pbxi-card pbxi-book" data-pbx-reveal data-pbx-motion="returnStay">
          <div class="pbxi-return-photo">
            <div v-for="(slide, i) in returnSlides" :key="slide.id" class="pbxi-slide" :class="{'is-active': active === i}" :aria-hidden="active !== i">
              <img :src="slide.image.src" :alt="slide.image.alt" loading="lazy" decoding="async" @error="fallbackPhoto($event, slide.image.fallback)" />
            </div>
          </div>
          <!-- Independent transparent foreground, never used as the circular photo. -->
          <div class="pbxi-resort-scene" aria-hidden="true">
            <img class="pbxi-resort-image" :src="images.resort.src" alt="" loading="lazy" decoding="async" />
          </div>
          <button v-if="!reduced" type="button" class="pbxi-pause" :aria-pressed="paused" :aria-label="paused ? 'Resume photo slideshow' : 'Pause photo slideshow'" @click="paused = !paused">
            <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path v-if="paused" d="M7 4l9 6-9 6z"/><path v-else d="M5 4h3v12H5zm7 0h3v12h-3z"/></svg>
          </button>
          <div class="pbxi-book-content">
            <div class="pbxi-book-top"><span class="pbxi-label">{{ returnStay.label }}</span><h3>{{ returnStay.title }}</h3></div>
            <p>{{ returnStay.description }}</p>
            <div class="pbxi-book-bottom"><span class="pbxi-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z" stroke-linejoin="round"/></svg></span><ul class="pbxi-pills"><li v-for="(slide, i) in returnSlides" :key="slide.id" :class="{'is-active': active === i}"><button type="button" :aria-pressed="active === i" @click="active = i">{{ slide.label }}</button></li></ul></div>
          </div>
        </article>
      </div>
    </div>
  </CurvedSection>
</template>
