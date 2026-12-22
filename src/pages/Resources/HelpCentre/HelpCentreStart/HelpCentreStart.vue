<script setup>
import { RouterLink } from 'vue-router'

import { answers } from '../HelpCentreData.js'

import './HelpCentreStart.css'

const items = answers.filter(item => item.start)
</script>

<template>
  <section
    class="section hcs"
    aria-labelledby="hcs-title"
  >

    <div class="container hcs__wrap">

      <div class="hcs__head">

        <h2 id="hcs-title">
          New to SaaSBeds? Start here
        </h2>

        <span class="text-muted">For everyone</span>

      </div>

      <ol class="hcs__list">

        <li
          v-for="(item, index) in items"
          :key="item.id"
          class="reveal"
        >

          <div class="hcs__item">

            <span class="label text-muted">
              {{ String(index + 1).padStart(2, '0') }}
            </span>

            <div>

              <h3 class="h4">
                <strong>{{ item.question }}</strong>
              </h3>

              <p>{{ item.answer }}</p>

              <RouterLink
                v-if="item.link && item.link.to"
                :to="item.link.to"
                class="btn-text"
              >
                {{ item.link.label }} →
              </RouterLink>

              <a
                v-else-if="item.link && item.link.href"
                :href="item.link.href"
                target="_blank"
                rel="noopener"
                class="btn-text"
              >
                {{ item.link.label }} →
              </a>

            </div>

          </div>

        </li>

      </ol>

    </div>

  </section>
</template>
