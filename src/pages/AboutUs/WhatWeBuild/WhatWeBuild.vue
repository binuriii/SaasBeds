<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../components/InnerPages/CurvedSection.vue'
import { whatWeBuildData } from './WhatWeBuild.js'
import './WhatWeBuild.css'

const root = ref(null)
const visible = ref(false)
let observer = null

onMounted(() => {
  if (!root.value) return

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    visible.value = true
    return
  }

  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        visible.value = true
      }
    },
    {
      threshold: 0.1
    }
  )

  observer.observe(root.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <CurvedSection tone="white">
    <div
      ref="root"
      class="wwb-sec"
      :class="{ 'wwb-sec--visible': visible }"
    >
      <div class="wwb-sec__container">
        <!-- Left-Aligned Section Header -->
        <div class="wwb-sec__header wwb-reveal">
          <span class="wwb-sec__eyebrow">
            + {{ whatWeBuildData.eyebrow }}
          </span>
          <h2>
            <span>{{ whatWeBuildData.headingLine1 }}</span>
            <span>{{ whatWeBuildData.headingLine2 }}</span>
          </h2>
        </div>

        <!-- 3-Column Animated Icon Cards Grid -->
        <div class="wwb-sec__grid">
          <article
            v-for="(item, index) in whatWeBuildData.systems"
            :key="item.id"
            class="wwb-card wwb-reveal"
            :style="{
              transitionDelay: `${index * 65}ms`,
              '--card-delay': `${index * 0.28}s`
            }"
          >
            <!-- Animated Line-Art Icon (Creates Every 5 Seconds) -->
            <div class="wwb-card__art" aria-hidden="true">
              <!-- 01. Property Management System: Hotel Building & Room Grid -->
              <svg
                v-if="item.icon === 'pms'"
                class="wwb-card__svg"
                viewBox="0 0 140 140"
                fill="none"
              >
                <path
                  class="wwb-draw wwb-draw--layer-1"
                  pathLength="100"
                  d="M24 114H116M34 114V38C34 33.5817 37.5817 30 42 30H98C102.418 30 106 33.5817 106 38V114"
                  stroke="currentColor"
                  stroke-width="1.45"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  class="wwb-draw wwb-draw--layer-2"
                  pathLength="100"
                  d="M50 48H62M78 48H90M50 66H62M78 66H90M50 84H62M78 84H90"
                  stroke="currentColor"
                  stroke-width="1.45"
                  stroke-linecap="round"
                />
                <path
                  class="wwb-draw wwb-draw--layer-3"
                  pathLength="100"
                  d="M60 114V96C60 92.6863 62.6863 90 66 90H74C77.3137 90 80 92.6863 80 96V114M58 22H82"
                  stroke="currentColor"
                  stroke-width="1.45"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>

              <!-- 02. Channel Manager: Central Hub Syncing OTA Channels -->
              <svg
                v-else-if="item.icon === 'channel'"
                class="wwb-card__svg"
                viewBox="0 0 140 140"
                fill="none"
              >
                <circle
                  class="wwb-draw wwb-draw--layer-1"
                  pathLength="100"
                  cx="70"
                  cy="70"
                  r="20"
                  stroke="currentColor"
                  stroke-width="1.45"
                />
                <path
                  class="wwb-draw wwb-draw--layer-2"
                  pathLength="100"
                  d="M55 55L38 38M85 55L102 38M55 85L38 102M85 85L102 102"
                  stroke="currentColor"
                  stroke-width="1.45"
                  stroke-linecap="round"
                />
                <circle
                  class="wwb-draw wwb-draw--layer-3"
                  pathLength="100"
                  cx="31"
                  cy="31"
                  r="9"
                  stroke="currentColor"
                  stroke-width="1.45"
                />
                <circle
                  class="wwb-draw wwb-draw--layer-3"
                  pathLength="100"
                  cx="109"
                  cy="31"
                  r="9"
                  stroke="currentColor"
                  stroke-width="1.45"
                />
                <circle
                  class="wwb-draw wwb-draw--layer-3"
                  pathLength="100"
                  cx="31"
                  cy="109"
                  r="9"
                  stroke="currentColor"
                  stroke-width="1.45"
                />
                <circle
                  class="wwb-draw wwb-draw--layer-3"
                  pathLength="100"
                  cx="109"
                  cy="109"
                  r="9"
                  stroke="currentColor"
                  stroke-width="1.45"
                />
              </svg>

              <!-- 03. Booking Engine: Website Window & Direct Checkmark -->
              <svg
                v-else-if="item.icon === 'booking'"
                class="wwb-card__svg"
                viewBox="0 0 140 140"
                fill="none"
              >
                <rect
                  class="wwb-draw wwb-draw--layer-1"
                  pathLength="100"
                  x="24"
                  y="30"
                  width="92"
                  height="74"
                  rx="12"
                  stroke="currentColor"
                  stroke-width="1.45"
                />
                <path
                  class="wwb-draw wwb-draw--layer-2"
                  pathLength="100"
                  d="M24 48H116M40 64H68M40 78H60"
                  stroke="currentColor"
                  stroke-width="1.45"
                  stroke-linecap="round"
                />
                <circle
                  class="wwb-draw wwb-draw--layer-3"
                  pathLength="100"
                  cx="92"
                  cy="86"
                  r="18"
                  fill="#f4f5f7"
                  stroke="currentColor"
                  stroke-width="1.45"
                />
                <path
                  class="wwb-draw wwb-draw--layer-3"
                  pathLength="100"
                  d="M84.5 86.5L89.5 91.5L99.5 81.5"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>

              <!-- 04. Restaurant Point Of Sale: Dining Cloche & Order Ticket -->
              <svg
                v-else-if="item.icon === 'pos'"
                class="wwb-card__svg"
                viewBox="0 0 140 140"
                fill="none"
              >
                <path
                  class="wwb-draw wwb-draw--layer-1"
                  pathLength="100"
                  d="M22 96H118M32 96C32 74 49 58 70 58C91 58 108 74 108 96"
                  stroke="currentColor"
                  stroke-width="1.45"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  class="wwb-draw wwb-draw--layer-2"
                  pathLength="100"
                  d="M70 58V50M62 50H78"
                  stroke="currentColor"
                  stroke-width="1.45"
                  stroke-linecap="round"
                />
                <path
                  class="wwb-draw wwb-draw--layer-3"
                  pathLength="100"
                  d="M54 36C54 31 58 29 58 24M70 36C70 31 74 29 74 24M86 36C86 31 90 29 90 24"
                  stroke="currentColor"
                  stroke-width="1.45"
                  stroke-linecap="round"
                />
              </svg>

              <!-- 05. Human Resource Management: Staff Roster & Shift Clock -->
              <svg
                v-else-if="item.icon === 'hrm'"
                class="wwb-card__svg"
                viewBox="0 0 140 140"
                fill="none"
              >
                <circle
                  class="wwb-draw wwb-draw--layer-1"
                  pathLength="100"
                  cx="56"
                  cy="48"
                  r="14"
                  stroke="currentColor"
                  stroke-width="1.45"
                />
                <path
                  class="wwb-draw wwb-draw--layer-2"
                  pathLength="100"
                  d="M30 98C30 82 41 72 56 72C66 72 74 76 78 83"
                  stroke="currentColor"
                  stroke-width="1.45"
                  stroke-linecap="round"
                />
                <circle
                  class="wwb-draw wwb-draw--layer-3"
                  pathLength="100"
                  cx="94"
                  cy="92"
                  r="18"
                  stroke="currentColor"
                  stroke-width="1.45"
                />
                <path
                  class="wwb-draw wwb-draw--layer-3"
                  pathLength="100"
                  d="M94 83V92L100 96"
                  stroke="currentColor"
                  stroke-width="1.45"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>

              <!-- 06. Ai Agents: Dual Assistant Bubbles & AI Sparkle -->
              <svg
                v-else
                class="wwb-card__svg"
                viewBox="0 0 140 140"
                fill="none"
              >
                <path
                  class="wwb-draw wwb-draw--layer-1"
                  pathLength="100"
                  d="M28 44C28 37.3726 33.3726 32 40 32H84C90.6274 32 96 37.3726 96 44V68C96 74.6274 90.6274 80 84 80H52L36 92V80C31.5817 80 28 76.4183 28 72V44Z"
                  stroke="currentColor"
                  stroke-width="1.45"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  class="wwb-draw wwb-draw--layer-2"
                  pathLength="100"
                  d="M44 50H74M44 62H64"
                  stroke="currentColor"
                  stroke-width="1.45"
                  stroke-linecap="round"
                />
                <path
                  class="wwb-draw wwb-draw--layer-3"
                  pathLength="100"
                  d="M98 78L101.5 87.5L111 91L101.5 94.5L98 104L94.5 94.5L85 91L94.5 87.5L98 78Z"
                  stroke="currentColor"
                  stroke-width="1.45"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>

            <!-- Numbered Title & Description -->
            <div class="wwb-card__copy">
              <h3>
                <span class="wwb-card__num">{{ item.number }}</span>
                <span>{{ item.title }}</span>
              </h3>
              <p>{{ item.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </CurvedSection>
</template>