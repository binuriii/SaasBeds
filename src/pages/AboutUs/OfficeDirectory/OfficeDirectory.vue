<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { contactHeading, offices } from './OfficeDirectoryData.js'
import './OfficeDirectory.css'

const telHref = (phone) => `tel:${phone.replace(/[^\d+]/g, '')}`

const root = ref(null)
let observer

onMounted(() => {
  if (
    !root.value ||
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) return

  // Content stays visible without JS; the class is only added once we can animate.
  root.value.classList.add('od--animated')

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-in-view', entry.isIntersecting)
        if (entry.isIntersecting) entry.target.classList.add('is-visible')
      })
    },
    { threshold: 0.12 }
  )

  root.value
    .querySelectorAll('[data-reveal]')
    .forEach((el) => observer.observe(el))
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section
    ref="root"
    class="od section"
    aria-labelledby="office-directory-title"
  >
    <div class="container">
      <header class="od__head" data-reveal>
        <h2 id="office-directory-title">{{ contactHeading.title }}</h2>
        <p class="lead">{{ contactHeading.description }}</p>
      </header>

      <div class="od__grid">
        <article
          v-for="(office, index) in offices"
          :key="office.id"
          class="od__card"
          data-reveal
          :style="{ '--i': index }"
        >
          <img
            v-if="office.flag"
            :src="office.flag"
            :alt="office.alt"
            class="od__flag"
            width="78"
            height="52"
            loading="lazy"
          />

          <h3 class="od__name">{{ office.name }}</h3>

          <p class="od__address">
            <span v-for="line in office.address" :key="line">{{ line }}</span>
          </p>

          <p
            v-for="(line, i) in office.lines"
            :key="i"
            class="od__line"
          >
            <template v-if="line.label">{{ line.label }}: </template>
            <a
              :href="telHref(line.tel)"
              :class="{ 'is-strong': line.label }"
            >{{ line.value }}</a>
          </p>

          <p class="od__email">
            Email:
            <a :href="`mailto:${office.email}`">{{ office.email }}</a>
          </p>
        </article>
      </div>
    </div>
  </section>
</template>