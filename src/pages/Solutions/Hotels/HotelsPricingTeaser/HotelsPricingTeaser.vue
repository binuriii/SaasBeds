<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { pricingTeaser } from "./HotelsPricingTeaserData.js";
import "./HotelsPricingTeaser.css";

const root = ref(null);
let observer;

onMounted(() => {
  if (!root.value) return;
  const elements = root.value.querySelectorAll("[data-hpt-reveal]");
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  root.value.classList.add("hpt--animated");
  observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) =>
        entry.target.classList.toggle("is-visible", entry.isIntersecting),
      ),
    { threshold: 0.1 },
  );
  elements.forEach((el) => observer.observe(el));
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <section class="hpt-section section" aria-labelledby="hotels-pricing-title">
    <div class="container">
      <div ref="root" class="hpt">
        <div class="hpt__banner" data-hpt-reveal>
          <div class="hpt__glow" aria-hidden="true"></div>

          <!-- Left: Headline + value highlights -->
          <div class="hpt__copy">
            <span class="hpt__pill"><i></i>{{ pricingTeaser.eyebrow }}</span>
            <h2 id="hotels-pricing-title">{{ pricingTeaser.title }}</h2>
            <p class="lead">{{ pricingTeaser.description }}</p>

            <ul class="hpt__checks">
              <li
                v-for="(item, index) in pricingTeaser.highlights"
                :key="item"
                class="hpt__check"
                :style="{ '--i': index }"
              >
                <span class="hpt__check-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                </span>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

          <!-- Right: Crisp floating pricing action card -->
          <div class="hpt__card" data-hpt-reveal>
            <div class="hpt__card-head">
              <span class="hpt__card-badge">{{
                pricingTeaser.card.badge
              }}</span>
              <span class="hpt__card-dot" aria-hidden="true"></span>
            </div>

            <h3>{{ pricingTeaser.card.title }}</h3>
            <p>{{ pricingTeaser.card.subtitle }}</p>

            <div class="hpt__tiers" aria-label="Supported hotel sizes">
              <span v-for="tier in pricingTeaser.card.tiers" :key="tier">{{
                tier
              }}</span>
            </div>

            <div class="hpt__actions">
              <a
                class="hpt__btn hpt__btn--primary"
                :href="pricingTeaser.card.primaryHref"
              >
                {{ pricingTeaser.card.primaryText }}
                <span aria-hidden="true">↗</span>
              </a>
              <a
                class="hpt__btn hpt__btn--ghost"
                :href="pricingTeaser.card.secondaryHref"
              >
                {{ pricingTeaser.card.secondaryText }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
