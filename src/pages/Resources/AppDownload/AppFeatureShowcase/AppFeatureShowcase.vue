<script setup>
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { image, arrivals, icons, nav, sides, heading, login, moreLink, downloadText, stores } from './AppFeatureShowcase.js'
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
        <div class="ps">
          <div class="ps__screen" role="img" aria-label="SaaSBeds app front desk screen">
            <div class="ps__island"></div>
            <img v-if="image" :src="image" alt="" class="ps__shot" loading="lazy" />

            <template v-else>
              <div class="ps__status">
                <span>9:41</span>
                <svg viewBox="0 0 52 12">
                  <path d="M0 8h2v4H0zM4 6h2v6H4zM8 3h2v9H8zM12 0h2v12h-2z" />
                  <path d="M18 4q7-6 14 0l-2 2q-5-4-10 0zM21 7q4-3 8 0l-4 5z" />
                  <rect x="36" y="1" width="14" height="10" rx="3" />
                  <rect x="50.5" y="4" width="1.5" height="4" />
                </svg>
              </div>

              <div class="ps__top">
                <span class="ps__round"><svg viewBox="0 0 24 24"><path :d="icons.menu" /></svg></span>
                <span class="ps__round ps__bell"><svg viewBox="0 0 24 24"><path :d="icons.bell" /></svg></span>
                <span class="ps__round ps__avatar">AK</span>
              </div>

              <div class="ps__head">
                <div class="ps__title">Your day<br>Front desk</div>
                <span class="ps__round"><svg viewBox="0 0 24 24"><path :d="icons.plus" /></svg></span>
              </div>

              <div class="ps__chips">
                <span class="is-on">All</span><span>Arrivals</span><span>Departures</span>
              </div>

              <div class="ps__section">Arriving today</div>

              <div v-for="guest in arrivals" :key="guest.name" class="ps__card">
                <div class="ps__photo" :style="guest.photo ? { backgroundImage: `url(${guest.photo})` } : null">
                  <svg v-if="!guest.photo" viewBox="0 0 24 24"><path :d="icons.bed" /></svg>
                  <span class="ps__badge">Confirmed</span>
                </div>
                <div class="ps__row">
                  <span class="ps__name">{{ guest.name }}</span>
                  <span class="ps__time">{{ guest.time }}</span>
                </div>
                <div class="ps__tags"><span v-for="tag in guest.tags" :key="tag">{{ tag }}</span></div>
              </div>

              <div class="ps__nav">
                <span v-for="(item, i) in nav" :key="item" :class="{ 'is-on': i === 0 }">
                  <svg viewBox="0 0 24 24"><path :d="icons[item]" /></svg>
                </span>
              </div>
              <div class="ps__bar"></div>
            </template>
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