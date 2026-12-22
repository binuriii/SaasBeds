<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import BlogFeatured from './BlogFeatured/BlogFeatured.vue'
import BlogLibrary from './BlogLibrary/BlogLibrary.vue'
import { hero, seo, blogFaq, useBlogSeo } from './Blog.js'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'
useBlogSeo(()=>seo)
</script>
<template>
  <div class="all-features blog-page">
    <InnerHero v-bind="hero" />
    <BlogFeatured />
    <BlogLibrary />
    <TestimonialsSection />
    <AppShowcase />
    <FAQ id="blog-faq" v-bind="blogFaq" />
  </div>
</template>
