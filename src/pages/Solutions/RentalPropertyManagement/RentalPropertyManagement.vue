<script setup>
import { onMounted, onBeforeUnmount } from "vue";
import { RouterLink } from "vue-router";
import InnerHero from "../../../components/InnerPages/InnerHero.vue";
import TestimonialsSection from "../../../components/InnerPages/TestimonialsSection.vue";
import FAQ from "../../../components/FAQ/FAQ.vue";
import AppShowcase from "../../../components/AppShowcase/AppShowcase.vue";
import RentalPropertyMgmtIntro from "./RentalPropertyMgmtIntro/RentalPropertyMgmtIntro.vue";
import RentalPropertyMgmtIncluded from "./RentalPropertyMgmtIncluded/RentalPropertyMgmtIncluded.vue";
import {
  hero,
  rentalPropertyMgmtFaq,
  seo,
  closingCta,
} from "./RentalPropertyManagement.js";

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

  faqSchemaScript = document.createElement("script");
  faqSchemaScript.type = "application/ld+json";
  faqSchemaScript.setAttribute("data-rpm-faq-schema", "true");
  faqSchemaScript.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: rentalPropertyMgmtFaq.items.map((item) => ({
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
  <div class="all-features rental-property-management-page">
    <InnerHero v-bind="hero" />
    <RentalPropertyMgmtIntro />
    <RentalPropertyMgmtIncluded />
    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="rentalPropertyMgmtFaq" />
  </div>
</template>
