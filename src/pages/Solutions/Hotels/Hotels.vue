<script setup>
import { onMounted, onBeforeUnmount } from "vue";
import { RouterLink } from "vue-router";
import InnerHero from "../../../components/InnerPages/InnerHero.vue";
import TestimonialsSection from "../../../components/InnerPages/TestimonialsSection.vue";
import FAQ from "../../../components/FAQ/FAQ.vue";
import AppShowcase from "../../../components/AppShowcase/AppShowcase.vue";
import HotelsIncluded from "./HotelsIncluded/HotelsIncluded.vue";
import HotelsAlsoIncluded from "./HotelsAlsoIncluded/HotelsAlsoIncluded.vue";
import { hero, hotelsFaq, seo, closingCta } from "./Hotels.js";
import HotelsIntro from "./HotelsIntro/HotelsIntro.vue";
import HotelsPricingTeaser from "./HotelsPricingTeaser/HotelsPricingTeaser.vue";
import HotelsSupport from "./HotelsSupport/HotelsSupport.vue";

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
  faqSchemaScript.setAttribute("data-hotels-faq-schema", "true");
  faqSchemaScript.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: hotelsFaq.items.map((item) => ({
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
  <div class="all-features hotels-page">
    <InnerHero v-bind="hero" />
    <HotelsIntro />
    <HotelsIncluded />
    <HotelsAlsoIncluded />
    <HotelsSupport />
    <HotelsPricingTeaser />
    

    <!-- TODO: Confirm whether TestimonialsSection stays or switches to single client quote: "[Hotel client quote.]" — [Name, hotel] -->
    <TestimonialsSection />

    <!-- TODO: Add Support Block section here -->

    <AppShowcase />
    <FAQ v-bind="hotelsFaq" />
  </div>
</template>
