<script setup>
import { ref, computed } from 'vue'
import { useGuestReveal } from '../components/useGuestReveal.js'
import { useGuestMotion } from '../components/useGuestMotion.js'
import { fallbackPhoto } from '../GuestValueIntro/GuestValueIntroData.js'
import { heading, profiles, repeat, history, notifications, offers } from './GuestFeaturesData.js'
import './GuestFeatures.css'
const root = ref(null), paused = ref(false)
const person = ref(0), repeatIndex = ref(0), stay = ref(0), email = ref(0), offer = ref(0)
const emailStep = ref(0)
const current = computed(() => profiles.people[person.value])
const next = (state, length) => { state.value = (state.value + 1) % length }
useGuestReveal(root)
const reduced = useGuestMotion(root, paused, {
  profiles:{ms:4200,run:()=>next(person,profiles.people.length)},
  repeat:{ms:3200,run:()=>next(repeatIndex,repeat.items.length)},
  history:{ms:3600,run:()=>next(stay,history.items.length)},
  notifications:{ms:1700,run:()=>{ next(emailStep,notifications.steps.length); if(emailStep.value===0) next(email,notifications.items.length) }},
  offers:{ms:4800,run:()=>next(offer,offers.items.length)}
})
</script>
<template>
<section class="section gef-section" aria-labelledby="gef-title"><div class="container"><div ref="root" class="gef" :class="{'ge--paused':paused || reduced}">
  <header class="gef-heading" data-ge-reveal><h2 id="gef-title">{{ heading.title }}</h2><p class="lead">{{ heading.description }}</p></header>
  <div class="gef-toolbar"><button v-if="!reduced" type="button" class="gef-pause" :aria-pressed="paused" @click="paused=!paused">{{ paused ? 'Resume motion' : 'Pause motion' }}</button></div>
  <div class="gef-grid">
    <article class="gef-card gef-profiles" data-ge-reveal data-ge-motion="profiles">
      <div class="gef-head"><h3>{{ profiles.title }}</h3><p>{{ profiles.description }}</p></div>
      <div class="gef-body">
        <div class="gef-tabs" aria-label="Example guest profiles"><button v-for="(p,i) in profiles.people" :key="p.name" :class="{'is-active':person===i}" :aria-pressed="person===i" type="button" @click="person=i"><span class="gef-avatar" :style="{background:p.tone}">{{ p.initials }}</span>{{ p.name.split(' ')[0] }}</button></div>
        <div class="gef-panel gef-profile">
          <Transition name="gef-swap" mode="out-in"><div :key="current.name" class="gef-profile-inner"><div class="gef-profile-top"><span class="gef-avatar gef-avatar--large" :style="{background:current.tone}">{{ current.initials }}</span><div><strong>{{ current.name }}</strong><small>{{ current.email }}</small></div><span class="gef-tag">Guest record</span></div><div class="gef-profile-stats"><div><small>Total stays</small><strong class="gef-stay-count">{{ current.stays }}</strong></div><div><small>Last stay</small><strong>{{ current.last }}</strong></div></div></div></Transition>
          <div class="gef-meter" aria-hidden="true"><i v-for="n in 4" :key="n" :class="{'is-filled':n<=current.stays}"></i></div>
        </div>
      </div><span class="gef-note">Sample guest records · Contacts and stays</span>
    </article>
    <article class="gef-card gef-repeat" data-ge-reveal data-ge-motion="repeat">
      <div class="gef-head"><h3>{{ repeat.title }}</h3><p>{{ repeat.description }}</p></div>
      <div class="gef-body"><div class="gef-panel gef-ranking"><div class="gef-panel-top"><span>Returning guests</span><span>Example report</span></div><button v-for="(p,i) in repeat.items" :key="p.name" :class="{'is-selected':repeatIndex===i}" :aria-pressed="repeatIndex===i" type="button" @click="repeatIndex=i"><span class="gef-rank">0{{i+1}}</span><span class="gef-rank-body"><strong>{{ p.name }}</strong><span class="gef-track"><i :key="repeatIndex===i ? 'active-'+i : 'idle-'+i" :class="{'is-current':repeatIndex===i}" :style="{'--width':(p.count/4*100)+'%','--i':i}"></i></span></span><b>{{ p.count }} stays</b></button></div><div class="gef-summary"><span class="gef-round" aria-hidden="true">↻</span><div><strong>Recognise returning guests</strong><small>Repeat Guest report</small></div></div></div>
      <span class="gef-note">Illustrative report data</span>
    </article>
    <article class="gef-card gef-history" data-ge-reveal data-ge-motion="history">
      <div class="gef-head"><h3>{{ history.title }}</h3><p>{{ history.description }}</p></div>
      <div class="gef-body"><div class="gef-panel gef-timeline"><span class="gef-panel-label">Example stay history</span><button v-for="(item,i) in history.items" :key="item.date" type="button" :aria-pressed="stay===i" :class="{'is-selected':stay===i}" @click="stay=i"><span class="gef-timeline-dot" aria-hidden="true"><i :key="stay===i ? 'active' : 'idle'"></i></span><span><small>{{ item.date }}</small><strong>{{ item.name }}</strong></span><b>{{ item.nights }} nights</b></button></div></div>
      <span class="gef-note">Guest History report</span>
    </article>
    <article class="gef-card gef-email" data-ge-reveal data-ge-motion="notifications">
      <div class="gef-head"><h3>{{ notifications.title }}</h3><p>{{ notifications.description }}</p></div>
      <div class="gef-body"><div class="gef-mail-motion" :class="'gef-mail-phase-'+emailStep" aria-hidden="true"><span class="gef-mail-orbit"></span><span class="gef-mail-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6" stroke-linejoin="round"/></svg></span><span class="gef-mail-dot" :class="{'is-sent':emailStep===2}">✓</span></div><div class="gef-panel gef-mail-panel"><Transition name="gef-swap" mode="out-in"><div :key="email"><span class="gef-panel-label">Example email</span><strong>{{ notifications.items[email].label }}</strong><small>To: {{ notifications.items[email].recipient }}</small><p>{{ notifications.items[email].text }}</p></div></Transition></div><div class="gef-mini-flow"><span v-for="(step,i) in notifications.steps" :key="step" :class="{'is-active':emailStep===i,'is-done':emailStep>i}"><i aria-hidden="true"></i>{{ step }}</span></div></div>
      <span class="gef-note">Booking notifications · SMTP</span>
    </article>
    <article class="gef-card gef-offers" data-ge-reveal data-ge-motion="offers">
      <div class="gef-head"><h3>{{ offers.title }}</h3><p>{{ offers.description }}</p></div>
      <div class="gef-body"><div class="gef-offer-image"><div v-for="(item,i) in offers.items" :key="item.name" class="gef-offer-slide" :class="{'is-active':offer===i}" :aria-hidden="offer!==i"><img :src="item.image.src" :alt="item.image.alt" @error="fallbackPhoto($event,item.image.fallback)" loading="lazy" decoding="async" /></div><span class="gef-offer-badge">Book direct</span></div><div class="gef-offer-progress" aria-hidden="true"><i :key="offer"></i></div><div class="gef-panel gef-offer-copy"><Transition name="gef-swap" mode="out-in"><div :key="offer"><small>{{ offers.items[offer].label }}</small><strong>{{ offers.items[offer].name }}</strong></div></Transition><div class="gef-dots"><button v-for="(item,i) in offers.items" :key="item.name" type="button" :aria-label="item.name" :aria-pressed="offer===i" :class="{'is-active':offer===i}" @click="offer=i"></button></div></div></div><span class="gef-note">Illustrative offers · No campaign is sent</span>
    </article>
  </div><p class="gef-demo">Illustrative previews · Sample guest names, records, reports and offers only</p>
</div></div></section>
</template>
