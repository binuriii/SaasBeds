<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import GlossaryValueIntro from './GlossaryValueIntro/GlossaryValueIntro.vue'
import GlossaryFeatureRows from './GlossaryFeatureRows/GlossaryFeatureRows.vue'
import GlossaryDirectory from './GlossaryDirectory/GlossaryDirectory.vue'
import { hero, seo, glossaryFaq } from './Glossary.js'
let oldTitle, cleanup = [], schema
function setHead(selector, tag, attrs, key, value) {
  let el = document.head.querySelector(selector)
  const created = !el
  if (!el) { el = document.createElement(tag); Object.entries(attrs).forEach(([k,v]) => el.setAttribute(k,v)); document.head.appendChild(el) }
  const previous = el.getAttribute(key)
  el.setAttribute(key,value)
  cleanup.push(() => { if (el.getAttribute(key) !== value) return; if (created) el.remove(); else if (previous === null) el.removeAttribute(key); else el.setAttribute(key,previous) })
}
onMounted(() => {
  oldTitle = document.title
  document.title = seo.title
  setHead('meta[name="description"]','meta',{name:'description'},'content',seo.description)
  setHead('link[rel="canonical"]','link',{rel:'canonical'},'href',seo.canonical)
  schema = document.createElement('script')
  schema.type = 'application/ld+json'
  schema.textContent = JSON.stringify({'@context':'https://schema.org','@type':'FAQPage', mainEntity:glossaryFaq.items.map(item=>({'@type':'Question',name:item.question,acceptedAnswer:{'@type':'Answer',text:item.answer}}))})
  document.head.appendChild(schema)
})
onBeforeUnmount(() => { if (document.title === seo.title) document.title = oldTitle; cleanup.forEach(fn=>fn()); schema?.remove() })
</script>
<template>
  <div class="all-features glossary-page">
    <InnerHero v-bind="hero" />
    <GlossaryValueIntro />
    <GlossaryFeatureRows />
    <GlossaryDirectory />
    <FAQ id="glossary-faq" v-bind="glossaryFaq" />
  </div>
</template>
