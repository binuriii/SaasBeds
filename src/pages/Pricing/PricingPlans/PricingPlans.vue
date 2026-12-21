<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../components/InnerPages/CurvedSection.vue'
import {
  pricingIntro, roomLimits, priceTiers, pricingLinks, plans, customPlan, pricingFootnote
} from './PricingPlans.js'
import './PricingPlans.css'

const root = ref(null)
const visible = ref(false)
const ready = ref(false)
const rooms = ref(roomLimits.start)

const setRooms = (value) => {
  const n = Math.round(Number(value))
  rooms.value = Number.isFinite(n) ? Math.min(roomLimits.max, Math.max(roomLimits.min, n)) : rooms.value
}
const onType = (event) => {
  setRooms(event.target.value)
  event.target.value = rooms.value // show the corrected number
}

const tier = computed(() => priceTiers.find(t => rooms.value <= t.max) || null)
const tierLabel = computed(() => {
  if (!tier.value) return `${rooms.value} rooms`
  const i = priceTiers.indexOf(tier.value)
  const from = i === 0 ? roomLimits.min : priceTiers[i - 1].max + 1
  return `${from}–${tier.value.max} room tier`
})
const priceOf = (plan) => (tier.value ? tier.value[plan.id] : null)
const startHref = (plan) => {
  if (priceOf(plan) == null) return pricingLinks.contact
  const q = new URLSearchParams({ plan: plan.id, rooms: String(rooms.value) })
  return `${pricingLinks.start}?${q}`
}

let observer
onMounted(() => {
  if (!root.value) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    visible.value = true
    return
  }
  ready.value = true
  observer = new IntersectionObserver(([e]) => { visible.value = e.isIntersecting }, { threshold: 0.08 })
  observer.observe(root.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <CurvedSection tone="white">
    <div ref="root" class="pp" :class="{ 'pp--js': ready, 'pp--visible': visible }">
      <header class="pp__heading pp__reveal">
        <h2 id="pricing-plans-title">{{ pricingIntro.title }}</h2>
        <p class="lead">{{ pricingIntro.description }}</p>
      </header>

      <div class="pp__rooms pp__reveal" style="--i:1">
        <div class="pp__rooms-box">
          <span class="pp__rooms-label">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4h10v17M15 9h4v12M3 21h18M8 8h2M8 12h2M8 16h2" /></svg>
            No. of Rooms
          </span>
          <div class="pp__stepper">
            <button type="button" aria-label="Fewer rooms" :disabled="rooms <= roomLimits.min" @click="setRooms(rooms - 1)">−</button>
            <input type="number" inputmode="numeric" aria-label="Number of rooms" :min="roomLimits.min" :max="roomLimits.max" :value="rooms" @change="onType" />
            <button type="button" aria-label="More rooms" :disabled="rooms >= roomLimits.max" @click="setRooms(rooms + 1)">+</button>
          </div>
        </div>
        <p class="pp__rooms-note" aria-live="polite">{{ tierLabel }} · Prices in USD, billed monthly</p>
      </div>

      <div class="pp__grid pp__reveal" style="--i:2" role="region" aria-labelledby="pricing-plans-title">
        <article v-for="plan in plans" :key="plan.id" class="pp-card" :class="{ 'pp-card--featured': plan.featured }">
          <span v-if="plan.badge" class="pp-card__badge">★ {{ plan.badge }}</span>
          <h3 class="pp-card__name">{{ plan.name }}</h3>

          <div class="pp-card__price" aria-live="polite">
            <template v-if="priceOf(plan) != null">
              <span class="pp-card__currency">$</span>
              <span :key="`${plan.id}-${priceOf(plan)}`" class="pp-card__amount">{{ priceOf(plan) }}</span>
              <span class="pp-card__per">/ month</span>
            </template>
            <span v-else class="pp-card__request">Price on request</span>
          </div>
          <p class="pp-card__sub">USD · for {{ rooms }} {{ rooms === 1 ? 'room' : 'rooms' }}</p>

          <a class="pp-btn" :href="startHref(plan)">{{ priceOf(plan) != null ? 'Get Started' : 'Request a quote' }}</a>

          <h4 class="pp-card__list-title">Key features</h4>
          <ul class="pp-card__list">
            <li v-for="item in plan.features" :key="item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>
              {{ item }}
            </li>
          </ul>
        </article>

        <article class="pp-card">
          <h3 class="pp-card__name">{{ customPlan.name }}</h3>
          <p class="pp-card__custom">{{ customPlan.title }}</p>
          <p class="pp-card__sub">{{ customPlan.subtitle }}</p>
          <a class="pp-btn" :href="pricingLinks.contact">{{ customPlan.cta }}</a>

          <h4 class="pp-card__list-title">{{ customPlan.includedTitle }}</h4>
          <ul class="pp-card__list pp-card__list--detail">
            <li v-for="item in customPlan.included" :key="item.title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>
              <span><strong>{{ item.title }}</strong><small>{{ item.text }}</small></span>
            </li>
          </ul>
          <p class="pp-card__note">{{ customPlan.note }}</p>
        </article>
      </div>

      <p class="pp__foot pp__reveal" style="--i:3">
        {{ pricingFootnote.text }}
        <a :href="pricingLinks.contact">{{ pricingFootnote.linkText }}</a>.
      </p>
    </div>
  </CurvedSection>
</template>