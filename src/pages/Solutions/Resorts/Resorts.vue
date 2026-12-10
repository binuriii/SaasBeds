<script setup>
import { onMounted, onBeforeUnmount } from "vue";
import { RouterLink } from "vue-router";
import InnerHero from "../../../components/InnerPages/InnerHero.vue";
import TestimonialsSection from "../../../components/InnerPages/TestimonialsSection.vue";
import FAQ from "../../../components/FAQ/FAQ.vue";
import AppShowcase from "../../../components/AppShowcase/AppShowcase.vue";
import ResortsIntro from "./ResortsIntro/ResortsIntro.vue";
// import ResortsIncluded from "./ResortsIncluded/ResortsIncluded.vue";
// import ResortsAlsoIncluded from "./ResortsAlsoIncluded/ResortsAlsoIncluded.vue";
import ResortsPricingTeaser from "./ResortsPricingTeaser/ResortsPricingTeaser.vue";
import ResortsSupport from "./ResortsSupport/ResortsSupport.vue";
import { hero, resortsFaq, seo, closingCta } from "./Resorts.js";

let previousTitle, previousDescription, meta, faqSchemaScript;
let createdMeta = false;

onMounted(() => {
  previousTitle = document.title;
  document.title = seo.title;

  meta = document.querySelector('meta[name="description"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "description";
    document.head.appendChild(meta);
    createdMeta = true;
  }
  previousDescription = meta.getAttribute("content");
  meta.setAttribute("content", seo.description);

  // FAQPage structured data (JSON-LD) for SEO
  faqSchemaScript = document.createElement("script");
  faqSchemaScript.type = "application/ld+json";
  faqSchemaScript.setAttribute("data-resorts-faq-schema", "true");
  faqSchemaScript.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: resortsFaq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  });
  document.head.appendChild(faqSchemaScript);
});

onBeforeUnmount(() => {
  if (document.title === seo.title) document.title = previousTitle;
  if (meta?.getAttribute("content") === seo.description) {
    if (createdMeta) meta.remove();
    else if (previousDescription === null) meta.removeAttribute("content");
    else meta.setAttribute("content", previousDescription);
  }
  faqSchemaScript?.remove();
});
</script>

<template>
  <div class="all-features resorts-page">
    <InnerHero v-bind="hero" />
    <ResortsIntro />
    <!-- <ResortsIncluded /> -->
    <!-- <ResortsAlsoIncluded /> -->
    <ResortsPricingTeaser />
    <ResortsSupport />

    <!-- TODO: Confirm whether TestimonialsSection stays or switches to single client quote: "[Resort client quote.]" -->
    <TestimonialsSection />

    <AppShowcase />
    <FAQ v-bind="resortsFaq" />

    <section class="hrf section">
      <div class="container">
        <aside
          class="hrf-related"
          aria-label="Book a demo and explore features"
        >
          <div>
            <h3>{{ closingCta.title }}</h3>
            <p class="lead" style="margin: 0 0 14px">
              {{ closingCta.description }}
            </p>
            <div class="hrf-related-links">
              <RouterLink to="/features/hotel-property-management-system"
                >Property Management System</RouterLink
              >
              <RouterLink to="/features/hotel-reports-analytics"
                >Reports &amp; Analytics</RouterLink
              >
              <a href="https://saasbeds.com/pricing/">See pricing</a>
            </div>
          </div>
          <a class="hrf-related-cta" :href="closingCta.ctaHref">
            {{ closingCta.ctaText }}<span aria-hidden="true">↗</span>
          </a>
        </aside>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hrf-related {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  border-radius: 32px;
  background: #edf3fc;
  padding: clamp(22px, 4vw, 48px);
}

.hrf-related h3 {
  margin: 0 0 12px;
}

.hrf-related-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 24px;
}

.hrf-related-links a {
  color: #153c94;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.hrf-related-cta {
  background: #101010;
  color: #fff;
  border-radius: 999px;
  padding: 12px 22px;
  text-decoration: none;
}
</style>
