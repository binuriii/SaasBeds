<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { heading, cards } from './GlossaryFeatureRowsData.js'
import './GlossaryFeatureRows.css'
const root = ref(null), paused = ref(false), reduced = ref(false)
const route = useRoute()
let observer, media
const destination = card => ({path:route.path,hash:'#'+card.id})
const syncMotion = () => { reduced.value = media.matches }
onMounted(() => {
  media = window.matchMedia('(prefers-reduced-motion: reduce)'); syncMotion()
  if (media.addEventListener) media.addEventListener('change',syncMotion); else media.addListener(syncMotion)
  if (!root.value || !('IntersectionObserver' in window)) return
  root.value.classList.add('gfr--animated')
  observer = new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('is-visible',entry.isIntersecting)),{threshold:.12})
  root.value.querySelectorAll('[data-reveal]').forEach(el=>observer.observe(el))
})
onBeforeUnmount(()=>{observer?.disconnect(); if(media?.removeEventListener)media.removeEventListener('change',syncMotion);else media?.removeListener(syncMotion)})
</script>
<template>
  <section class="section gfr-section" aria-labelledby="gfr-title"><div class="container"><div ref="root" class="gfr" :class="{'gfr--paused':paused||reduced}">
    <header class="gfr__head" data-reveal><h2 id="gfr-title">{{ heading.title }}</h2><p class="lead">{{ heading.description }}</p></header>
    <div class="gfr__grid">
      <article class="gfr__card gfr__hero" data-reveal>
        <img class="gfr__hero-image" :src="cards[0].image" alt="" loading="lazy" decoding="async" />
        <div class="gfr__hero-shade" aria-hidden="true"></div>
        <header class="gfr__copy" style="--step:0"><span class="gfr__mini">01</span><h3>{{ cards[0].title }}</h3><p>{{ cards[0].copy }}</p></header>
        <div class="gfr__hero-foot" style="--step:3"><div class="gfr__tags"><span>Reservations</span><span>Rooms</span><span>Billing</span></div><RouterLink class="gfr__button" :to="destination(cards[0])">Explore PMS</RouterLink></div>
      </article>
      <article class="gfr__card gfr__status" data-reveal>
        <header class="gfr__copy" style="--step:0"><span class="gfr__mini">02</span><h3>{{ cards[1].title }}</h3><p>{{ cards[1].copy }}</p></header>
        <div class="gfr__tiles" aria-hidden="true"><span v-for="n in 20" :key="n" :style="{'--n':n}"></span></div>
        <div class="gfr__status-foot" style="--step:3"><div><span class="gfr__pill">OTA channels</span><p class="gfr__channels">{{ cards[1].channels.join(' · ') }}</p></div><div class="gfr__stat"><strong>3</strong><small>examples</small></div></div>
        <RouterLink class="gfr__link" :to="destination(cards[1])" style="--step:4">Read definition</RouterLink>
      </article>
      <article class="gfr__card gfr__small" data-reveal>
        <header class="gfr__copy" style="--step:0"><span class="gfr__mini">03</span><h3>{{ cards[2].title }}</h3><p>{{ cards[2].copy }}</p></header>
        <div class="gfr__formula" style="--step:1"><span>Room revenue</span><span>Rooms sold</span></div>
        <div class="gfr__big" style="--step:2"><strong>{{ cards[2].amount }}</strong><small>{{ cards[2].label }}</small></div>
        <RouterLink class="gfr__link" :to="destination(cards[2])" style="--step:3">Read definition</RouterLink>
      </article>
      <article class="gfr__card gfr__small" data-reveal>
        <header class="gfr__copy" style="--step:0"><span class="gfr__mini">04</span><h3>{{ cards[3].title }}</h3><p>{{ cards[3].copy }}</p></header>
        <div class="gfr__big gfr__occupancy" style="--step:1"><strong>{{ cards[3].amount }}</strong><small>Example occupancy</small></div>
        <div class="gfr__bars" role="img" aria-label="14 of 20 rooms sold"><span v-for="n in 20" :key="n" :class="{'is-sold':n<=14}" :style="{'--n':n}"></span></div>
        <div class="gfr__macro"><div v-for="(item,i) in cards[3].stats" :key="item.label" :style="{'--step':i+3}"><strong>{{ item.label }}</strong><small>{{ item.value }}</small></div></div>
        <RouterLink class="gfr__link" :to="destination(cards[3])" style="--step:6">Read definition</RouterLink>
      </article>
      <article class="gfr__card gfr__small" data-reveal>
        <header class="gfr__copy" style="--step:0"><span class="gfr__mini">05</span><h3>{{ cards[4].title }}</h3><p>{{ cards[4].copy }}</p></header>
        <div class="gfr__report" style="--step:1"><img :src="cards[4].image" alt="" loading="lazy" decoding="async" /></div>
        <div class="gfr__big gfr__report-value" style="--step:2"><strong>{{ cards[4].amount }}</strong><small>{{ cards[4].label }}</small></div>
        <RouterLink class="gfr__link" :to="destination(cards[4])" style="--step:3">Read definition</RouterLink>
      </article>
    </div>
    <footer class="gfr__foot"><span>Illustrative figures · Not live property data</span><button v-if="!reduced" type="button" :aria-pressed="paused" @click="paused=!paused">{{ paused?'Resume motion':'Pause motion' }}</button></footer>
  </div></div></section>
</template>
