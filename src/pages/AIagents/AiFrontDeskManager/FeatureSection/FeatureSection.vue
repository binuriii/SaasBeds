<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import {
  featureSectionHeader,
  topChatCard,
  topWorkflowCard,
  bottomFeatureCards
} from './FeatureSection.js'
import './FeatureSection.css'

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
      class="fdm-bento"
      :class="{ 'fdm-bento--visible': visible }"
    >
      <div class="fdm-bento__container">
        <!-- Header Row matching reference (Left Title + Right Pill Button) -->
        <div class="fdm-bento__header fdm-b-reveal">
          <div>
            <span class="fdm-bento__eyebrow">
              + {{ featureSectionHeader.eyebrow }}
            </span>
            <h2>
              <span>{{ featureSectionHeader.titleLine1 }}</span>
              <span>{{ featureSectionHeader.titleLine2 }}</span>
            </h2>
          </div>

          <a
            :href="featureSectionHeader.ctaHref"
            class="fdm-bento__header-btn"
          >
            <span>{{ featureSectionHeader.ctaText }}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <!-- 6-Column Bento Grid: 2 Large Top Cards + 3 Equal Bottom Cards -->
        <div class="fdm-bento__grid">
          <!-- Top-Left Card: Knows your property (Blue Gradient + Guest Chat) -->
          <article class="fdm-chat-card fdm-b-reveal">
            <div class="fdm-chat-card__head">
              <span class="fdm-chat-card__eyebrow">
                {{ topChatCard.eyebrow }}
              </span>
              <h3>{{ topChatCard.headline }}</h3>
            </div>

            <div class="fdm-chat-window" aria-label="Guest chat preview">
              <div class="fdm-chat-window__bot">
                <span class="fdm-chat-window__avatar" aria-hidden="true"></span>
                <span class="fdm-chat-window__name">{{ topChatCard.botName }}</span>
              </div>

              <div
                v-for="(msg, idx) in topChatCard.messages"
                :key="idx"
                class="fdm-chat-bubble"
                :class="
                  msg.sender === 'guest'
                    ? 'fdm-chat-bubble--guest'
                    : 'fdm-chat-bubble--bot'
                "
              >
                {{ msg.text }}
              </div>
            </div>
          </article>

          <!-- Top-Right Card: Guides guests to book (Neutral + Workflow Diagram) -->
          <article
            class="fdm-flow-card fdm-b-reveal"
            style="transition-delay: 80ms"
          >
            <div class="fdm-flow-card__head">
              <span class="fdm-flow-card__eyebrow">
                {{ topWorkflowCard.eyebrow }}
              </span>
              <h3>{{ topWorkflowCard.headline }}</h3>
            </div>

            <div class="fdm-flow-diagram" aria-hidden="true">
              <!-- Start Node -->
              <div class="fdm-flow-pill">
                <span>{{ topWorkflowCard.startNode }}</span>
              </div>

              <!-- Down Arrow -->
              <svg class="fdm-flow-arrow" viewBox="0 0 16 36" fill="none">
                <line x1="8" y1="0" x2="8" y2="31" stroke="currentColor" stroke-width="1.3" />
                <path d="M4.5 28L8 32L11.5 28" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
              </svg>

              <!-- Middle Agent Node -->
              <div class="fdm-flow-pill">
                <span class="fdm-flow-pill__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="9" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
                <span>{{ topWorkflowCard.agentNode.label }}</span>
                <span class="fdm-flow-pill__dark-tag">
                  {{ topWorkflowCard.agentNode.badge }}
                </span>
              </div>

              <!-- Down Arrow -->
              <svg class="fdm-flow-arrow" viewBox="0 0 16 36" fill="none">
                <line x1="8" y1="0" x2="8" y2="31" stroke="currentColor" stroke-width="1.3" />
                <path d="M4.5 28L8 32L11.5 28" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
              </svg>

              <!-- Router Node -->
              <div class="fdm-flow-pill">
                <span class="fdm-flow-pill__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </span>
                <span>{{ topWorkflowCard.routerNode }}</span>
              </div>

              <!-- Split Curved Arrows -->
              <svg class="fdm-flow-split-svg" viewBox="0 0 240 44" fill="none">
                <path
                  d="M120 0V14C120 21 114 24 106 24H36C28 24 22 28 22 36V40"
                  stroke="currentColor"
                  stroke-width="1.3"
                />
                <path
                  d="M18.5 36.5L22 40.5L25.5 36.5"
                  stroke="currentColor"
                  stroke-width="1.3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M120 0V14C120 21 126 24 134 24H204C212 24 218 28 218 36V40"
                  stroke="currentColor"
                  stroke-width="1.3"
                />
                <path
                  d="M214.5 36.5L218 40.5L221.5 36.5"
                  stroke="currentColor"
                  stroke-width="1.3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>

              <!-- Two Outcome Branches -->
              <div class="fdm-flow-branches">
                <div class="fdm-flow-branch-pill">
                  <span>{{ topWorkflowCard.leftBranch.label }}</span>
                  <span class="fdm-flow-branch-tag fdm-flow-branch-tag--blue">
                    {{ topWorkflowCard.leftBranch.tag }}
                  </span>
                </div>

                <div class="fdm-flow-branch-pill">
                  <span>{{ topWorkflowCard.rightBranch.label }}</span>
                  <span class="fdm-flow-branch-tag fdm-flow-branch-tag--amber">
                    {{ topWorkflowCard.rightBranch.tag }}
                  </span>
                </div>
              </div>
            </div>
          </article>

          <!-- Bottom 3 Equal-Width Cards aligned flush with outer edges -->
          <article
            v-for="(card, index) in bottomFeatureCards"
            :key="card.id"
            class="fdm-subcard fdm-b-reveal"
            :style="{ transitionDelay: `${(index + 2) * 70}ms` }"
          >
            <div class="fdm-subcard__icon" aria-hidden="true">
              <!-- Rates / Availability icon -->
              <svg
                v-if="card.icon === 'rates'"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="7" y1="12" x2="17" y2="12" />
                <line x1="10" y1="18" x2="14" y2="18" />
              </svg>

              <!-- Suggests Extras icon -->
              <svg
                v-else-if="card.icon === 'extras'"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
              </svg>

              <!-- Staff Handover icon -->
              <svg
                v-else
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <polyline points="16 11 18 13 22 9" />
              </svg>
            </div>

            <div class="fdm-subcard__copy">
              <h3>{{ card.title }}</h3>
              <p>{{ card.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </CurvedSection>
</template>