<script setup>
import { image, todayLabel, arrivals, sides, heading, login, moreLink } from './AppFeatureShowcase.js'
import './AppFeatureShowcase.css'
</script>

<template>
  <section class="ad ad-why">
    <h2>{{ heading.title }}</h2>
    <p class="lead ad-why__lead">{{ heading.text }}</p>

    <div class="ad-why__stage">
      <ul
        v-for="side in sides"
        :key="side.name"
        class="ad-why__cards"
        :class="`ad-why__cards--${side.name}`"
      >
        <li v-for="card in side.cards" :key="card.title" :style="{ background: card.color }">
          <span class="ad-why__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path :d="card.icon" />
            </svg>
          </span>
          <span><strong>{{ card.title }}</strong><small>{{ card.text }}</small></span>
        </li>
      </ul>

      <div class="ad-why__phone">
        <div class="ad-why-phone">
          <img v-if="image" :src="image" alt="SaaSBeds app home screen" class="ad-why-phone__image" loading="lazy" />

          <div v-else class="ad-why-ui" role="img" aria-label="SaaSBeds app front desk screen">
            <div class="ad-why-ui__status"><span>9:41</span><i class="ad-why-ui__battery"></i></div>
            <p class="ad-why-ui__eyebrow">{{ todayLabel }}</p>
            <h4 class="ad-why-ui__title">Front desk</h4>

            <div v-for="guest in arrivals" :key="guest.name" class="ad-why-guest">
              <span class="ad-why-guest__info">
                <strong>{{ guest.name }}</strong>
                <small>Room {{ guest.room }}</small>
              </span>
              <span class="ad-why-guest__side"><strong>{{ guest.time }}</strong></span>
            </div>

            <span class="ad-why-ui__cta">+ New booking</span>
            <div class="ad-why-ui__nav">
              <span class="is-on">Today</span><span>Rooms</span><span>Bookings</span><span>Reports</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="ad-why__login">
      <h3>{{ login.title }}</h3>
      <p>{{ login.text }}</p>
    </div>

    <a class="ad-why__more" :href="moreLink.href">{{ moreLink.label }}</a>
  </section>
</template>