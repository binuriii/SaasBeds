<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'

import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { twoAgentsSection, agentsList } from './TwoAgents.js'
import './TwoAgents.css'

const rootRef = ref(null)
const visualBoxRef = ref(null)
const activeIndex = ref(0)
const stepRefs = ref([])
let ticking = false

const activeAgent = computed(
  () => agentsList[activeIndex.value] || agentsList[0]
)

const setStepRef = (el, index) => {
  if (el) {
    stepRefs.value[index] = el
  }
}

const unlockStickyAncestors = () => {
  let parent = rootRef.value?.parentElement
  while (parent && parent !== document.body) {
    const overflowY = window.getComputedStyle(parent).overflowY
    const overflowX = window.getComputedStyle(parent).overflowX
    if (overflowY === 'hidden' || overflowX === 'hidden') {
      parent.style.overflow = 'clip'
    }
    parent = parent.parentElement
  }
}

const updateActiveStepOnScroll = () => {
  ticking = false
  if (!stepRefs.value.length) return

  // Anchor to the exact vertical midpoint of the stationary left dark-blue container
  let anchorY = window.innerHeight * 0.5
  if (visualBoxRef.value) {
    const boxRect = visualBoxRef.value.getBoundingClientRect()
    anchorY = boxRect.top + boxRect.height / 2
  }

  let closestIndex = activeIndex.value
  let smallestDistance = Infinity

  stepRefs.value.forEach((el, idx) => {
    if (!el) return
    const rect = el.getBoundingClientRect()
    const stepCenter = rect.top + rect.height / 2
    const distance = Math.abs(stepCenter - anchorY)

    if (distance < smallestDistance) {
      smallestDistance = distance
      closestIndex = idx
    }
  })

  if (closestIndex !== activeIndex.value) {
    activeIndex.value = closestIndex
  }
}

const handleScroll = () => {
  if (!ticking) {
    window.requestAnimationFrame(updateActiveStepOnScroll)
    ticking = true
  }
}

onMounted(() => {
  unlockStickyAncestors()
  updateActiveStepOnScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', handleScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleScroll)
})
</script>

<template>
  <CurvedSection tone="white">
    <div ref="rootRef" class="twa">
      <!-- Section Heading (scrolls off top cleanly) -->
      <div class="twa__header">
        <span class="twa__eyebrow">
          {{ twoAgentsSection.eyebrow }}
        </span>

        <h2>
          {{ twoAgentsSection.title }}
        </h2>

        <p class="lead">
          {{ twoAgentsSection.description }}
        </p>
      </div>

      <!-- Two-Column Scroll Layout -->
      <div class="twa__grid">
        <!-- Left Side: Locked in middle of viewport + Stationary White Containers -->
        <div class="twa__visual-col">
          <div ref="visualBoxRef" class="twa__static-bg">
            <div class="twa__mockup-stack">
              <!-- Top Stationary White Container (only inner details fade) -->
              <div class="twa__mockup-top">
                <Transition name="twa-detail-fade" mode="out-in">
                  <div :key="activeAgent.id" class="twa__mockup-top-inner">
                    <div class="twa__avatars" aria-hidden="true">
                      <span
                        v-for="avatar in activeAgent.mockup.avatars"
                        :key="avatar"
                        class="twa__avatar"
                      >
                        {{ avatar }}
                      </span>
                    </div>

                    <div class="twa__top-actions">
                      <span class="twa__pill-light">
                        {{ activeAgent.mockup.statusLabel }}
                      </span>
                      <span class="twa__pill-dark">
                        {{ activeAgent.mockup.actionBadge }}
                      </span>
                    </div>
                  </div>
                </Transition>
              </div>

              <!-- Main Stationary White Container (only inner details fade) -->
              <div class="twa__mockup-body">
                <Transition name="twa-detail-fade" mode="out-in">
                  <div :key="activeAgent.id" class="twa__mockup-body-inner">
                    <div class="twa__prompt-row">
                      <span>{{ activeAgent.mockup.promptText }}</span>
                      <span class="twa__prompt-arrow" aria-hidden="true">→</span>
                    </div>

                    <div class="twa__result-row">
                      <span class="twa__result-text">
                        {{ activeAgent.mockup.resultLabel }}
                      </span>
                      <span class="twa__result-badge">
                        {{ activeAgent.mockup.resultBadge }}
                      </span>
                    </div>

                    <div class="twa__mockup-footer">
                      <span class="twa__footer-dot" aria-hidden="true">AI</span>
                      <div>
                        <p class="twa__footer-title">
                          {{ activeAgent.mockup.footerTitle }}
                        </p>
                        <p class="twa__footer-sub">
                          {{ activeAgent.mockup.footerSubtitle }}
                        </p>
                      </div>
                    </div>
                  </div>
                </Transition>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Side: Scrolling Content Blocks -->
        <div class="twa__scroll-col">
          <article
            v-for="(agent, index) in agentsList"
            :key="agent.id"
            :ref="(el) => setStepRef(el, index)"
            class="twa__step"
            :class="{ 'is-active': activeIndex === index }"
          >
            <span class="twa__step-tag">
              {{ agent.tag }}
            </span>

            <h3>
              {{ agent.title }}
            </h3>

            <p class="twa__step-desc">
              {{ agent.description }}
            </p>

            <RouterLink :to="agent.ctaHref" class="twa__step-btn">
              <span>{{ agent.ctaText }}</span>
              <span aria-hidden="true">→</span>
            </RouterLink>
          </article>
        </div>
      </div>
    </div>
  </CurvedSection>
</template>