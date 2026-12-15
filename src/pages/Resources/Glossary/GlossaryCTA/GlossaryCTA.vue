<script setup>
import { RouterLink } from 'vue-router'

import { cta } from './GlossaryCTAData.js'

import './GlossaryCTA.css'
</script>

<template>
  <section
    class="gcta"
    aria-labelledby="gcta-title"
  >

    <div class="container">

      <div class="gcta__card">

        <div class="gcta__content">

          <h2 id="gcta-title">
            {{ cta.title }}
          </h2>

          <p class="lead">
            {{ cta.description }}
          </p>

        </div>

        <RouterLink
          :to="cta.buttonHref"
          class="gcta__button"
        >
          {{ cta.buttonText }}
        </RouterLink>

      </div>

    </div>

  </section>
</template>