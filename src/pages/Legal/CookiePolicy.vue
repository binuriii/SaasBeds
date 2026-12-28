<script setup>
import { RouterLink } from 'vue-router'
import './Legal.css'

const openSettings = () => window.dispatchEvent(new Event('open-cookie-settings'))
</script>

<template>
  <article class="lg">
    <h1>Cookie Policy</h1>
    <p class="lg__date">Last updated: 23 December 2026</p>
    <p>Cookies are small files that a website saves on your device. We use cookies and similar browser storage to make saasbeds.com work and, if you agree, to see how people use it.</p>

    <h2>Necessary</h2>
    <p>These do not need your permission.</p>
    <dl>
      <dt>saasbeds-cookie-choice</dt>
      <dd>Remembers whether you accepted or rejected analytics. Lasts six months.</dd>
      <dt>demoSubmitted</dt>
      <dd>Remembers that you sent a demo request. Lasts until you close the tab.</dd>
    </dl>

    <h2>Analytics</h2>
    <p>These are used only if you accept them.</p>
    <dl>
      <dt>_ga and cookies that start with _ga_</dt>
      <dd>Google Analytics uses these to tell visitors and visits apart, so we can see which pages are useful. They last up to two years.</dd>
    </dl>
    <p>This website does not currently use advertising cookies. If that changes, we will update this page and ask for your permission first.</p>

    <h2>Change your choice</h2>
    <p>You can accept or reject analytics cookies at any time. You can also delete cookies in your browser settings.</p>
    <button type="button" class="lg__btn" @click="openSettings">Open cookie settings</button>

    <h2>Questions</h2>
    <p>Email <a href="mailto:info@sepova.com">info@sepova.com</a>. Our <RouterLink to="/privacy-policy/">Privacy Policy</RouterLink> explains how we use personal information.</p>
  </article>
</template>
