<script setup>
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'
import { heading, stories, carouselSettings } from './CustomerStoryCardsData.js'
import './CustomerStoryCards.css'

const root = ref(null)
const active = ref(0)
const visible = ref(false)
const paused = ref(false)
const hovering = ref(false)
const focused = ref(false)
const reduced = ref(false)
const pageVisible = ref(true)
const direction = ref('next')
const count = stories.length
let timer, observer, media, unlockTimer
let locked = false
const mod = n => (n % count + count) % count
const featured = computed(() => count ? stories[active.value] : null)
// Unique cards only, even when fewer than five stories have been approved.
const sideStories = computed(() => count ? [1, 2, -2, -1]
  .map(offset => stories[mod(active.value + offset)])
  .filter((story, index, list) => story !== featured.value && list.indexOf(story) === index) : [])
const left = computed(() => sideStories.value.slice(0, 2))
const right = computed(() => sideStories.value.slice(2, 4))
const canPlay = computed(() => count > 1 && visible.value && pageVisible.value && !paused.value && !hovering.value && !focused.value && !reduced.value)
const initials = name => name.split(/\s+/).map(word => word[0]).slice(0, 2).join('')
const path = story => ({ name: 'customer-story-detail', params: { hotel: story.slug } })
const descriptor = story => [story.location, story.type].filter(Boolean).join(' · ') || (story.approved ? 'Customer story' : 'Draft profile')
const excerpt = story => story.quote?.text || story.challenge || (story.approved ? 'Explore this property’s customer story.' : (story.previewFocus ? `Planned story topic: ${story.previewFocus}` : 'Customer story details are awaiting approval.'))

function stop() { if (timer) clearInterval(timer); timer = undefined }
function sync() { stop(); if (canPlay.value) timer = setInterval(() => move(1, false), carouselSettings.interval) }
function move(delta, manual = true) {
  if (count < 2 || locked) return
  if (!reduced.value) {
    locked = true
    unlockTimer = setTimeout(() => { locked = false }, carouselSettings.transition + 650)
  }
  direction.value = delta > 0 ? 'next' : 'prev'
  active.value = mod(active.value + delta)
  if (manual) sync()
}
function setHover(value) { hovering.value = value; sync() }
function setFocus(value) { focused.value = value; sync() }
function onFocusOut(event) { if (!root.value?.contains(event.relatedTarget)) setFocus(false) }
function togglePause() { paused.value = !paused.value; sync() }
function onVisibility() { pageVisible.value = !document.hidden; sync() }
function onMotion() { reduced.value = media.matches; sync() }
function onKey(event) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1)
  }
}
onMounted(() => {
  media = window.matchMedia('(prefers-reduced-motion: reduce)')
  onMotion()
  if (media.addEventListener) media.addEventListener('change', onMotion)
  else media.addListener?.(onMotion)
  document.addEventListener('visibilitychange', onVisibility)
  onVisibility()
  if (root.value && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(([entry]) => {
      visible.value = entry.isIntersecting; sync()
    }, { threshold: 0.12 })
    observer.observe(root.value)
    root.value.classList.add('csc--observed')
  } else { visible.value = true; sync() }
})
onBeforeUnmount(() => {
  stop(); clearTimeout(unlockTimer); observer?.disconnect()
  document.removeEventListener('visibilitychange', onVisibility)
  if (media?.removeEventListener) media.removeEventListener('change', onMotion)
  else media?.removeListener?.(onMotion)
})
</script>

