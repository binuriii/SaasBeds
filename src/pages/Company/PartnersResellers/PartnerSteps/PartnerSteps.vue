<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { partnerStepsIntro, partnerSteps as steps } from './PartnerSteps.js'
import './PartnerSteps.css'

const root = ref(null)
const active = ref(3)

// Auto-advance only while visible; pause on hover/focus; respect reduced motion.
let observer, timer
let inView = false, paused = false, reduce = false
const stop = () => { clearInterval(timer); timer = null }
const start = () => {
  if (reduce || paused || !inView || timer) return
  timer = setInterval(() => { active.value = (active.value + 1) % steps.length }, 5500)
}
const select = i => { active.value = i; stop(); start() }
const pause = () => { paused = true; stop() }
const resume = () => { paused = false; start() }
const onKey = (e, i) => {
  const next = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
  if (!next) return
  e.preventDefault()
  const n = (i + next + steps.length) % steps.length
  select(n)
  root.value.querySelectorAll('[role="tab"]')[n]?.focus()
}

onMounted(() => {
  if (!root.value || !('IntersectionObserver' in window)) return
  reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!reduce) root.value.classList.add('pms-steps--animated')
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-in-view', entry.isIntersecting)
      if (entry.isIntersecting) entry.target.classList.add('is-visible')
      if (entry.target === root.value.querySelector('.pms-steps__stage')) {
        inView = entry.isIntersecting
        inView ? start() : stop()
      }
    })
  }, { threshold: 0.2 })
  root.value.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el))
})
onBeforeUnmount(() => { observer?.disconnect(); stop() })
</script>

<template>
  <section ref="root" class="pms-steps section" aria-labelledby="pms-steps-title">
    <div class="container">
      <header class="pms-steps__head" data-reveal>
        <h2 id="pms-steps-title">{{ partnerStepsIntro.title }}</h2>
        <p class="lead">{{ partnerStepsIntro.description }}</p>
      </header>

      <div class="pms-steps__stage" data-reveal @mouseenter="pause" @mouseleave="resume" @focusin="pause" @focusout="resume">
        <div class="pms-steps__list" role="tablist" aria-label="Partnership steps" aria-orientation="vertical">
          <div
            v-for="(step, i) in steps"
            :key="step.number"
            class="pms-steps__entry"
            :class="{ 'is-active': active === i }"
            @mouseenter="select(i)"
          >
            <button
              :id="`pms-step-tab-${i}`"
              class="pms-steps__item"
              role="tab"
              type="button"
              :aria-selected="active === i"
              aria-controls="pms-step-panel"
              :tabindex="active === i ? 0 : -1"
              @click="select(i)"
              @keydown="onKey($event, i)"
            >{{ step.title }}.</button>

            <div class="pms-steps__more">
              <p>{{ step.description }}</p>
            </div>

            <!-- tablet and mobile only: image after each paragraph -->
            <div class="pms-steps__card pms-steps__inline" :class="`pms-steps__card--${step.tone}`">
              <img v-if="step.image" class="pms-steps__image" :src="step.image" :alt="step.alt" loading="lazy" decoding="async" />
              <span class="pms-steps__dot" aria-hidden="true"></span>
              <span class="pms-steps__label">{{ step.label }}</span>
              <span class="pms-steps__number">{{ step.number }}</span>
            </div>
          </div>
        </div>

        <!-- desktop only -->
        <div id="pms-step-panel" class="pms-steps__panel" role="tabpanel" :aria-labelledby="`pms-step-tab-${active}`" aria-live="polite">
          <div class="pms-steps__card" :class="`pms-steps__card--${steps[active].tone}`">
            <img v-if="steps[active].image" :key="`img-${active}`" class="pms-steps__image" :src="steps[active].image" :alt="steps[active].alt" loading="lazy" decoding="async" />
            <span class="pms-steps__dot" aria-hidden="true"></span>
            <span class="pms-steps__label">{{ steps[active].label }}</span>
            <span :key="`num-${active}`" class="pms-steps__number">{{ steps[active].number }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>