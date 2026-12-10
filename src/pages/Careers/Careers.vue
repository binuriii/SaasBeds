<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import InnerHero from '../../components/InnerPages/InnerHero.vue'
import CurvedSection from '../../components/InnerPages/CurvedSection.vue'
import { seo, hero, whyWorkWithUsData } from './Careers.js'
import './Careers.css'
import AppShowcase from '../../components/AppShowcase/AppShowcase.vue'
import TestimonialsSection from '../../components/InnerPages/TestimonialsSection.vue'

const sectionRef = ref(null)
const visible = ref(false)
let observer = null

onMounted(() => {
  document.title = seo.title

  let metaDescription = document.querySelector('meta[name="description"]')
  if (!metaDescription) {
    metaDescription = document.createElement('meta')
    metaDescription.setAttribute('name', 'description')
    document.head.appendChild(metaDescription)
  }
  metaDescription.setAttribute('content', seo.description)

  if (!sectionRef.value) return

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    visible.value = true
    return
  }

  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        visible.value = true
      }
    },
    { threshold: 0.1 }
  )

  observer.observe(sectionRef.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <div class="cr-page">
    <!-- 1. Hero Section -->
    <InnerHero v-bind="hero" />

    <!-- 2. Curved Section: Why Work With Us & Core Values -->
    <CurvedSection tone="white">
      <section
        ref="sectionRef"
        class="cr-why"
        :class="{ 'cr-why--visible': visible }"
        aria-labelledby="careers-why-heading"
      >
        <div class="cr-why__container">
          <!-- Centered Header -->
          <header class="cr-why__header cr-reveal">
            <span class="cr-why__eyebrow">
              + {{ whyWorkWithUsData.eyebrow }}
            </span>
            <h2 id="careers-why-heading">{{ whyWorkWithUsData.heading }}</h2>
            <p class="cr-why__subtitle">{{ whyWorkWithUsData.subtitle }}</p>
          </header>

          <!-- 3-Column Benefits Row -->
          <div class="cr-why__grid">
            <article
              v-for="(item, index) in whyWorkWithUsData.benefits"
              :key="item.id"
              class="cr-item cr-reveal"
              :style="{ transitionDelay: `${index * 70}ms` }"
            >
              <div class="cr-item__head">
                <span class="cr-item__icon" aria-hidden="true">
                  <!-- Real Hospitality Impact -->
                  <svg
                    v-if="item.icon === 'layers'"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.75"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polygon points="12 2 2 7 12 12 22 7 12 2" />
                    <polyline points="2 17 12 22 22 17" />
                    <polyline points="2 12 12 17 22 12" />
                  </svg>

                  <!-- Health Care & Wellness -->
                  <svg
                    v-else-if="item.icon === 'heart'"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.75"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                  </svg>

                  <!-- Flexible Environment -->
                  <svg
                    v-else
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.75"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="3" y="4" width="18" height="14" rx="2" />
                    <path d="M8 20h8" />
                    <path d="M12 18v2" />
                  </svg>
                </span>

                <h3>{{ item.title }}</h3>
              </div>

              <p>{{ item.description }}</p>
            </article>
          </div>

          <!-- 3-Column Core Values Row -->
          <div class="cr-values">
            <div class="cr-values__head cr-reveal">
              <h3>{{ whyWorkWithUsData.valuesHeading }}</h3>
            </div>

            <div class="cr-why__grid">
              <article
                v-for="(val, index) in whyWorkWithUsData.values"
                :key="val.id"
                class="cr-item cr-reveal"
                :style="{ transitionDelay: `${(index + 3) * 70}ms` }"
              >
                <div class="cr-item__head">
                  <span class="cr-item__icon" aria-hidden="true">
                    <!-- Build With Clarity -->
                    <svg
                      v-if="val.icon === 'spark'"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>

                    <!-- Own Outcomes Together -->
                    <svg
                      v-else-if="val.icon === 'shield'"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>

                    <!-- Continuous Growth -->
                    <svg
                      v-else
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                      <polyline points="16 7 22 7 22 13" />
                    </svg>
                  </span>

                  <h3>{{ val.title }}</h3>
                </div>

                <p>{{ val.description }}</p>
              </article>
            </div>
          </div>
        </div>
      </section>
   </CurvedSection>

    <TestimonialsSection />
    <AppShowcase />
  </div>
</template>