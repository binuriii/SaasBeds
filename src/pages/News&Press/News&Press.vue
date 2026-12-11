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
  pressReleasesIntro,
  pressReleases,
  coverageHeading,
  coveragePanels,
  mediaKitHeading,
  mediaKitAssets,
  boilerplateInfo,
  pressContact,
  pressFaq
} from './News&Press.js'
import './News&Press.css'

/* ==================================================
   SECTION 1 — PRESS RELEASES STATE
================================================== */

const releasesRoot = ref(null)
const releasesVisible = ref(false)
const releasesReady = ref(false)
const activeIndex = ref(0)

const toggleRelease = (index) => {
  activeIndex.value = activeIndex.value === index ? -1 : index
}

/* ==================================================
   SECTION 2 — PRESS COVERAGE STATE
================================================== */

const coverageRoot = ref(null)

/* ==================================================
   SECTION 3 — BOILERPLATE COPY STATE
================================================== */

const copied = ref(false)

const copyBoilerplate = async () => {
  try {
    await navigator.clipboard.writeText(boilerplateInfo.text)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2400)
  } catch {
    copied.value = false
  }
}

let releasesObserver = null
let coverageObserver = null

onMounted(() => {
  document.title = seo.title

  let metaDescription = document.querySelector('meta[name="description"]')
  if (!metaDescription) {
    metaDescription = document.createElement('meta')
    metaDescription.setAttribute('name', 'description')
    document.head.appendChild(metaDescription)
  }
  metaDescription.setAttribute('content', seo.description)

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    releasesVisible.value = true
    coverageRoot.value
      ?.querySelectorAll('[data-npc-reveal]')
      .forEach((el) => el.classList.add('is-visible'))
    return
  }

  if (releasesRoot.value) {
    releasesReady.value = true
    releasesObserver = new IntersectionObserver(
      ([entry]) => {
        releasesVisible.value = entry.isIntersecting
      },
      { threshold: 0.08 }
    )
    releasesObserver.observe(releasesRoot.value)
  }

  if (coverageRoot.value) {
    const panels = coverageRoot.value.querySelectorAll('[data-npc-reveal]')
    coverageRoot.value.classList.add('npc--animated')
    coverageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting)
        })
      },
      { threshold: 0.08 }
    )
    panels.forEach((el) => coverageObserver.observe(el))
  }
})

onBeforeUnmount(() => {
  releasesObserver?.disconnect()
  coverageObserver?.disconnect()
})
</script>

