<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

// Google Analytics loads only after the visitor accepts. The choice lasts six months.
const TAG_ID = 'GTM-NP267425'
const KEY = 'saasbeds-cookie-choice'
const SIX_MONTHS = 1000 * 60 * 60 * 24 * 182

const open = ref(false)
const box = ref(null)
let loaded = false

function readChoice() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    return saved && Date.now() - saved.at < SIX_MONTHS ? saved.choice : null
  } catch {
    return null
  }
}
function loadAnalytics() {
  if (loaded) return
  loaded = true
  window.dataLayer = window.dataLayer || []
  function gtag() { window.dataLayer.push(arguments) }
  gtag('js', new Date())
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${TAG_ID}`
  document.head.appendChild(script)
}
function clearAnalyticsCookies() {
  const root = location.hostname.replace(/^www\./, '')
  document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(name => /^_ga/.test(name)).forEach(name => {
    ['', `; domain=${location.hostname}`, `; domain=.${root}`].forEach(domain => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`
    })
  })
}
function choose(choice) {
  try { localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() })) } catch { /* storage is blocked: ask again next visit */ }
  open.value = false
  if (choice === 'accept') return loadAnalytics()
  clearAnalyticsCookies()
  // Analytics cannot be switched off once it has started, so start the page again without it.
  if (loaded) location.reload()
}
function openSettings() {
  open.value = true
  nextTick(() => box.value?.focus())
}

onMounted(() => {
  const choice = readChoice()
  if (choice === 'accept') loadAnalytics()
  else if (!choice) open.value = true
  window.addEventListener('open-cookie-settings', openSettings)
})
onBeforeUnmount(() => window.removeEventListener('open-cookie-settings', openSettings))
</script>

<template>
  <section v-if="open" ref="box" class="cn" tabindex="-1" aria-labelledby="cn-title">
    <div class="cn__text">
      <h2 id="cn-title">We use cookies</h2>
      <p>
        We use necessary cookies to make this website work. With your permission, we also use analytics
        cookies to see how people use the site and improve it. You can change your choice at any time.
        Read our <RouterLink to="/cookie-policy/">Cookie Policy</RouterLink>.
      </p>
    </div>
    <div class="cn__actions">
      <button type="button" @click="choose('reject')">Reject analytics</button>
      <button type="button" @click="choose('accept')">Accept analytics</button>
    </div>
  </section>
</template>

<style scoped>
.cn { position: fixed; z-index: 1100; inset: auto 16px 16px; display: flex; flex-wrap: wrap; align-items: center; gap: 16px 32px; max-width: 1080px; max-height: calc(100vh - 32px); margin-inline: auto; padding: 22px 26px; overflow-y: auto; border: 1px solid #cfd8ea; border-radius: 22px; background: #fff; color: #1a2033; box-shadow: 0 12px 40px rgba(16, 32, 72, 0.22); }
.cn:focus { outline: none; }
.cn__text { flex: 1 1 420px; min-width: 0; }
.cn h2 { margin-bottom: 6px; font-size: 21px; font-weight: 600; line-height: 1.25; letter-spacing: 0; }
.cn p { max-width: none; font-size: 16px; line-height: 1.5; color: #34405a; }
.cn a { color: #153c94; text-decoration: underline; text-underline-offset: 3px; }
.cn__actions { display: flex; flex-wrap: wrap; gap: 10px; }
.cn button { flex: 1 1 auto; min-height: 48px; padding: 0 22px; border: 2px solid #153c94; border-radius: 999px; background: #fff; color: #153c94; font-size: 16px; font-weight: 600; }
.cn button:hover { background: #153c94; color: #fff; }
.cn button:focus-visible, .cn a:focus-visible { outline: 3px solid #f2a93b; outline-offset: 3px; }
@media (max-width: 600px) {
  .cn { inset: auto 10px 10px; padding: 18px; }
  .cn__text { flex-basis: 100%; }
  .cn__actions { width: 100%; }
}
</style>
