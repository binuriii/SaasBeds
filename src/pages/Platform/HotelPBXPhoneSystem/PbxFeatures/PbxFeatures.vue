<script setup>
import { ref, computed } from 'vue'
import { usePbxReveal } from '../components/usePbxReveal.js'
import { usePbxMotion } from '../components/usePbxMotion.js'
import { fallbackPhoto } from '../PbxValueIntro/PbxValueIntroData.js'
import { heading, profiles, repeat, history, notifications, offers } from './PbxFeaturesData.js'
import './PbxFeatures.css'
const root = ref(null), paused = ref(false)
const person = ref(0), repeatIndex = ref(0), stay = ref(0), email = ref(0), offer = ref(0)
const emailStep = ref(0)
const current = computed(() => profiles.people[person.value])
const next = (state, length) => { state.value = (state.value + 1) % length }
usePbxReveal(root)
const reduced = usePbxMotion(root, paused, {
  profiles:{ms:4200,run:()=>next(person,profiles.people.length)},
  repeat:{ms:3200,run:()=>next(repeatIndex,repeat.items.length)},
  history:{ms:3600,run:()=>next(stay,history.items.length)},
  notifications:{ms:1700,run:()=>{ next(emailStep,notifications.steps.length); if(emailStep.value===0) next(email,notifications.items.length) }},
  offers:{ms:4800,run:()=>next(offer,offers.items.length)}
})
</script>
<template>
<section class="section pbxf-section" aria-labelledby="pbxf-title"><div class="container"><div ref="root" class="pbxf" :class="{'pbx--paused':paused || reduced}">
  <header class="pbxf-heading" data-pbx-reveal><h2 id="pbxf-title">{{ heading.title }}</h2><p class="lead">{{ heading.description }}</p></header>
  <div class="pbxf-toolbar"><button v-if="!reduced" type="button" class="pbxf-pause" :aria-pressed="paused" @click="paused=!paused">{{ paused ? 'Resume motion' : 'Pause motion' }}</button></div>
  <div class="pbxf-grid">
    <article class="pbxf-card pbxf-profiles" data-pbx-reveal data-pbx-motion="profiles">
      <div class="pbxf-head"><h3>{{ profiles.title }}</h3><p>{{ profiles.description }}</p></div>
      <div class="pbxf-body">
        <div class="pbxf-tabs" aria-label="Example call destinations"><button v-for="(p,i) in profiles.people" :key="p.name" :class="{'is-active':person===i}" :aria-pressed="person===i" type="button" @click="person=i"><span class="pbxf-avatar" :style="{background:p.tone}">{{ p.initials }}</span>{{ p.name.split(' ')[0] }}</button></div>
        <div class="pbxf-panel pbxf-profile">
          <Transition name="pbxf-swap" mode="out-in"><div :key="current.name" class="pbxf-profile-inner"><div class="pbxf-profile-top"><span class="pbxf-avatar pbxf-avatar--large" :style="{background:current.tone}">{{ current.initials }}</span><div><strong>{{ current.name }}</strong><small>{{ current.email }}</small></div><span class="pbxf-tag">Call route</span></div><div class="pbxf-profile-stats"><div><small>Route number</small><strong class="pbxf-stay-count">{{ current.stays }}</strong></div><div><small>Extension</small><strong>{{ current.last }}</strong></div></div></div></Transition>
          <div class="pbxf-meter" aria-hidden="true"><i v-for="n in 3" :key="n" :class="{'is-filled':n<=current.stays}"></i></div>
        </div>
      </div><span class="pbxf-note">Example call destinations · No live calls</span>
    </article>
    <article class="pbxf-card pbxf-repeat" data-pbx-reveal data-pbx-motion="repeat">
      <div class="pbxf-head"><h3>{{ repeat.title }}</h3><p>{{ repeat.description }}</p></div>
      <div class="pbxf-body"><div class="pbxf-panel pbxf-ranking"><div class="pbxf-panel-top"><span>Extension directory</span><span>Example report</span></div><button v-for="(p,i) in repeat.items" :key="p.name" :class="{'is-selected':repeatIndex===i}" :aria-pressed="repeatIndex===i" type="button" @click="repeatIndex=i"><span class="pbxf-rank">0{{i+1}}</span><span class="pbxf-rank-body"><strong>{{ p.name }}</strong><span class="pbxf-track"><i :key="repeatIndex===i ? 'active-'+i : 'idle-'+i" :class="{'is-current':repeatIndex===i}" :style="{'--width':(p.count/12*100)+'%','--i':i}"></i></span></span><b>{{ p.extension }}</b></button></div><div class="pbxf-summary"><span class="pbxf-round" aria-hidden="true">↻</span><div><strong>Rooms and departments</strong><small>Example extension groups</small></div></div></div>
      <span class="pbxf-note">Illustrative report data</span>
    </article>
    <article class="pbxf-card pbxf-history" data-pbx-reveal data-pbx-motion="history">
      <div class="pbxf-head"><h3>{{ history.title }}</h3><p>{{ history.description }}</p></div>
      <div class="pbxf-body"><div class="pbxf-panel pbxf-timeline"><span class="pbxf-panel-label">Example call activity</span><button v-for="(item,i) in history.items" :key="item.date" type="button" :aria-pressed="stay===i" :class="{'is-selected':stay===i}" @click="stay=i"><span class="pbxf-timeline-dot" aria-hidden="true"><i :key="stay===i ? 'active' : 'idle'"></i></span><span><small>{{ item.date }}</small><strong>{{ item.name }}</strong></span><b>{{ item.nights }}</b></button></div></div>
      <span class="pbxf-note">Illustrative call activity · Not live</span>
    </article>
    <article class="pbxf-card pbxf-email" data-pbx-reveal data-pbx-motion="notifications">
      <div class="pbxf-head"><h3>{{ notifications.title }}</h3><p>{{ notifications.description }}</p></div>
      <div class="pbxf-body"><div class="pbxf-mail-motion" :class="'pbxf-mail-phase-'+emailStep" aria-hidden="true"><span class="pbxf-mail-orbit"></span><span class="pbxf-mail-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z" stroke-linejoin="round"/></svg></span><span class="pbxf-mail-dot" :class="{'is-sent':emailStep===2}">✓</span></div><div class="pbxf-panel pbxf-mail-panel"><Transition name="pbxf-swap" mode="out-in"><div :key="email"><span class="pbxf-panel-label">Example call handling</span><strong>{{ notifications.items[email].label }}</strong><small>{{ notifications.items[email].recipient }}</small><p>{{ notifications.items[email].text }}</p></div></Transition></div><div class="pbxf-mini-flow"><span v-for="(step,i) in notifications.steps" :key="step" :class="{'is-active':emailStep===i,'is-done':emailStep>i}"><i aria-hidden="true"></i>{{ step }}</span></div></div>
      <span class="pbxf-note">Voicemail · Call forwarding</span>
    </article>
    <article class="pbxf-card pbxf-offers" data-pbx-reveal data-pbx-motion="offers">
      <div class="pbxf-head"><h3>{{ offers.title }}</h3><p>{{ offers.description }}</p></div>
      <div class="pbxf-body"><div class="pbxf-offer-image"><div v-for="(item,i) in offers.items" :key="item.name" class="pbxf-offer-slide" :class="{'is-active':offer===i}" :aria-hidden="offer!==i"><img :src="item.image.src" :alt="item.image.alt" @error="fallbackPhoto($event,item.image.fallback)" loading="lazy" decoding="async" /></div><span class="pbxf-offer-badge">3CX</span></div><div class="pbxf-offer-progress" aria-hidden="true"><i :key="offer"></i></div><div class="pbxf-panel pbxf-offer-copy"><Transition name="pbxf-swap" mode="out-in"><div :key="offer"><small>{{ offers.items[offer].label }}</small><strong>{{ offers.items[offer].name }}</strong></div></Transition><div class="pbxf-dots"><button v-for="(item,i) in offers.items" :key="item.name" type="button" :aria-label="item.name" :aria-pressed="offer===i" :class="{'is-active':offer===i}" @click="offer=i"></button></div></div></div><span class="pbxf-note">Confirm integration with SaaSBeds</span>
    </article>
  </div><p class="pbxf-demo">Illustrative PBX previews · Sample extension numbers, call records and statuses only</p>
</div></div></section>
</template>
