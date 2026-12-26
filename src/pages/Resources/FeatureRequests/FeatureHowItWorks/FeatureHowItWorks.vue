<script setup>
import { ref } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { useReveal } from '../useReveal.js'
import { howHeading, howSteps } from './FeatureHowItWorks.js'
import './FeatureHowItWorks.css'

const root = ref(null)
useReveal(root)
</script>

<template>
  <CurvedSection tone="white">
    <div ref="root" class="fr fr-how" aria-labelledby="fr-how-title">

      <header class="fr-how__head" data-fr-reveal>
        <h2 id="fr-how-title">{{ howHeading.title }}</h2>
        <p class="lead">{{ howHeading.description }}</p>
      </header>

      <ol class="fr-how__list">
        <li
          v-for="(step, index) in howSteps"
          :key="step.title"
          class="fr-how__card"
          :style="{ '--tone': step.tone, '--delay': `${index * 100}ms` }"
          data-fr-reveal
        >
          <img
            v-if="step.image"
            :src="step.image"
            alt=""
            class="fr-how__bg"
            loading="lazy"
          />

          <div class="fr-how__glass">
  <span class="fr-how__num" aria-hidden="true">{{ index + 1 }}</span>
  <div>
    <h3>{{ step.title }}</h3>
    <p>{{ step.text }}</p>
  </div>
</div>
        </li>
      </ol>

    </div>
  </CurvedSection>
</template>