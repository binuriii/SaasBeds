<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { contactHeading, offices, countries } from './ContactOfficeDirectory.js'
import './ContactOfficeDirectory.css'

const telHref = (phone) => `tel:${phone.replace(/[^\d+]/g, '')}`

const INITIAL_VISIBLE = 6
const showAll = ref(false)

const root = ref(null)
const visible = ref(false)
const ready = ref(false)
let observer

onMounted(() => {
  if (!root.value) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    visible.value = true
    return
  }
  ready.value = true
  observer = new IntersectionObserver(([entry]) => { visible.value = entry.isIntersecting }, { threshold: 0.08 })
  observer.observe(root.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <CurvedSection tone="white">
    <div ref="root" class="co-section" :class="{ 'co-section--js': ready, 'co-section--visible': visible }">
      <header class="co-heading co-reveal">
        <h2 class="co-title">{{ contactHeading.title }}</h2>
        <p class="lead co-description">{{ contactHeading.description }}</p>
      </header>

      <div class="co-offices">
        <article
          v-for="(office, index) in offices"
          :key="office.id"
          class="co-office co-reveal"
          :style="{ '--co-index': index }"
        >
          <img
            :src="office.flag"
            :alt="office.name + ' flag'"
            class="co-office-flag"
            width="78"
            height="52"
            loading="lazy"
          />

          <h3 class="co-office-name">{{ office.name }}</h3>

          <p class="co-office-address">
            <span v-for="line in office.address" :key="line">{{ line }}</span>
          </p>

          <p v-for="(line, i) in office.lines" :key="i" class="co-office-line">
            <template v-if="line.label">{{ line.label }}: </template>
            <a :href="telHref(line.tel)" :class="{ 'is-strong': line.label }">{{ line.value }}</a>
          </p>

          <p class="co-office-email">
            Email:
            <a :href="`mailto:${office.email}`">{{ office.email }}</a>
          </p>
        </article>
      </div>

      <ul id="co-countries-list" class="co-countries co-reveal" :class="{ 'is-expanded': showAll }">
        <li
          v-for="(country, index) in countries"
          :key="country.id"
          class="co-country"
          :class="{ 'is-extra': index >= INITIAL_VISIBLE }"
        >
          <span class="co-country-flag">
            <img :src="country.flag" :alt="country.name + ' flag'" width="28" height="20" loading="lazy" />
          </span>
          <span class="co-country-copy">
            <span class="co-country-name">{{ country.name }}</span>
            <a :href="telHref('+' + country.phone)" class="co-country-phone">{{ country.phone }}</a>
          </span>
        </li>
      </ul>

      <button
        type="button"
        class="co-countries-toggle"
        :aria-expanded="showAll"
        aria-controls="co-countries-list"
        @click="showAll = !showAll"
      >
        {{ showAll ? 'Show fewer countries' : `Show all ${countries.length} countries` }}
      </button>
    </div>
  </CurvedSection>
</template>