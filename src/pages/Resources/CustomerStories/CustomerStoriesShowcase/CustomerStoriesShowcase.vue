<script setup>
import {
  ref,
  computed,
  nextTick,
  onMounted,
  onBeforeUnmount
} from 'vue'

import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'

import {
  showcaseIntro,
  customerStories
} from './CustomerStoriesShowcase.js'

import './CustomerStoriesShowcase.css'


// ==========================================
// COMPONENT STATE
// ==========================================

const track = ref(null)
const root = ref(null)
const activeIndex = ref(0)
const selectedPhotos = ref({})
const visible = ref(false)
const ready = ref(false)

let resizeObserver = null
let scrollFrame = null
let revealObserver = null

const totalStories = computed(
  () => customerStories.length
)


// ==========================================
// CAROUSEL NAVIGATION
// ==========================================

const goToStory = (index, behavior = 'smooth') => {
  if (!track.value || !totalStories.value) return

  const safeIndex = Math.max(
    0,
    Math.min(index, totalStories.value - 1)
  )

  const card = track.value.children[safeIndex]

  if (!card) return

  const left =
    card.getBoundingClientRect().left -
    track.value.getBoundingClientRect().left +
    track.value.scrollLeft

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  track.value.scrollTo({
    left,
    behavior: reducedMotion ? 'instant' : behavior
  })
}

const nextStory = () => {
  goToStory(activeIndex.value + 1)
}

const previousStory = () => {
  goToStory(activeIndex.value - 1)
}


// ==========================================
// ACTIVE CARD
// ==========================================

const updateActiveStory = () => {
  if (!track.value) return

  const trackLeft =
    track.value.getBoundingClientRect().left

  let closestIndex = 0
  let closestDistance = Infinity

  Array.from(track.value.children).forEach(
    (card, index) => {
      const distance = Math.abs(
        card.getBoundingClientRect().left -
        trackLeft
      )

      if (distance < closestDistance) {
        closestDistance = distance
        closestIndex = index
      }
    }
  )

  activeIndex.value = closestIndex
}

const handleScroll = () => {
  if (scrollFrame) {
    cancelAnimationFrame(scrollFrame)
  }

  scrollFrame = requestAnimationFrame(() => {
    updateActiveStory()
    scrollFrame = null
  })
}


// ==========================================
// PROPERTY PHOTOS
// ==========================================

const getPhotos = (story) => {
  return [
    ...new Set(
      [
        story.image,
        ...(story.photos || [])
      ].filter(Boolean)
    )
  ]
}

const getCurrentPhoto = (story) => {
  const photos = getPhotos(story)

  const index =
    selectedPhotos.value[story.id] || 0

  return photos[index] || story.image || ''
}

const changePhoto = (story, index) => {
  selectedPhotos.value = {
    ...selectedPhotos.value,
    [story.id]: index
  }
}


// ==========================================
// IMAGE FALLBACK
// ==========================================

const handleImageError = (event) => {
  const image = event.currentTarget

  if (image.dataset.fallback === 'true') {
    image.style.visibility = 'hidden'
    return
  }

  image.dataset.fallback = 'true'

  image.src =
    'https://placehold.co/1200x1000/153c94/ffffff?text=Hotel+Photo'
}


// ==========================================
// COMPONENT MOUNT
// ==========================================

onMounted(async () => {
  await nextTick()

  goToStory(0, 'instant')

  if (
    root.value &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    'IntersectionObserver' in window
  ) {
    ready.value = true

    revealObserver = new IntersectionObserver(
      ([entry]) => {
        visible.value = entry.isIntersecting
      },
      {
        threshold: 0.08
      }
    )

    revealObserver.observe(root.value)
  } else {
    visible.value = true
  }

  if (
    track.value &&
    'ResizeObserver' in window
  ) {
    resizeObserver = new ResizeObserver(() => {
      goToStory(activeIndex.value, 'instant')
    })

    resizeObserver.observe(track.value)
  }
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  revealObserver?.disconnect()

  if (scrollFrame) {
    cancelAnimationFrame(scrollFrame)
  }
})
</script>


