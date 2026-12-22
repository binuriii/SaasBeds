<script setup>
import { reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { intro, stories, demo } from './Stories.js'
import './Stories.css'

const chosen = reactive({}) // selected photo per story
const active = ref(0)
const move = step => { active.value = (active.value + step + stories.length) % stories.length }
</script>

<template>
  <CurvedSection tone="white">
    <div class="st">
      <header class="st__head">
        <div>
          <h2>{{ intro.title }}</h2>
          <p class="lead">{{ intro.description }}</p>
        </div>
        <div class="st__arrows">
          <button type="button" aria-label="Previous story" @click="move(-1)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
          </button>
          <button type="button" aria-label="Next story" @click="move(1)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
        </div>
      </header>

      <article v-for="(item, index) in stories" v-show="index === active" :id="item.id" :key="item.id" class="st__story" :aria-labelledby="`${item.id}-title`">
        <div class="st__gallery">
          <figure class="st__photo">
            <img v-if="item.photos.length" :src="item.photos[chosen[item.id] || 0]" :alt="item.name" loading="lazy" />
            <figcaption><i aria-hidden="true"></i>{{ item.name }}, {{ item.location }}</figcaption>
          </figure>
          <div v-if="item.photos.length > 1" class="st__thumbs">
            <button v-for="(photo, i) in item.photos" :key="photo" type="button"
              :aria-label="`Show photo ${i + 1} of ${item.name}`" :aria-pressed="(chosen[item.id] || 0) === i"
              @click="chosen[item.id] = i"><img :src="photo" alt="" loading="lazy" /></button>
          </div>
        </div>

        <div class="st__copy">
          <h3 :id="`${item.id}-title`">{{ item.name }}</h3>
          <p class="lead">{{ item.challenge }}</p>
          <blockquote class="st__quote">
            <p>“{{ item.quote }}”</p>
            <cite>{{ item.person }}</cite>
          </blockquote>

          <dl class="st__facts">
            <div>
              <dt>Location and type</dt>
              <dd>{{ item.location }}, {{ item.type }}</dd>
            </div>
            <div>
              <dt>What they use</dt>
              <dd>{{ item.uses }}</dd>
            </div>
            <div>
              <dt>Result</dt>
              <dd><strong>{{ item.result.number }}</strong>{{ item.result.label }}</dd>
            </div>
          </dl>

          <RouterLink :to="demo.href" class="st__cta">{{ demo.label }}</RouterLink>
        </div>
      </article>
    </div>
  </CurvedSection>
</template>