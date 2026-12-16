<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { findStory, visibleStories } from './CustomerStoryDetailsData.js'
import { demoHref, contactHref } from '../CustomerStories.js'
import { useCustomerSeo } from '../useCustomerPage.js'
import '../CustomerStories.css'
import './CustomerStoryDetails.css'
const route = useRoute()
const story = computed(()=>findStory(String(route.params.hotel || '')))
const related = computed(()=>visibleStories.filter(s=>s.slug!==story.value?.slug))
useCustomerSeo(()=>({title:story.value?`${story.value.name} | SaaSBeds Customer Stories`:'Customer story unavailable | SaaSBeds',description:story.value?.approved?`${story.value.name} customer story.`:'Customer story preview or unavailable.',canonical:story.value?`https://saasbeds.com/customers/${story.value.slug}/`:'https://saasbeds.com/customers/',robots:story.value?.approved?'index, follow':'noindex, nofollow'}))
</script>
<template>
  <main class="cst-detail section"><div class="container">
    <RouterLink class="cst-detail__back" :to="{name:'customer-stories'}">All customer stories</RouterLink>
    <template v-if="story">
      <header class="cst-detail__hero"><div class="cst-detail__copy"><span class="cst-detail__tag">{{ story.approved ? 'Customer story' : 'Draft · approval pending' }}</span><h1>{{ story.name }}</h1><p>{{ [story.location,story.type].filter(Boolean).join(' · ') || 'Location and property type pending confirmation.' }}</p><a class="cst-btn" :href="demoHref">Book a demo</a></div><figure class="cst-detail__photo"><img :src="story.cover || (!story.approved && story.previewProperty) || story.placeholderImage" :alt="story.cover ? story.name : ''"/><figcaption v-if="!story.cover">{{ !story.approved && story.previewProperty ? 'AI-generated illustrative hotel scene · Not the actual property' : 'Approved property photo pending' }}</figcaption></figure></header>
      <div class="cst-detail__grid">
        <article class="cst-detail__panel"><span>01</span><h2>The challenge</h2><p>{{ story.challenge || 'The customer’s challenge will be added after their interview and approval.' }}</p></article>
        <article class="cst-detail__panel cst-detail__panel--blue"><span>02</span><h2>What they use</h2><ul v-if="story.features.length"><li v-for="feature in story.features" :key="feature.name"><RouterLink v-if="feature.href" :to="feature.href">{{ feature.name }}</RouterLink><span v-else>{{ feature.name }}</span></li></ul><p v-else>Customer-specific SaaSBeds modules are pending confirmation.</p></article>
        <article class="cst-detail__panel cst-detail__panel--green"><span>03</span><h2>The results</h2><template v-if="story.result"><strong class="cst-detail__number">{{ story.result.value }}</strong><p>{{ story.result.label }}</p><p>{{ story.result.context }}</p></template><p v-else>A measured result, including its context and timeframe, will be added after verification.</p></article>
        <article class="cst-detail__panel"><span>04</span><h2>In their own words</h2><figure v-if="story.quote"><blockquote>{{ story.quote.text }}</blockquote><figcaption>{{ story.quote.attribution }}</figcaption></figure><p v-else>Customer quote pending approval.</p></article>
      </div>
      <section class="cst-detail__gallery"><h2>Property photos</h2><div v-if="story.photos.length" class="cst-detail__photos"><img v-for="photo in story.photos" :key="photo.src" :src="photo.src" :alt="photo.alt" loading="lazy" decoding="async"/></div><p v-else class="cst-empty">Approved photos will appear here.</p></section>
      <section class="cst-cta__inner"><div><h2>See SaaSBeds with your own rooms and rates</h2><p>Talk to our team about your property.</p></div><a class="cst-btn cst-btn--white" :href="demoHref">Book a demo</a></section>
      <section v-if="related.length" class="cst-detail__related"><h2>More customer stories</h2><div><RouterLink v-for="other in related" :key="other.slug" :to="{name:'customer-story-detail',params:{hotel:other.slug}}">{{ other.name }}</RouterLink></div></section>
    </template>
    <div v-else class="cst-empty"><h1>Customer story unavailable</h1><p>This story is not published or does not exist.</p><RouterLink class="cst-btn" :to="{name:'customer-stories'}">Browse customer stories</RouterLink></div>
  </div></main>
</template>
