<script setup>
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { image, todayLabel, arrivals, sides, heading, login, moreLink, downloadText, stores } from './AppFeatureShowcase.js'
import './AppFeatureShowcase.css'
</script>

<template>
  <CurvedSection tone="white">
  <div class="ad ad-why">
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

    <p class="ad-why__download">{{ downloadText }}</p>

    <div class="ad-why__actions">
      <a class="ad-why__more" :href="moreLink.href">{{ moreLink.label }}</a>

      <component
        :is="store.href ? 'a' : 'span'"
        v-for="store in stores"
        :key="store.id"
        class="ad-why__badge"
        :href="store.href || undefined"
        :target="store.href ? '_blank' : undefined"
        :rel="store.href ? 'noopener' : undefined"
      >
        <svg v-if="store.id === 'ios'" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="1" y="1" width="22" height="22" rx="5.5" fill="#1d8cf8" />
          <path d="M8 15.8 13.2 6.8M10.8 6.8 16 15.8M5 15.8h8.5M16.5 15.8H19M6.3 18.6l.7-1.2M17.7 18.6l-.7-1.2"
            fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" />
        </svg>
        <svg v-else viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#00c4ff" d="M3.6 2.3c-.4.2-.6.6-.6 1.1v17.2c0 .5.2.9.6 1.1L13.2 12z" />
          <path fill="#00e676" d="M3.6 2.3 13.2 12l3.3-3.3L5 2.2c-.5-.3-1-.2-1.4.1z" />
          <path fill="#ffca28" d="M16.5 8.7 13.2 12l3.3 3.3 3.9-2.2c.9-.5.9-1.7 0-2.2z" />
          <path fill="#ff3d47" d="M13.2 12 3.6 21.7c.4.3.9.4 1.4.1l11.5-6.5z" />
        </svg>
        <span><small>{{ store.small }}</small><strong>{{ store.name }}</strong></span>
      </component>
    </div>
  </div>
  </CurvedSection>
</template>