<template>
  <CurvedSection tone="white">

    <section
      ref="root"
      id="customer-stories"
      class="csshow"
      :class="{
        'csshow--js': ready,
        'csshow--visible': visible
      }"
      aria-labelledby="customer-showcase-title"
    >

      <!-- =====================================
           SECTION HEADER
      ====================================== -->

      <div class="csshow__header csshow-reveal">

        <div class="csshow__heading">

          <h2 id="customer-showcase-title">
            {{ showcaseIntro.title }}
          </h2>

          <p class="lead">
            {{ showcaseIntro.description }}
          </p>

        </div>


        <!-- CAROUSEL NAVIGATION -->

        <div
          v-if="totalStories > 1"
          class="csshow__navigation"
        >

          <button
            type="button"
            class="csshow__nav-button"
            aria-label="Previous customer story"
            :disabled="activeIndex === 0"
            @click="previousStory"
          >

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>

          </button>

          <button
            type="button"
            class="csshow__nav-button csshow__nav-button--dark"
            aria-label="Next customer story"
            :disabled="activeIndex >= totalStories - 1"
            @click="nextStory"
          >

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>

          </button>

        </div>

      </div>


      <!-- =====================================
           CUSTOMER STORIES CAROUSEL
      ====================================== -->

      <template v-if="totalStories">

        <div class="csshow__carousel csshow-reveal">

          <div
            ref="track"
            class="csshow__track"
            aria-label="Customer stories"
            @scroll.passive="handleScroll"
          >

            <article
              v-for="story in customerStories"
              :key="story.id"
              class="csshow__slide"
            >

              <div class="csshow__story-card">


                <!-- =============================
                     LEFT CONTENT PANEL
                ============================== -->

                <div class="csshow__card-content">


                  <!-- PROPERTY NAME AND LOCATION -->

                  <div class="csshow__property-info">

                    <h3>
                      {{ story.name }}
                    </h3>

                    <div class="csshow__property-meta">

                      <span class="csshow__location">

                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="1.7"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          aria-hidden="true"
                        >
                          <path
                            d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"
                          />
                          <circle cx="12" cy="10" r="2.5" />
                        </svg>

                        {{ story.location }}

                      </span>

                      <span class="csshow__property-type">
                        {{ story.type }}
                      </span>

                    </div>

                  </div>


                  <!-- STORY DESCRIPTION AND SOLUTIONS -->

                  <div class="csshow__story-body">

                    <p class="csshow__description">
                      {{ story.description }}
                    </p>

                    <div class="csshow__solutions">

                      <span
                        v-for="solution in story.solutions"
                        :key="solution"
                      >
                        {{ solution }}
                      </span>

                    </div>

                  </div>


                  <!-- CUSTOMER METRIC -->

                  <div class="csshow__metric">

                    <strong>
                      {{ story.metric.value }}
                    </strong>

                    <span>
                      {{ story.metric.label }}
                    </span>

                  </div>

                </div>


                <!-- =============================
                     RIGHT IMAGE PANEL
                ============================== -->

                <div class="csshow__card-media">


                  <!-- PROPERTY IMAGE -->

                  <Transition
                    name="csshow-photo"
                    mode="out-in"
                  >

                    <img
                      v-if="getCurrentPhoto(story)"
                      :key="getCurrentPhoto(story)"
                      :src="getCurrentPhoto(story)"
                      :alt="
                        story.isDemo
                          ? 'Sample hospitality photograph'
                          : `${story.name} property`
                      "
                      class="csshow__main-image"
                      loading="lazy"
                      decoding="async"
                      @error="handleImageError"
                    />

                    <div
                      v-else
                      key="placeholder"
                      class="csshow__image-placeholder"
                    >
                      {{ story.name }}
                    </div>

                  </Transition>


                  <!-- DARK IMAGE GRADIENT -->

                  <div
                    class="csshow__image-overlay"
                    aria-hidden="true"
                  ></div>


                  <!-- QUOTE DIRECTLY ON IMAGE -->

                  <div class="csshow__image-content">

                    <blockquote class="csshow__quote">

                      <span
                        class="csshow__quote-mark"
                        aria-hidden="true"
                      >
                        “
                      </span>

                      <p>
                        {{ story.quote }}
                      </p>

                      <footer
                        v-if="!story.isDemo && story.quoteAuthor"
                      >
                        {{ story.quoteAuthor }}
                      </footer>

                    </blockquote>


                    <!-- PHOTO GALLERY -->

                    <div
                      v-if="getPhotos(story).length > 1"
                      class="csshow__gallery"
                    >

                      <button
                        v-for="(photo, index) in getPhotos(story)"
                        :key="photo"
                        type="button"
                        class="csshow__gallery-button"
                        :class="{
                          'is-active':
                            (selectedPhotos[story.id] || 0)
                            === index
                        }"
                        :aria-label="`View photo ${index + 1}`"
                        :aria-pressed="
                          (selectedPhotos[story.id] || 0)
                          === index
                        "
                        @click="changePhoto(story, index)"
                      >

                        <img
                          :src="photo"
                          :alt="`Hospitality photo ${index + 1}`"
                          loading="lazy"
                          @error="handleImageError"
                        />

                      </button>

                    </div>

                  </div>

                </div>

              </div>

            </article>

          </div>

        </div>


        <!-- =====================================
             CAROUSEL PAGINATION
        ====================================== -->

        <div
          v-if="totalStories > 1"
          class="csshow__pagination csshow-reveal"
          aria-label="Customer story pagination"
        >

          <button
            v-for="(story, index) in customerStories"
            :key="story.id"
            type="button"
            class="csshow__pagination-button"
            :class="{
              'csshow__pagination-button--active':
                activeIndex === index
            }"
            :aria-label="`View ${story.name}`"
            :aria-current="
              activeIndex === index
                ? 'true'
                : undefined
            "
            @click="goToStory(index)"
          >
            <span></span>
          </button>

        </div>

      </template>


      <!-- EMPTY STATE -->

      <div
        v-else
        class="csshow__empty"
      >

        <h3>
          Discover the SaaSBeds experience.
        </h3>

        <p>
          Customer stories are coming soon.
        </p>

      </div>

    </section>

  </CurvedSection>
</template>