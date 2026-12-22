<script setup>
import { steps } from '../HelpCentreData.js'

import './HelpCentreSupport.css'
</script>

<template>
  <section
    class="section hcsu"
    aria-labelledby="hcsu-title"
  >

    <div class="container">

      <h2 id="hcsu-title">
        How help articles work
      </h2>

      <ol class="hcsu__grid">

        <li
          v-for="(step, index) in steps"
          :key="step.title"
          class="reveal"
        >

          <div class="card hcsu__card">

            <span class="label hcsu__number">
              {{ String(index + 1).padStart(2, '0') }}
            </span>

            <h3 class="h4">
              <strong>{{ step.title }}</strong>
            </h3>

            <p>{{ step.description }}</p>

          </div>

        </li>

      </ol>

    </div>

  </section>
</template>
