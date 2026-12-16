<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import BlogFeatured from './BlogFeatured/BlogFeatured.vue'
import BlogLibrary from './BlogLibrary/BlogLibrary.vue'
import { hero, seo, blogFaq, useBlogSeo } from './Blog.js'
useBlogSeo(()=>seo)
</script>
<template>
  <div class="all-features blog-page">
    <InnerHero v-bind="hero" />
    <BlogFeatured />
    <BlogLibrary />
    <FAQ id="blog-faq" v-bind="blogFaq" />
  </div>
</template>
