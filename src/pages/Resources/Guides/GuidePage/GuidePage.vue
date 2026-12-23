<script setup>
import { ref, computed, reactive, watch, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { guidesIntro, guides } from './GuidePageData.js'
import './GuidePage.css'

const track = ref(null)
const active = ref(0)
const current = computed(() => guides[active.value])
const root = ref(null)
const ready = ref(false)
const visible = ref(false)
let observer
watch(root, element => {
  observer?.disconnect()
  ready.value = false
  if (!element || !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  ready.value = true
  observer = new IntersectionObserver(([entry]) => { visible.value = entry.isIntersecting }, { threshold: 0.08 })
  observer.observe(element)
}, { flush: 'post' })
onBeforeUnmount(() => observer?.disconnect())
const pad = n => String(n).padStart(2, '0')

function goTo(index) {
  active.value = (index + guides.length) % guides.length
  const cards = track.value.querySelectorAll('.gl-card')
  track.value.scrollTo({ left: cards[active.value].offsetLeft - cards[0].offsetLeft, behavior: 'smooth' })
}
function onScroll() {
  const el = track.value
  const max = el.scrollWidth - el.clientWidth
  if (max > 2) active.value = Math.round((el.scrollLeft / max) * (guides.length - 1))
}

// With a slug: one guide page. Without: the card section.
const props = defineProps({ slug: { type: String, default: '' } })
const guide = computed(() => guides.find(item => item.id === props.slug))
const form = reactive({ name: '', property: '', email: '' })
const status = ref('idle') // idle | sending | done | error
watch(() => props.slug, () => { status.value = 'idle' })

// Set in .env: VITE_GUIDE_ENDPOINT=https://your-form-handler
const endpoint = import.meta.env.VITE_GUIDE_ENDPOINT

async function submit() {
  status.value = 'sending'
  try {
    if (!endpoint) throw new Error('VITE_GUIDE_ENDPOINT is not set')
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, guide: props.slug })
    })
    if (!response.ok) throw new Error(`Request failed: ${response.status}`)
    status.value = 'done'
  } catch (error) {
    console.error(error)
    status.value = 'error'
  }
}
</script>

<template>
  <CurvedSection v-if="!slug" tone="white">
    <div ref="root" class="gl" :class="{ 'gl--js': ready, 'gl--visible': visible }" role="region" aria-labelledby="guides-title">
      <header class="gl__heading gl__reveal">
        <h2 id="guides-title">{{ guidesIntro.title }}</h2>
        <p class="lead">{{ guidesIntro.description }}</p>
      </header>

      <div class="gl__layout gl__reveal">
        <aside class="gl__side">
          <div>
            <p class="gl__counter" aria-live="polite">
              <Transition name="gl-fade" mode="out-in">
                <span :key="active" class="gl__current">{{ pad(active + 1) }}</span>
              </Transition>
              <span class="gl__total">/{{ pad(guides.length) }}</span>
            </p>
            <Transition name="gl-fade" mode="out-in">
              <p :key="current.id" class="gl__summary">{{ current.summary }}</p>
            </Transition>
          </div>
          <div class="gl__controls">
            <button type="button" class="gl__btn" aria-label="Previous guide" @click="goTo(active - 1)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            </button>
            <button type="button" class="gl__btn gl__btn--next" aria-label="Next guide" @click="goTo(active + 1)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </div>
        </aside>

        <div class="gl__carousel">
          <div ref="track" class="gl__track" tabindex="0" @scroll.passive="onScroll">
            <article v-for="(item, index) in guides" :key="item.id" class="gl-card"
              :class="{ 'gl-card--active': index === active }" @click="active = index">
              <img v-if="item.image" :src="item.image" alt="" class="gl-card__image" loading="lazy" />
              <div class="gl-card__shade" aria-hidden="true"></div>
              <div class="gl-card__top"><span class="gl-card__num" aria-hidden="true">{{ pad(index + 1) }}</span></div>
              <div class="gl-card__body">
                <h3 class="gl-card__title">{{ item.title }}</h3>
                <p class="gl-card__text">{{ item.description }}</p>
                <RouterLink :to="item.path" class="gl-card__cta">View guide</RouterLink>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  </CurvedSection>

  <CurvedSection v-else-if="guide" tone="white">
    <div class="gl">
      <header class="gl__heading">
        <h1>{{ guide.title }}</h1>
        <p class="lead">{{ guide.description }}</p>
      </header>

      <div class="gd">
        <div class="gd__info">
          <section class="gd__box">
            <h2>What’s inside</h2>
            <ul><li v-for="text in guide.inside" :key="text">{{ text }}</li></ul>
          </section>
          <section class="gd__box">
            <h2>Who it’s for</h2>
            <ul><li v-for="text in guide.audience" :key="text">{{ text }}</li></ul>
          </section>
        </div>

        <div class="gl-card gd__card">
          <img v-if="guide.image" :src="guide.image" alt="" class="gl-card__image" />
          <div class="gl-card__shade" aria-hidden="true"></div>

          <div v-if="status === 'done'" class="gd__form" role="status">
            <h2>Your guide is ready</h2>
            <a class="gd__button" :href="guide.pdf" download>Download guide</a>
          </div>
          <form v-else class="gd__form" @submit.prevent="submit">
            <h2>Get the guide</h2>
            <label>Name<input v-model.trim="form.name" required autocomplete="name" /></label>
            <label>Property<input v-model.trim="form.property" required autocomplete="organization" /></label>
            <label>Email<input v-model.trim="form.email" type="email" required autocomplete="email" /></label>
            <button class="gd__button" :disabled="status === 'sending'">
              {{ status === 'sending' ? 'Sending…' : 'Get download' }}
            </button>
            <p v-if="status === 'error'" role="alert">We couldn’t send your details. Please try again.</p>
          </form>
        </div>
      </div>
    </div>
  </CurvedSection>
</template>