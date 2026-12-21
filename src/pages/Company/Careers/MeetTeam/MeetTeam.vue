<script setup>
import { ref } from 'vue'
import { teamIntro as intro, teamMembers, teamQuote as quote } from './MeetTeam.js'
import './MeetTeam.css'

const paused = ref(false)
const go = (event, href) => {
  if (!href.startsWith('#') || href.length < 2) return
  event.preventDefault()
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section class="mt section" aria-labelledby="meet-team-title">
    <div class="container">
      <header class="mt__head">
        <h2 id="meet-team-title">{{ intro.title }}</h2>
        <p class="lead">{{ intro.description }}</p>
        <div class="mt__actions">
          <a class="mt__btn" :href="intro.secondary.href" @click="go($event, intro.secondary.href)">{{ intro.secondary.label }}</a>
          <a class="mt__btn mt__btn--blue" :href="intro.primary.href" @click="go($event, intro.primary.href)">{{ intro.primary.label }}</a>
        </div>
      </header>
    </div>

    <div class="mt__marquee" :class="{ 'is-paused': paused }">
      <div class="mt__track">
        <ul v-for="copy in 2" :key="copy" class="mt__list" :aria-hidden="copy === 2">
          <li v-for="person in teamMembers" :key="person.name" class="mt__card">
            <img v-if="person.image" :src="person.image" :alt="person.name" loading="lazy" decoding="async" />
            <span v-else class="mt__initial" aria-hidden="true">{{ person.role.charAt(0) }}</span>
            <div class="mt__tag">
              <strong>{{ person.name }}</strong>
              <span>{{ person.role }}</span>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <div class="container">
      <button type="button" class="mt__pause" :aria-pressed="paused" @click="paused = !paused">
        {{ paused ? 'Play' : 'Pause' }}
      </button>

      <figure v-if="quote.text" class="mt__quote">
        <blockquote>{{ quote.text }}</blockquote>
        <figcaption>
          <img v-if="quote.avatar" :src="quote.avatar" alt="" />
          <strong>{{ quote.name }}</strong>
          <span>{{ quote.role }}</span>
        </figcaption>
      </figure>
    </div>
  </section>
</template>