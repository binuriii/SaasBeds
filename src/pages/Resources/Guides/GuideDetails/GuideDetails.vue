<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import InnerHero from '../../../../components/InnerPages/InnerHero.vue'
import { guides, guidePath } from './GuideDetailsData.js'
import { useGuidesSeo } from '../Guides.js'
import './GuideDetails.css'
const props = defineProps({ slug: { type: String, required: true } })
const guide = computed(()=>guides.find(item=>item.slug===props.slug))
const hero = computed(()=>({firstLine:guide.value?.slug === 'channel-manager-buyers-guide' ? 'Channel manager' : guide.value ? 'Hotel KPI' : 'Guide not found',secondLine:guide.value?.slug === 'channel-manager-buyers-guide' ? 'buyer’s guide' : guide.value ? 'handbook' : 'Explore guides',rotatingLines:[guide.value?.slug === 'channel-manager-buyers-guide' ? 'buyer’s guide' : guide.value ? 'handbook' : 'Explore guides'],description:guide.value?.description || 'Explore our free guides for hoteliers.',primaryText:guide.value?'Download guide':'Explore guides',primaryHref:guide.value?'#guide-download':'/guides'}))
useGuidesSeo(()=>({title: `${guide.value?.title || 'Guide not found'} | SaaSBeds`,description:hero.value.description}))
const name = ref(''), property = ref(''), email = ref(''), marketing = ref(false), ready = ref(false)
const endpoint = import.meta.env.VITE_GUIDE_REQUEST_ENDPOINT || ''
const busy=ref(false), error=ref('')
watch(()=>props.slug,()=>{name.value='';property.value='';email.value='';marketing.value=false;ready.value=false;error.value=''})
async function submit() {
  if (busy.value || !guide.value) return
  error.value=''; ready.value=false; busy.value=true
  const currentGuide=guide.value
  try {
    if (endpoint) {
      const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:name.value.trim(),property:property.value.trim(),email:email.value.trim(),marketingConsent:marketing.value,guide:currentGuide.slug})})
      if(!response.ok) throw new Error('Request failed')
    }
    if (guide.value?.slug !== currentGuide.slug) return
    ready.value=true
    const link=document.createElement('a');link.href=currentGuide.file;link.download=currentGuide.filename;document.body.appendChild(link);link.click();link.remove()
  } catch { error.value='We could not process your request. Please try again.' }
  finally { busy.value=false }
}
</script>
<template>
  <div class="all-features guide-detail-page">
    <InnerHero v-bind="hero" />
    <section v-if="guide" class="section gdd-section"><div class="container gdd">
      <RouterLink to="/guides" class="gdd__back">All guides & ebooks</RouterLink>
      <div class="gdd__grid">
        <article class="gdd__content"><span class="gdd__label">{{ guide.format }} · Free</span><h2>What’s inside</h2><ol class="gdd__list"><li v-for="(item,i) in guide.inside" :key="item.title"><span>{{ String(i+1).padStart(2,'0') }}</span><div><h3>{{ item.title }}</h3><p>{{ item.text }}</p></div></li></ol><h3>Who it’s for</h3><p>{{ guide.audience }}</p><RouterLink class="gdd__related" :to="guide.related">{{ guide.relatedLabel }}</RouterLink></article>
        <article id="guide-download" class="gdd__form-card"><span class="gdd__label">Free download</span><h2>Get your guide</h2><p>{{ guide.title }}</p><form @submit.prevent="submit"><label for="guide-name">Name<input id="guide-name" v-model="name" required autocomplete="name" placeholder="Your name" maxlength="120" pattern=".*\S.*" /></label><label for="guide-property">Property<input id="guide-property" v-model="property" required autocomplete="organization" placeholder="Hotel or property name" maxlength="160" pattern=".*\S.*" /></label><label for="guide-email">Email<input id="guide-email" v-model="email" type="email" required autocomplete="email" placeholder="you@example.com" maxlength="254" /></label><label v-if="endpoint" class="gdd__consent"><input v-model="marketing" type="checkbox" /> I would like to receive occasional SaaSBeds marketing emails.</label><small class="gdd__privacy">{{ endpoint ? 'Your details will be sent to process your guide request. Marketing is optional.' : 'Preview mode: your details are not sent or stored. The draft PDF downloads directly.' }}</small><button type="submit" :disabled="busy">{{ busy ? 'Preparing download…' : 'Download guide' }}</button><p v-if="error" role="alert" class="gdd__error">{{ error }}</p><p v-if="ready" role="status" class="gdd__success">Your download is ready. <a :href="guide.file" :download="guide.filename">Download again</a></p></form></article>
      </div>
      <aside class="gdd__more"><div><h3>Explore more guides</h3><RouterLink v-for="other in guides.filter(item=>item.slug!==guide.slug)" :key="other.slug" :to="guidePath(other)">{{ other.title }}</RouterLink></div><a class="gdd__demo" href="https://saasbeds.com/book-a-demo/">Book a demo</a></aside>
    </div></section>
  </div>
</template>
