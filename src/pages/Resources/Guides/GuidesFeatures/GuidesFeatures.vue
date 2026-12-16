<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'
import { heading, checklist, metrics, audiences, steps, actions, guideLinks } from './GuidesFeaturesData.js'
import { guidePath } from '../GuideDetails/GuideDetailsData.js'
import './GuidesFeatures.css'

const root = ref(null)
const paused = ref(false)
const reduced = ref(false)
const checked = ref(checklist.slice(0, 2))
const available = ref(20)
const sold = ref(14)
const rate = ref(18000)
const safeNumber = v => Number.isFinite(Number(v)) ? Math.max(0, Number(v)) : 0
const safeAvailable = computed(() => Math.floor(safeNumber(available.value)))
const safeSold = computed(() => Math.min(safeAvailable.value, Math.floor(safeNumber(sold.value))))
const safeRate = computed(() => safeNumber(rate.value))
const occupancy = computed(() => safeAvailable.value ? safeSold.value / safeAvailable.value : 0)
const progress = computed(() => checked.value.length / checklist.length * 100)
const money = n => 'LKR ' + Math.round(n).toLocaleString('en-LK')
const values = computed(() => ({
  occupancy: safeAvailable.value ? (occupancy.value * 100).toFixed(1) + '%' : '—',
  adr: safeSold.value ? money(safeRate.value) : '—',
  revpar: safeAvailable.value ? money(occupancy.value * safeRate.value) : '—'
}))
let observer, media
function syncMotion() { reduced.value = media.matches }
onMounted(() => {
  media = window.matchMedia('(prefers-reduced-motion: reduce)')
  syncMotion()
  if (media.addEventListener) media.addEventListener('change', syncMotion)
  else media.addListener(syncMotion)
  if (!root.value || !('IntersectionObserver' in window)) return
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting)
    })
  }, { threshold: 0.18 })
  root.value.querySelectorAll('[data-gf-reveal]').forEach(el => observer.observe(el))
})
onBeforeUnmount(() => {
  observer?.disconnect()
  if (media?.removeEventListener) media.removeEventListener('change', syncMotion)
  else media?.removeListener(syncMotion)
})
</script>

