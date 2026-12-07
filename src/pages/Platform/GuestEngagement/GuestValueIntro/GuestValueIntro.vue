<script setup>
import { ref } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { useGuestReveal } from '../components/useGuestReveal.js'
import { useGuestMotion } from '../components/useGuestMotion.js'
import { intro, returnStay, returnSlides, images, fallbackPhoto } from './GuestValueIntroData.js'
import './GuestValueIntro.css'
const root = ref(null)
const active = ref(0)
const paused = ref(false)
useGuestReveal(root)
const reduced = useGuestMotion(root, paused, {
  returnStay: { ms: 4200, run: () => { active.value = (active.value + 1) % returnSlides.length } }
})
</script>
<template>
  <CurvedSection tone="white">
    <div ref="root" class="ge-intro gei-editorial" :class="{'ge--paused': paused || reduced}" aria-labelledby="gei-title">
      <div class="gei-grid">
        <article class="gei-card gei-theme" data-ge-reveal>
          <div class="gei-collage">
            <div class="gei-collage-copy">
              <p class="lead">{{ intro.description }}</p>
              <figure class="gei-photo gei-photo--small"><img :src="images.detail.src" :alt="images.detail.alt" loading="lazy" decoding="async" @error="fallbackPhoto($event,images.detail.fallback)" /></figure>
            </div>
            <figure class="gei-photo gei-photo--large"><img :src="images.feature.src" :alt="images.feature.alt" loading="lazy" decoding="async" @error="fallbackPhoto($event,images.feature.fallback)" /></figure>
          </div>
          <div class="gei-copy"><span class="gei-label">{{ intro.label }}</span><h2 id="gei-title">{{ intro.title }}</h2><p class="gei-theme-note">{{ intro.note }}</p></div>
        </article>
        <article class="gei-card gei-book" data-ge-reveal data-ge-motion="returnStay">
          <div class="gei-return-photo">
            <div v-for="(slide, i) in returnSlides" :key="slide.id" class="gei-slide" :class="{'is-active': active === i}" :aria-hidden="active !== i">
              <img :src="slide.image.src" :alt="slide.image.alt" loading="lazy" decoding="async" @error="fallbackPhoto($event, slide.image.fallback)" />
            </div>
          </div>
          <!-- Independent transparent foreground, never used as the circular photo. -->
          <div class="gei-resort-scene" aria-hidden="true">
            <img class="gei-resort-image" :src="images.resort.src" alt="" loading="lazy" decoding="async" />
          </div>
          <button v-if="!reduced" type="button" class="gei-pause" :aria-pressed="paused" :aria-label="paused ? 'Resume photo slideshow' : 'Pause photo slideshow'" @click="paused = !paused">
            <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path v-if="paused" d="M7 4l9 6-9 6z"/><path v-else d="M5 4h3v12H5zm7 0h3v12h-3z"/></svg>
          </button>
          <div class="gei-book-content">
            <div class="gei-book-top"><span class="gei-label">{{ returnStay.label }}</span><h3>{{ returnStay.title }}</h3></div>
            <p>{{ returnStay.description }}</p>
            <div class="gei-book-bottom"><span class="gei-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.8 8.6c0 4.5-8.8 10-8.8 10s-8.8-5.5-8.8-10A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.8 2.2Z" stroke-linejoin="round"/></svg></span><ul class="gei-pills"><li v-for="(slide, i) in returnSlides" :key="slide.id" :class="{'is-active': active === i}"><button type="button" :aria-pressed="active === i" @click="active = i">{{ slide.label }}</button></li></ul></div>
          </div>
        </article>
      </div>
    </div>
  </CurvedSection>
</template>
