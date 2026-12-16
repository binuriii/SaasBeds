<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { ourTeam, team } from './OurTeam.js'
import './OurTeam.css'

const root = ref(null)
const active = ref(2)

let observer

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
  if (
    !root.value ||
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) return

  // Content stays visible without JS; the class is only added once we can animate.
  root.value.classList.add('ot--animated')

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
    class="ot section"
    aria-labelledby="our-team-title"
  >
    <div class="container">
      <header class="ot__head" data-reveal>
        <h2 id="our-team-title">{{ ourTeam.title }}</h2>
        <p class="lead">{{ ourTeam.description }}</p>
      </header>

      <div class="ot__layout">
        <!-- Left: photo + team switcher pill -->
        <div class="ot__card ot__photo" data-reveal style="--i: 0">
          <Transition name="ot-fade" mode="out-in">
            <div :key="current.id" class="ot__photo-frame">
              <img
                v-if="current.image"
                :src="current.image"
                :alt="current.alt"
                class="ot__photo-img"
                decoding="async"
                draggable="false"
              />
              <span v-else class="ot__photo-fallback" aria-hidden="true">
                {{ initials(current.name) }}
              </span>
            </div>
          </Transition>

          <div class="ot__pill" role="group" aria-label="Choose a team member">
            <div class="ot__avatars">
              <button
                v-for="(member, index) in team"
                :key="member.id"
                type="button"
                class="ot__avatar"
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
            <span class="ot__pill-text">{{ ourTeam.pill }}</span>
          </div>
        </div>

        <!-- Right: statement, paragraph, name, chips -->
        <div class="ot__card ot__panel" data-reveal style="--i: 1">
          <Transition name="ot-fade" mode="out-in">
            <div :key="current.id" class="ot__panel-inner">
              <p class="ot__quote">{{ current.quote }}</p>

              <div class="ot__panel-bottom">
                <p class="ot__text">{{ current.text }}</p>
                <p class="ot__author">— {{ current.name }}, {{ current.role }}</p>

                <ul class="ot__chips">
                  <li v-for="tag in current.tags" :key="tag" class="ot__chip">{{ tag }}</li>
                </ul>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>