<template>
  <div class="np-page">
    <!-- 1. Hero Section (Kept intact) -->
    <InnerHero v-bind="hero" />

    <!-- 2. Curved Section: Press Releases (Date, Headline, Summary) -->
    <CurvedSection tone="white">
      <div
        ref="releasesRoot"
        class="np-releases"
        :class="{
          'np-releases--js': releasesReady,
          'np-releases--visible': releasesVisible
        }"
      >
        <div class="np-releases__grid">
          <!-- LEFT CONTENT -->
          <div class="np-releases__left np-releases__reveal">
            <div class="np-releases__heading">
              <span class="np-releases__eyebrow">
                {{ pressReleasesIntro.eyebrow }}
              </span>
              <h2>{{ pressReleasesIntro.title }}</h2>
              <p class="lead">{{ pressReleasesIntro.description }}</p>
            </div>

            <div
              v-if="pressReleasesIntro.image"
              class="np-releases__main-media"
            >
              <img
                :src="pressReleasesIntro.image"
                :alt="pressReleasesIntro.alt"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <!-- RIGHT CONTENT -->
          <div class="np-releases__right np-releases__reveal">
            <div class="np-releases__accordion">
              <article
                v-for="(release, index) in pressReleases"
                :key="release.id"
                class="np-releases__item"
                :class="{
                  'np-releases__item--active': activeIndex === index
                }"
                :style="{ '--np-releases-index': index }"
              >
                <h3 class="np-releases__item-heading">
                  <button
                    :id="`np-releases-trigger-${release.id}`"
                    type="button"
                    class="np-releases__trigger"
                    :aria-expanded="activeIndex === index"
                    :aria-controls="`np-releases-panel-${release.id}`"
                    @click="toggleRelease(index)"
                  >
                    <span class="np-releases__number">
                      {{ release.id }}.
                    </span>

                    <span class="np-releases__item-title">
                      {{ release.title }}
                    </span>

                    <span class="np-releases__arrow" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.7"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </span>
                  </button>
                </h3>

                <div
                  :id="`np-releases-panel-${release.id}`"
                  class="np-releases__expand"
                  role="region"
                  :aria-labelledby="`np-releases-trigger-${release.id}`"
                  :aria-hidden="activeIndex !== index"
                  :inert="activeIndex !== index"
                >
                  <div class="np-releases__expand-inner">
                    <div class="np-releases__detail">
                      <div class="np-releases__detail-content">
                        <div class="np-releases__meta">
                          <span>{{ release.date }}</span>
                          <span class="np-releases__badge">
                            {{ release.category }}
                          </span>
                        </div>

                        <p>{{ release.summary }}</p>

                        <ul
                          v-if="release.highlights?.length"
                          class="np-releases__chips"
                        >
                          <li
                            v-for="item in release.highlights"
                            :key="item"
                          >
                            {{ item }}
                          </li>
                        </ul>
                      </div>

                      <div
                        v-if="release.image"
                        class="np-releases__detail-media"
                      >
                        <img
                          :src="release.image"
                          :alt="release.alt"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            <p
              v-if="pressReleasesIntro.note"
              class="np-releases__note"
            >
              {{ pressReleasesIntro.note }}
            </p>
          </div>
        </div>
      </div>
    </CurvedSection>

    <!-- 3. Coverage Links & Industry Features -->
    <section class="npc-section section" aria-labelledby="npc-title">
      <div class="container">
        <div ref="coverageRoot" class="npc">
          <header class="npc__heading" data-npc-reveal>
            <span class="npc__eyebrow">{{ coverageHeading.eyebrow }}</span>
            <h2 id="npc-title">{{ coverageHeading.title }}</h2>
            <p class="lead">{{ coverageHeading.description }}</p>
          </header>

          <div class="npc__frame">
            <article
              v-for="panel in coveragePanels"
              :key="panel.id"
              class="npc-panel"
              data-npc-reveal
            >
              <div class="npc-copy">
                <div class="npc-copy__top">
                  <span class="npc-pill">{{ panel.label }}</span>
                </div>

                <h3>{{ panel.title }}</h3>

                <ol class="npc-steps">
                  <li
                    v-for="(step, index) in panel.steps"
                    :key="step.number"
                    class="npc-step"
                    :style="{ '--index': index }"
                  >
                    <span class="npc-step__num">{{ step.number }}</span>
                    <span class="npc-step__text">{{ step.text }}</span>
                  </li>
                </ol>

                <a :href="panel.ctaHref" class="npc-brief-link">
                  {{ panel.ctaText }} <span aria-hidden="true">→</span>
                </a>
              </div>

              <div class="npc-scene">
                <img
                  :src="panel.image"
                  alt=""
                  class="npc-scene__image"
                  loading="lazy"
                  decoding="async"
                />
                <div class="npc-scene__shade" aria-hidden="true"></div>

                <div class="npc-stack">
                  <div
                    v-for="(win, index) in panel.windows"
                    :key="win.title"
                    class="npc-win npc-win--float"
                    :class="{ 'npc-win--late': index > 0 }"
                  >
                    <div class="npc-win__head">
                      <span class="npc-win__brand">
                        <i class="npc-dot"></i>{{ win.title }}
                      </span>
                      <span class="npc-tag">{{ win.tag }}</span>
                    </div>

                    <div v-if="win.fields" class="npc-fields">
                      <div
                        v-for="field in win.fields"
                        :key="field.label"
                        class="npc-field"
                      >
                        <span>{{ field.label }}</span>
                        <strong>{{ field.value }}</strong>
                      </div>
                    </div>

                    <div class="npc-lines">
                      <div
                        v-for="line in win.lines"
                        :key="line.label"
                        class="npc-line"
                      >
                        <span class="npc-line__name">{{ line.label }}</span>
                        <span
                          :class="{
                            'npc-status': line.tone === 'green',
                            'npc-chip': line.tone === 'lime'
                          }"
                        >
                          {{ line.value }}
                        </span>
                      </div>
                    </div>

                    <div v-if="win.stages" class="npc-stages">
                      <span
                        v-for="(stage, i) in win.stages"
                        :key="stage"
                        class="npc-stage"
                        :class="{
                          'is-done': i < win.active,
                          'is-active': i === win.active
                        }"
                      >
                        {{ stage }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Media Kit & Press Contact -->
    <section
      id="media-kit"
      class="npm-section section"
      aria-labelledby="npm-title"
    >
      <div class="container">
        <div class="npm">
          <header class="npm__heading">
            <span class="npm__eyebrow">{{ mediaKitHeading.eyebrow }}</span>
            <h2 id="npm-title">{{ mediaKitHeading.title }}</h2>
            <p class="lead">{{ mediaKitHeading.description }}</p>
          </header>

          <div class="npm__grid">
            <!-- Logo Files & Product Screenshots -->
            <article
              v-for="asset in mediaKitAssets"
              :key="asset.id"
              class="npm-card npm-card--asset"
            >
              <div>
                <div class="npm-card__top">
                  <span class="npm-pill">{{ asset.badge }}</span>
                </div>
                <h3>{{ asset.title }}</h3>
                <p>{{ asset.description }}</p>
              </div>

              <ul class="npm-formats">
                <li v-for="fmt in asset.formats" :key="fmt">{{ fmt }}</li>
              </ul>

              <a :href="asset.ctaHref" class="npm-link">
                {{ asset.ctaText }} <span aria-hidden="true">→</span>
              </a>
            </article>

            <!-- Boilerplate -->
            <article class="npm-card npm-card--boilerplate">
              <div>
                <div class="npm-card__top">
                  <span class="npm-pill npm-pill--dark">
                    {{ boilerplateInfo.badge }}
                  </span>
                </div>
                <h3>{{ boilerplateInfo.title }}</h3>
                <p>{{ boilerplateInfo.text }}</p>
              </div>

              <button
                type="button"
                class="npm-copy-btn"
                @click="copyBoilerplate"
              >
                {{ copied ? 'Copied boilerplate ✓' : 'Copy boilerplate' }}
              </button>
            </article>

            <!-- Press Contact -->
            <article
              id="press-contact"
              class="npm-card npm-card--contact"
            >
              <div>
                <div class="npm-card__top">
                  <span class="npm-pill npm-pill--blue">
                    {{ pressContact.badge }}
                  </span>
                </div>
                <h3>{{ pressContact.title }}</h3>
                <p>{{ pressContact.description }}</p>
              </div>

              <ul class="npm-contact-list">
                <li v-for="item in pressContact.details" :key="item.label">
                  <span>{{ item.label }}</span>
                  <a v-if="item.href" :href="item.href">{{ item.value }}</a>
                  <strong v-else>{{ item.value }}</strong>
                </li>
              </ul>

              <a :href="pressContact.ctaHref" class="npm-link">
                {{ pressContact.ctaText }} <span aria-hidden="true">→</span>
              </a>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. Bottom Global Sections (Kept from News&Press.vue) -->
    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="pressFaq" />
  </div>
</template>