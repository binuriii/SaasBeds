<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { mediaKitIntro, mediaKitItems } from './MediaKit.js'
import './MediaKit.css'

const root = ref(null)

let observer
onMounted(() => {
  if (!root.value || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  root.value.classList.add('mk--animated')
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-in-view', entry.isIntersecting)
      if (entry.isIntersecting) entry.target.classList.add('is-visible')
    })
  }, { threshold: 0.12 })
  root.value.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el))
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section ref="root" class="mk section" aria-labelledby="media-kit-title">
    <div class="container">
      <header class="mk__head" data-reveal>
        <h2 id="media-kit-title">{{ mediaKitIntro.title }}</h2>
        <p class="lead">{{ mediaKitIntro.description }}</p>
      </header>

      <div class="mk__grid">
        <article
          v-for="(item, index) in mediaKitItems"
          :key="item.id"
          class="mk__card"
          :class="`mk__tone--${item.tone}`"
          data-reveal
          :style="{ '--i': index }"
        >
          <span class="mk__icon" aria-hidden="true">
            <svg v-if="item.icon === 'logo'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="9" r="5" /><circle cx="15" cy="15" r="5" /></svg>
            <svg v-else-if="item.icon === 'screenshots'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="9" cy="10" r="1.6" /><path d="m21 16-5-5-8 9" /></svg>
            <svg v-else-if="item.icon === 'boilerplate'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></svg>
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.8 2-1.8 0-1.2-1-1.6-1-2.7 0-.9.7-1.5 1.6-1.5H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8Z" /><circle cx="7.5" cy="11" r="1" /><circle cx="10.5" cy="7.5" r="1" /><circle cx="15" cy="7.5" r="1" /></svg>
          </span>

          <div class="mk__body">
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
            <p v-if="item.detail" class="mk__detail">{{ item.detail }}</p>

            <a class="mk__cta" :href="item.href" download>
              {{ item.cta }}
              <span aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></svg>
              </span>
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>