<template>
  <section class="section gdf-section" aria-labelledby="gdf-title">
    <div class="container">
      <div ref="root" class="gdf" :class="{'gdf--paused': paused || reduced}">
        <header class="gdf__heading">
          <h2 id="gdf-title">{{ heading.title }}</h2>
          <p class="lead">{{ heading.description }}</p>
        </header>
        <div class="gdf__grid">
          <!-- 01 · Interactive buyer's checklist -->
          <article class="gdf__card gdf__card--wide gdf__dark" data-gf-reveal>
            <header><h3 data-seq style="--at:0s">Compare channel managers</h3><p data-seq style="--at:.18s">Four things to check before you choose.</p></header>
            <div class="gdf__body">
              <div class="gdf__panel gdf__check-panel" data-seq style="--at:.36s">
                <div class="gdf__panel-head" data-seq style="--at:.52s"><strong>Buyer’s checklist</strong><span aria-live="polite">{{ checked.length }} / {{ checklist.length }}</span></div>
                <div class="gdf__progress" data-seq style="--at:.70s" role="progressbar" aria-label="Checklist completed" :aria-valuenow="progress" aria-valuemin="0" aria-valuemax="100"><i :style="{width: progress + '%'}"></i></div>
                <label v-for="(item,i) in checklist" :key="item" class="gdf__check" data-seq data-scan :class="{'is-checked': checked.includes(item)}" :style="{'--i':i,'--at': (0.92 + i * 0.26) + 's','--scan-at': (3.1 + i * 1.05) + 's'}">
                  <input v-model="checked" type="checkbox" :value="item" />
                  <span class="gdf__tick" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6" pathLength="1"/></svg></span>
                  <span>{{ item }}</span>
                </label>
                <div class="gdf__check-status" data-seq style="--at:2.00s"><span class="gdf__status-dot" aria-hidden="true"></span>{{ progress === 100 ? 'Checklist complete' : 'Compare before you choose' }}</div>
              </div>
            </div>
            <RouterLink class="gdf__link" data-seq style="--at:2.40s" :to="guidePath(guideLinks[0])">View buyer’s guide</RouterLink>
          </article>
          <!-- 02 · Real KPI calculation; no auto-changing inputs -->
          <article class="gdf__card gdf__card--wide gdf__blue" data-gf-reveal>
            <header><h3 data-seq style="--at:0s">Understand your KPIs</h3><p data-seq style="--at:.18s">Try a simple hotel performance example.</p></header>
            <div class="gdf__body">
              <div class="gdf__panel gdf__kpi-panel" data-seq style="--at:.36s">
                <div class="gdf__panel-head" data-seq style="--at:.52s"><strong>Daily performance</strong><span>Example</span></div>
                <div class="gdf__occupancy" data-seq data-scan style="--at:.76s;--scan-at:3.1s">
                  <div><small>Occupancy</small><strong>{{ values.occupancy }}</strong></div>
                  <svg class="gdf__ring" viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="29" fill="none" stroke="#e5edf4" stroke-width="8"/><circle class="gdf__ring-value" cx="38" cy="38" r="29" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" pathLength="100" :stroke-dasharray="occupancy * 100 + ' 100'" transform="rotate(-90 38 38)"/></svg>
                </div>
                <div class="gdf__inputs"><label data-seq data-scan style="--at:1.02s;--scan-at:4.15s">Available rooms<input v-model.number="available" type="number" min="1" step="1" /></label><label data-seq data-scan style="--at:1.28s;--scan-at:5.2s">Rooms sold<input v-model.number="sold" type="number" min="0" :max="safeAvailable" step="1" /></label><label data-seq data-scan style="--at:1.54s;--scan-at:6.25s">Average rate (LKR)<input v-model.number="rate" type="number" min="0" step="100" /></label></div>
                <p v-if="Number(sold)>safeAvailable" class="gdf__small" role="status">Rooms sold is capped at available rooms.</p>
                <div class="gdf__metrics" aria-live="polite"><div v-for="(metric,i) in metrics.filter(m => m.key !== 'occupancy')" :key="metric.key" data-seq data-scan :style="{'--at': (1.80 + i * .26) + 's', '--scan-at': (7.30 + i * 1.05) + 's'}"><small>{{ metric.label }}</small><strong :key="values[metric.key]">{{ values[metric.key] }}</strong></div></div>
              </div>
            </div>
            <RouterLink class="gdf__link" data-seq style="--at:2.40s" :to="guidePath(guideLinks[1])">View KPI handbook</RouterLink>
          </article>
          <!-- 03 · Animated team stack -->
          <article class="gdf__card gdf__pink" data-gf-reveal>
            <header><h3 data-seq style="--at:0s">Made for hoteliers</h3><p data-seq style="--at:.18s">Share practical knowledge with your team.</p></header>
            <div class="gdf__body">
              <div class="gdf__team" aria-hidden="true"><span v-for="(item,i) in audiences" :key="item.initials" class="gdf__avatar" data-seq :style="{'--i':i,'--avatar':item.color,'--at':(.40+i*.22)+'s'}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="3.3"/><path d="M5 20v-2a7 7 0 0 1 14 0v2" stroke-linecap="round"/></svg></span></div>
              <div class="gdf__panel gdf__team-panel" data-seq style="--at:1.02s"><div v-for="(item,i) in audiences" :key="item.title" class="gdf__row gdf__team-row" data-seq data-scan :style="{'--i':i,'--at':(1.22+i*.28)+'s','--scan-at':(3.1+i*1.05)+'s'}"><span class="gdf__initials" :style="{background:item.color}" aria-hidden="true">{{ item.initials }}</span><span>{{ item.title }}</span><span class="gdf__mini-check" aria-hidden="true">✓</span></div></div>
            </div>
            <span class="gdf__note" data-seq style="--at:2.20s">Hotels · Resorts · Villas</span>
          </article>
          <!-- 04 · Orbiting document and sequenced download steps -->
          <article class="gdf__card gdf__lime" data-gf-reveal>
            <header><h3 data-seq style="--at:0s">Free downloads</h3><p data-seq style="--at:.18s">Three simple steps.</p></header>
            <div class="gdf__body">
              <div class="gdf__orbit" data-seq style="--at:.38s" aria-hidden="true"><svg viewBox="0 0 180 120"><circle cx="90" cy="60" r="49" fill="none" stroke="#26310d" stroke-opacity=".22" stroke-dasharray="3 5"/><g class="gdf__orbit-dots"><circle cx="41" cy="60" r="4" fill="white"/><circle cx="139" cy="60" r="5" fill="#153c94"/></g></svg><div class="gdf__document"><svg viewBox="0 0 28 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M6 2h11l5 6v22H6zM17 2v7h5M10 15h8M10 19h8M10 23h5"/></svg><b>PDF</b></div></div>
              <div class="gdf__panel gdf__steps" data-seq style="--at:.78s"><div v-for="(step,i) in steps" :key="step" class="gdf__row gdf__step" data-seq data-scan :style="{'--i':i,'--at':(1.02+i*.30)+'s','--scan-at':(3.1+i*1.05)+'s'}"><span class="gdf__number">{{ String(i+1).padStart(2,'0') }}</span>{{ step }}</div></div>
            </div>
            <a class="gdf__link" data-seq style="--at:2.40s" href="#guides-collection">Choose your guide</a>
          </article>
          <!-- 05 · Connected action plan -->
          <article class="gdf__card gdf__green" data-gf-reveal>
            <header><h3 data-seq style="--at:0s">Put ideas into action</h3><p data-seq style="--at:.18s">Need help applying the guide?</p></header>
            <div class="gdf__body">
              <div class="gdf__panel gdf__action-panel" data-seq style="--at:.36s"><div class="gdf__panel-head" data-seq style="--at:.52s"><strong>Action plan</strong><span class="gdf__status-dot" aria-hidden="true"></span></div><div class="gdf__timeline"><div v-for="(item,i) in actions" :key="item" class="gdf__row gdf__action-row" data-seq data-scan :style="{'--i':i,'--at':(.80+i*.32)+'s','--scan-at':(3.1+i*1.05)+'s'}"><span class="gdf__action-node" aria-hidden="true"><span></span></span>{{ item }}</div></div></div>
              <div class="gdf__action-caption" data-seq style="--at:1.84s"><span class="gdf__success" aria-hidden="true">✓</span><div><strong>Ready to get started?</strong><small>Explore with our team</small></div></div>
            </div>
            <a class="gdf__link" data-seq style="--at:2.40s" href="https://saasbeds.com/book-a-demo/">Book a demo</a>
          </article>
        </div>
        <div class="gdf__foot"><span>Interactive examples · Illustrative figures</span><button v-if="!reduced" type="button" class="gdf__motion" :aria-pressed="paused" @click="paused = !paused">{{ paused ? 'Resume motion' : 'Pause motion' }}</button></div>
      </div>
    </div>
  </section>
</template>
