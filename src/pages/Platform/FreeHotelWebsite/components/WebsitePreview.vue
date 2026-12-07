<script setup>
import { computed } from 'vue'
import './WebsitePreview.css'
const props = defineProps({
  theme: { type: String, default: 'coastal' },
  compact: { type: Boolean, default: false },
  image: { type: String, default: '' }
})
const themes = {
  coastal: { name: 'Coastal House', title: 'A little closer to the sea', sky: '#d9ebeb', hill: '#789b92', ground: '#b8d6c6', accent: '#234b49', paper: '#fffdf6', roof: '#a77551' },
  garden: { name: 'Garden House', title: 'Find your quiet escape', sky: '#e6edcb', hill: '#7a9570', ground: '#afc5a4', accent: '#36543c', paper: '#fffdf6', roof: '#986c4c' },
  modern: { name: 'The Modern Stay', title: 'Stay somewhere special', sky: '#dce3f5', hill: '#8b9dbd', ground: '#d6dfe7', accent: '#273c68', paper: '#ffffff', roof: '#617494' }
}
const t = computed(() => themes[props.theme] || themes.coastal)
</script>
<template>
  <div class="fhw-browser" :class="{'fhw-browser--compact':compact}" :style="{'--mock-accent':t.accent,'--mock-paper':t.paper}" aria-label="Illustrative hotel website preview">
    <div class="fhw-browser__bar" aria-hidden="true"><span class="fhw-browser__dots"><i></i><i></i><i></i></span><span>Hotel website preview</span><span>↗</span></div>
    <div class="fhw-browser__nav"><strong>{{ t.name }}</strong><span>Rooms &nbsp; · &nbsp; About</span><b>Book now</b></div>
    <div class="fhw-browser__scene" :style="{background:t.sky}">
      <img v-if="image" :src="image" alt="" loading="lazy" decoding="async" />
      <svg v-else viewBox="0 0 460 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="460" height="220" :fill="t.sky"/>
        <circle cx="365" cy="46" r="31" fill="#fff8db" opacity=".92"/>
        <path d="M0 122 Q65 53 148 109 T300 92 T460 92 V220 H0Z" :fill="t.hill" opacity=".75"/>
        <path d="M0 154 Q112 102 205 156 T460 130 V220 H0Z" :fill="t.ground"/>
        <path d="M0 187 Q110 175 240 189 T460 183 V220H0Z" fill="#f5e5c9"/>
        <g transform="translate(237 76)"><rect x="8" y="42" width="148" height="94" rx="2" fill="#f7ebd6"/><path d="M-7 43L82 -7 171 43Z" :fill="t.roof"/><rect x="25" y="62" width="35" height="39" rx="2" :fill="t.accent" opacity=".7"/><rect x="78" y="62" width="60" height="39" rx="2" :fill="t.accent" opacity=".7"/><path d="M42 62V101M25 81H60M108 62V101M78 81H138" stroke="#f7ebd6" stroke-width="3"/><rect x="70" y="104" width="24" height="32" :fill="t.roof"/><path d="M0 136H165" stroke="#c0a78c" stroke-width="5"/></g>
        <g class="fhw-palm" fill="#375d4e"><path d="M206 210Q200 135 218 86" fill="none" stroke="#94785c" stroke-width="7"/><path d="M218 86Q175 38 139 86Q180 65 218 86Q245 33 286 72Q248 63 218 86Q170 83 154 126Q186 96 218 86Q259 91 281 126Q268 88 218 86Q224 40 249 29Q237 68 218 86Z"/></g>
      </svg>
      <div class="fhw-browser__veil"></div><div class="fhw-browser__copy"><small>WELCOME TO YOUR STAY</small><strong>{{ t.title }}</strong><span>Discover our rooms ↗</span></div>
    </div>
    <div class="fhw-browser__rooms"><span>Find your perfect room</span><div><i></i><i></i><i></i></div></div>
  </div>
</template>