<template>
  <div class="csc-shell">
  <section id="customer-stories" class="section csc" aria-labelledby="csc-title">
    <div class="container">
      <div ref="root" class="csc__inner" :class="{'csc--visible': visible, 'csc--reverse': direction === 'prev'}" @mouseenter="setHover(true)" @mouseleave="setHover(false)" @focusin="setFocus(true)" @focusout="onFocusOut" @keydown="onKey">
        <header class="csc__header">
          <div><span class="csc__eyebrow">{{ heading.eyebrow }}</span><h2 id="csc-title">{{ heading.title }}</h2></div>
          <p class="lead">{{ heading.description }}</p>
        </header>

        <template v-if="featured">
          <div class="csc__grid" :class="{'csc__grid--few': count < 5, 'csc__grid--single': count === 1}">
            <!-- Left column: two small story cards. -->
            <div v-if="left.length" class="csc__side csc__side--left">
              <div v-for="(story, i) in left" :key="i" class="csc__slot" :style="{'--delay': `${120 + i * 140}ms`}">
                <Transition name="csc-swap" mode="out-in">
                  <RouterLink :key="story.slug" :to="path(story)" class="csc__small">
                    <span v-if="story.quote?.text" class="csc__quote-mark" aria-hidden="true">“</span>
                    <span v-else class="csc__property-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 27V10l11-5 11 5v17M3 27h26M13 27v-6h6v6M10 13h3m6 0h3m-12 4h3m6 0h3"/></svg></span>
                    <p class="csc__excerpt">{{ excerpt(story) }}</p>
                    <div class="csc__identity"><span class="csc__avatar"><img v-if="story.logo || (!story.approved && story.previewPortrait)" :src="story.logo || story.previewPortrait" alt="" :class="{ 'csc__avatar-photo': !story.logo }"/><span v-else>{{ initials(story.name) }}</span></span><div><strong>{{ story.name }}</strong><small>{{ story.quote?.attribution || descriptor(story) }}</small></div><span class="csc__mini-link">{{ story.approved ? 'Read' : 'Preview' }}</span></div>
                  </RouterLink>
                </Transition>
              </div>
            </div>

            <!-- Centre: large photograph, or a neutral monogram until an approved photo exists. -->
            <div class="csc__center">
              <div class="csc__featured-slot">
                <Transition name="csc-feature" mode="out-in">
                  <RouterLink :key="featured.slug" :to="path(featured)" class="csc__featured" :class="`csc__featured--${featured.theme || 'blue'}`">
                    <img v-if="featured.portrait || featured.cover || (!featured.approved && featured.previewPortrait)" class="csc__cover" :class="{ 'csc__cover--portrait': featured.portrait || (!featured.approved && !featured.cover && featured.previewPortrait) }" :src="featured.portrait || featured.cover || featured.previewPortrait" :alt="featured.portrait || featured.cover ? 'Approved customer story photograph' : 'AI-generated illustrative hospitality portrait'" decoding="async"/>
                    <div v-else class="csc__art" aria-hidden="true"><i></i><i></i><i></i><span>{{ initials(featured.name) }}</span></div>
                    <div class="csc__shade"></div>
                    <span class="csc__featured-label">{{ featured.approved ? 'Featured story' : 'Draft · illustrative portrait' }}</span>
                    <div class="csc__featured-content">
                      <span v-if="featured.result" class="csc__result"><strong>{{ featured.result.value }}</strong> {{ featured.result.label }}</span>
                      <p v-if="featured.quote?.text" class="csc__featured-quote">“{{ featured.quote.text }}”</p>
                      <p v-else class="csc__featured-quote">{{ excerpt(featured) }}</p>
                      <div class="csc__featured-identity"><span class="csc__avatar"><img v-if="featured.logo || (!featured.approved && featured.previewPortrait)" :src="featured.logo || featured.previewPortrait" alt="" :class="{ 'csc__avatar-photo': !featured.logo }"/><span v-else>{{ initials(featured.name) }}</span></span><div><h3>{{ featured.name }}</h3><small>{{ featured.quote?.attribution || descriptor(featured) }}</small></div></div>
                      <span class="csc__featured-link">{{ featured.approved ? 'Read customer story' : 'Preview story' }}</span>
                    </div>
                  </RouterLink>
                </Transition>
              </div>
              <div v-if="count > 1" class="csc__controls" aria-label="Customer story carousel controls">
                <button type="button" class="csc__control" aria-label="Previous story" @click="move(-1)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14 6-6 6 6 6"/></svg></button>
                <div class="csc__track" aria-hidden="true"><span :style="{'width': `${100 / count}%`, 'transform': `translateX(${active * 100}%)`}"></span></div>
                <button type="button" class="csc__control csc__control--next" aria-label="Next story" @click="move(1)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m10 6 6 6-6 6"/></svg></button>
              </div>
            </div>

            <!-- Right column: remaining unique stories. -->
            <div v-if="right.length" class="csc__side csc__side--right">
              <div v-for="(story, i) in right" :key="i" class="csc__slot" :style="{'--delay': `${400 + i * 140}ms`}">
                <Transition name="csc-swap" mode="out-in">
                  <RouterLink :key="story.slug" :to="path(story)" class="csc__small">
                    <span v-if="story.quote?.text" class="csc__quote-mark" aria-hidden="true">“</span>
                    <span v-else class="csc__property-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 27V10l11-5 11 5v17M3 27h26M13 27v-6h6v6M10 13h3m6 0h3m-12 4h3m6 0h3"/></svg></span>
                    <p class="csc__excerpt">{{ excerpt(story) }}</p>
                    <div class="csc__identity"><span class="csc__avatar"><img v-if="story.logo || (!story.approved && story.previewPortrait)" :src="story.logo || story.previewPortrait" alt="" :class="{ 'csc__avatar-photo': !story.logo }"/><span v-else>{{ initials(story.name) }}</span></span><div><strong>{{ story.name }}</strong><small>{{ story.quote?.attribution || descriptor(story) }}</small></div><span class="csc__mini-link">{{ story.approved ? 'Read' : 'Preview' }}</span></div>
                  </RouterLink>
                </Transition>
              </div>
            </div>
          </div>
          <footer class="csc__footer"><span v-if="count > 1" :aria-live="paused || focused ? 'polite' : 'off'">Story {{ active + 1 }} of {{ count }}</span><button v-if="count > 1 && !reduced" type="button" class="csc__pause" @click="togglePause">{{ paused ? 'Play motion' : 'Pause motion' }}</button><span v-if="stories.some(s => !s.approved)" class="csc__draft-note">Draft profiles · AI-generated illustrative photos · customer approval pending</span></footer>
        </template>
        <div v-else class="cst-empty">Customer stories are being prepared. Check back for approved case studies.</div>
      </div>
    </div>
  </section>
  </div>
</template>
