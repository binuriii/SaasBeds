<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { posts, articlePath } from './BlogArticleData.js'
import { blogImages } from '../BlogLibrary/BlogLibraryData.js'
import { useBlogSeo } from '../Blog.js'
import './BlogArticle.css'
const route=useRoute()
const post=computed(()=>posts.find(p=>p.slug===route.params.slug))
const related=computed(()=>posts.filter(p=>p.category===post.value?.category&&p.id!==post.value?.id).slice(0,3))
useBlogSeo(()=>post.value?{title:`${post.value.title} | SaaSBeds`,description:post.value.description}:{title:'Article not found | SaaSBeds',description:'Explore the SaaSBeds blog.'})
</script>
<template>
  <main class="bla section"><div class="container">
    <RouterLink class="bla__back" to="/blog">← Back to all articles</RouterLink>
    <template v-if="post">
      <header class="bla__hero"><span class="bla__pill">{{post.category}}</span><h1>{{post.title}}</h1><p class="lead">{{post.description}}</p><div class="bla__meta"><span>{{post.author || 'Editorial draft'}}</span><span v-if="post.date">{{post.date}}</span><span>{{post.readingTime}} min read</span></div></header>
      <div class="bla__media" v-if="blogImages[post.category]"><img :src="blogImages[post.category]" alt="" decoding="async" /></div>
      <article class="bla__body"><p class="bla__draft">Editorial preview · Review source claims and examples before publishing.</p><template v-for="(block,index) in post.blocks" :key="index"><h2 v-if="block.type==='h2'">{{block.text}}</h2><p v-else>{{block.text}}</p></template>
        <aside class="bla__cta"><h2>Put these ideas into practice</h2><p>Explore the connected SaaSBeds feature or book a walkthrough for your property.</p><div><RouterLink :to="post.relatedHref">{{post.relatedLabel}} ↗</RouterLink><a href="https://saasbeds.com/book-a-demo/">Book a demo ↗</a></div></aside>
      </article>
      <section class="bla__related" aria-labelledby="bla-related"><h2 id="bla-related">Keep reading</h2><div><RouterLink v-for="item in related" :key="item.id" :to="articlePath(item)"><span>{{item.category}} · {{item.readingTime}} min read</span><h3>{{item.title}}</h3><span>Read article ↗</span></RouterLink></div></section>
    </template>
    <div v-else class="bla__hero"><h1>Article not found</h1><p>Explore the blog to find another article.</p><RouterLink to="/blog">View all articles ↗</RouterLink></div>
  </div></main>
</template>
