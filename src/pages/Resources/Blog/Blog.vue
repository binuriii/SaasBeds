<script setup>
import FAQ from '../../../components/FAQ/FAQ.vue'
import BlogHome from './BlogHome/BlogHome.vue'
import { blogFaq } from './Blog.js'
</script>
<template>
  <div class="blog-page">
    <BlogHome />
    <FAQ id="blog-faq" v-bind="blogFaq" />
  </div>
</template>
