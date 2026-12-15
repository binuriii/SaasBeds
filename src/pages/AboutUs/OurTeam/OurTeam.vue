<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../components/InnerPages/CurvedSection.vue'
import { ourTeam, team } from './OurTeam.js'
import './OurTeam.css'

const root = ref(null)
const visible = ref(false)
const ready = ref(false)
const active = ref(2)

let observer = null

const total = team.length
const pad = (n) => String(n).padStart(2, '0')
const current = computed(() => team[active.value])

const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

const select = (index) => {
  active.value = index
}

onMounted(() => {
  if (!root.value) return

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    visible.value = true
    return
  }

  ready.value = true

  observer = new IntersectionObserver(
    ([entry]) => {
      visible.value = entry.isIntersecting
    },
    { threshold: 0.08 }
  )

  observer.observe(root.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <CurvedSection tone="white">
    <div
      ref="root"
      class="ot"
      :class="{ 'ot--js': ready, 'ot--visible': visible }"
      role="region"
      aria-labelledby="our-team-title"
    >
      <!-- Heading -->
      <header class="ot__heading ot__reveal">
        <h2 id="our-team-title">{{ ourTeam.title }}</h2>
        <p class="lead">{{ ourTeam.description }}</p>
      </header>

      <div class="ot__layout ot__reveal">
        <!-- Left: photo + team switcher pill -->
        <div class="ot-photo">
          <Transition name="ot-fade" mode="out-in">
            <div :key="current.id" class="ot-photo__frame">
              <img
                v-if="current.image"
                :src="current.image"
                :alt="current.alt"
                class="ot-photo__img"
                decoding="async"
                draggable="false"
              />
              <span v-else class="ot-photo__fallback" aria-hidden="true">
                {{ initials(current.name) }}
              </span>
            </div>
          </Transition>

          <div class="ot-pill" role="group" aria-label="Choose a team member">
            <div class="ot-pill__avatars">
              <button
                v-for="(member, index) in team"
                :key="member.id"
                type="button"
                class="ot-pill__avatar"
                :class="{ 'is-active': index === active }"
                :aria-label="`${member.name}, ${member.role}`"
                :aria-pressed="index === active"
                @click="select(index)"
              >
                <img
                  v-if="member.image"
                  :src="member.image"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span v-else>{{ initials(member.name) }}</span>
              </button>
            </div>
            <span class="ot-pill__text">{{ ourTeam.pill }}</span>
          </div>
        </div>

        <!-- Right: statement, paragraph, name, chips -->
        <div class="ot-content">
          <Transition name="ot-fade" mode="out-in">
            <div :key="current.id" class="ot-content__inner">
              <div class="ot-content__top">
                
                <p class="ot-content__quote">{{ current.quote }}</p>
              </div>

              <div class="ot-content__bottom">
                <p class="ot-content__text">{{ current.text }}</p>
                <p class="ot-content__author">— {{ current.name }}, {{ current.role }}</p>

                <ul class="ot-chips">
                  <li v-for="tag in current.tags" :key="tag" class="ot-chip">{{ tag }}</li>
                </ul>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </CurvedSection>
</template>