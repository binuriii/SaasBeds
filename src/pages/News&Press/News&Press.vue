<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import InnerHero from '../../components/InnerPages/InnerHero.vue'
import CurvedSection from '../../components/InnerPages/CurvedSection.vue'
import FAQ from '../../components/FAQ/FAQ.vue'
import TestimonialsSection from '../../components/InnerPages/TestimonialsSection.vue'
import AppShowcase from '../../components/AppShowcase/AppShowcase.vue'
import {
  seo,
  hero,
  pressReleasesData,
  coverageData,
  mediaKitData,
  pressContactData,
  pressFaq
} from './News&Press.js'
import './News&Press.css'

const pageRef = ref(null)
const visible = ref(false)
const copiedKey = ref(null)
const downloadedAsset = ref(null)
let observer = null
let feedbackTimer = null

const copyValue = async (key, text) => {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const input = document.createElement('input')
    input.value = text
    document.body.appendChild(input)
    input.select()
    document.execCommand('copy')
    document.body.removeChild(input)
  }

  copiedKey.value = key
  clearTimeout(feedbackTimer)
  feedbackTimer = setTimeout(() => {
    copiedKey.value = null
  }, 2000)
}

const triggerDownload = (filename, content, mimeType) => {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

const handleAssetAction = (asset) => {
  if (asset.actionType === 'download-logo') {
    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="80" viewBox="0 0 320 80" fill="none">
  <rect width="320" height="80" rx="16" fill="#09183A"/>
  <rect x="24" y="20" width="40" height="40" rx="10" fill="#1D4ED8"/>
  <path d="M35 42L42 49L55 34" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="78" y="49" fill="#FFFFFF" font-family="Outfit, Arial, sans-serif" font-size="28" font-weight="700" letter-spacing="-0.5">SaaSBeds</text>
</svg>`
    triggerDownload('SaaSBeds-Logo-Lockup.svg', svgContent, 'image/svg+xml')
  } else {
    const sheetContent = [
      'SaaSBeds Official Media Kit — Product Screenshots & Boilerplate',
      '==============================================================',
      '',
      'Included Console Views (Available on Request in 4K PNG):',
      '1. Property Management System (PMS) — Front-Desk Tape Chart & Live Dashboard',
      '2. Channel Manager — Real-Time OTA Rate & Availability Table (Booking.com, Agoda, Expedia, Airbnb)',
      '3. Booking Engine — Commission-Free Direct Hotel Website Checkout',
      '4. Restaurant POS — Floor Plan, Kitchen Display Screen & Room Folio Posting',
      '5. AI Agents — Staff AI Receptionist & Guest AI Front Desk Manager',
      '',
      'Approved Company Boilerplate:',
      mediaKitData.boilerplate.text,
      '',
      'Press Contact: press@saasbeds.com | +94 11 200 0562',
      'Offices: 207/09 Dharmapala Mawatha, Colombo 07, Sri Lanka | Bethlehem, PA, USA'
    ].join('\n')
    triggerDownload('SaaSBeds-Media-Kit-Overview.txt', sheetContent, 'text/plain;charset=utf-8')
  }

  downloadedAsset.value = asset.id
  clearTimeout(feedbackTimer)
  feedbackTimer = setTimeout(() => {
    downloadedAsset.value = null
  }, 2400)
}

onMounted(() => {
  document.title = seo.title

  let metaDescription = document.querySelector('meta[name="description"]')
  if (!metaDescription) {
    metaDescription = document.createElement('meta')
    metaDescription.setAttribute('name', 'description')
    document.head.appendChild(metaDescription)
  }
  metaDescription.setAttribute('content', seo.description)

  if (!pageRef.value) return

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
    { threshold: 0.08 }
  )

  observer.observe(pageRef.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  clearTimeout(feedbackTimer)
})
</script>

<template>
  <div
    ref="pageRef"
    class="np-page"
    :class="{ 'np-page--visible': visible }"
  >
    <!-- 1. Hero Section -->
    <InnerHero v-bind="hero" />

    <!-- 2. Curved Section: Press Releases -->
    <CurvedSection tone="white">
      <section class="np-releases" aria-labelledby="press-releases-heading">
        <div class="np-releases__inner">
          <header class="np-head np-reveal">
            <span class="np-eyebrow">+ {{ pressReleasesData.eyebrow }}</span>
            <h2 id="press-releases-heading">{{ pressReleasesData.heading }}</h2>
            <p>{{ pressReleasesData.subtitle }}</p>
          </header>

          <div class="np-release-list">
            <article
              v-for="(item, index) in pressReleasesData.items"
              :key="item.id"
              class="np-release-card np-reveal"
              :style="{ transitionDelay: `${index * 65}ms` }"
            >
              <div class="np-release-card__meta">
                <span class="np-release-card__date">{{ item.date }}</span>
                <span class="np-release-card__badge">{{ item.category }}</span>
              </div>

              <div class="np-release-card__body">
                <h3>{{ item.headline }}</h3>
                <p>{{ item.summary }}</p>
                <ul class="np-release-card__points">
                  <li v-for="point in item.highlights" :key="point">
                    {{ point }}
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>
    </CurvedSection>

    <!-- 3. Press Coverage Links -->
    <section class="np-coverage" aria-labelledby="press-coverage-heading">
      <div class="np-container">
        <header class="np-head np-reveal">
          <span class="np-eyebrow">+ {{ coverageData.eyebrow }}</span>
          <h2 id="press-coverage-heading">{{ coverageData.heading }}</h2>
        </header>

        <div class="np-coverage__grid">
          <article
            v-for="(article, index) in coverageData.items"
            :key="article.id"
            class="np-cov-card np-reveal"
            :style="{ transitionDelay: `${index * 65}ms` }"
          >
            <div>
              <div class="np-cov-card__top">
                <span class="np-cov-card__outlet">{{ article.outlet }}</span>
                <span class="np-cov-card__date">{{ article.date }}</span>
              </div>
              <h3>{{ article.title }}</h3>
              <p>{{ article.excerpt }}</p>
            </div>

            <a :href="article.href" class="np-cov-card__link">
              <span>{{ article.ctaText }}</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </article>
        </div>
      </div>
    </section>

    <!-- 4. Media Kit (Logo Files, Product Screenshots & Boilerplate) -->
    <section
      id="media-kit"
      class="np-kit"
      aria-labelledby="media-kit-heading"
    >
      <div class="np-container">
        <header class="np-head np-reveal">
          <span class="np-eyebrow">+ {{ mediaKitData.eyebrow }}</span>
          <h2 id="media-kit-heading">{{ mediaKitData.heading }}</h2>
          <p>{{ mediaKitData.subtitle }}</p>
        </header>

        <div class="np-kit__grid">
          <article
            v-for="asset in mediaKitData.assets"
            :key="asset.id"
            class="np-kit-card np-reveal"
          >
            <div>
              <div class="np-kit-card__head">
                <div class="np-kit-card__icon" aria-hidden="true">
                  <svg
                    v-if="asset.icon === 'logo'"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.9"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polygon points="12 2 2 7 12 12 22 7 12 2" />
                    <polyline points="2 17 12 22 22 17" />
                    <polyline points="2 12 12 17 22 12" />
                  </svg>

                  <svg
                    v-else
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.9"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </div>

                <span class="np-kit-card__badge">{{ asset.badge }}</span>
              </div>

              <h3>{{ asset.title }}</h3>
              <p>{{ asset.description }}</p>
              <span class="np-kit-card__specs">{{ asset.specs }}</span>
            </div>

            <button
              type="button"
              class="np-kit-btn"
              @click="handleAssetAction(asset)"
            >
              <span>
                {{
                  downloadedAsset === asset.id
                    ? 'Downloaded'
                    : asset.actionLabel
                }}
              </span>
              <span aria-hidden="true">&darr;</span>
            </button>
          </article>
        </div>

        <!-- Company Boilerplate Card -->
        <div class="np-boilerplate np-reveal">
          <div class="np-boilerplate__top">
            <div class="np-boilerplate__title-wrap">
              <h3>{{ mediaKitData.boilerplate.title }}</h3>
              <span class="np-kit-card__badge">
                {{ mediaKitData.boilerplate.badge }}
              </span>
            </div>

            <button
              type="button"
              class="np-kit-btn"
              @click="copyValue('boilerplate', mediaKitData.boilerplate.text)"
            >
              <span>
                {{
                  copiedKey === 'boilerplate'
                    ? 'Copied Boilerplate'
                    : 'Copy Boilerplate'
                }}
              </span>
            </button>
          </div>

          <p class="np-boilerplate__text">
            {{ mediaKitData.boilerplate.text }}
          </p>
        </div>
      </div>
    </section>

    <!-- 5. Press Contact -->
    <section
      id="press-contact"
      class="np-contact"
      aria-labelledby="press-contact-heading"
    >
      <div class="np-container">
        <div class="np-contact__box np-reveal">
          <div class="np-contact__info">
            <span class="np-eyebrow">+ {{ pressContactData.eyebrow }}</span>
            <h2 id="press-contact-heading">{{ pressContactData.heading }}</h2>
            <p>{{ pressContactData.subtitle }}</p>
            <router-link
              :to="pressContactData.contactPageHref"
              class="np-contact__cta"
            >
              <span>Contact Our Team</span>
              <span aria-hidden="true">&rarr;</span>
            </router-link>
          </div>

          <div class="np-contact__cards">
            <div class="np-contact-pill">
              <div>
                <span class="np-contact-pill__label">Media Email</span>
                <span class="np-contact-pill__val">
                  {{ pressContactData.email }}
                </span>
              </div>
              <button
                type="button"
                class="np-copy-btn"
                :class="{ 'is-copied': copiedKey === 'email' }"
                @click="copyValue('email', pressContactData.email)"
              >
                {{ copiedKey === 'email' ? 'Copied' : 'Copy' }}
              </button>
            </div>

            <div class="np-contact-pill">
              <div>
                <span class="np-contact-pill__label">Colombo Press &amp; Office Line</span>
                <span class="np-contact-pill__val">
                  {{ pressContactData.phone }}
                </span>
              </div>
              <button
                type="button"
                class="np-copy-btn"
                :class="{ 'is-copied': copiedKey === 'phone' }"
                @click="copyValue('phone', pressContactData.phone)"
              >
                {{ copiedKey === 'phone' ? 'Copied' : 'Copy' }}
              </button>
            </div>

            <div class="np-contact-pill">
              <div>
                <span class="np-contact-pill__label">Headquarters</span>
                <span class="np-contact-pill__val">
                  {{ pressContactData.office }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. Press & Media FAQ -->
  <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="pressFaq" />
  </div>
</template>