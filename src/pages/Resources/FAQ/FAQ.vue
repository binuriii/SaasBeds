
<script setup>
import { computed, ref, watch, onMounted, onBeforeUnmount } from "vue";
import { getFaqContent, faqSeo, faqGroups } from "./FAQ.js";

const props = defineProps({
  pageKey: {
    type: String,
    default: "faq",
  },
  title: {
    type: String,
    default: "",
  },
  description: {
    type: String,
    default: "",
  },
  items: {
    type: Array,
    default: () => [],
  },
});

const faqContent = computed(() => getFaqContent(props.pageKey));
const faqTitle = computed(() => props.title || faqContent.value.title);
const faqDescription = computed(
  () => props.description || faqContent.value.description
);
const faqItems = computed(() =>
  props.items.length ? props.items : faqContent.value.items
);

const selectedTopic = ref("All");
const openId = ref(faqItems.value[0]?.id ?? null);

const availableTopics = computed(() =>
  faqGroups.filter((group) =>
    faqItems.value.some((item) => item.group === group)
  )
);

const visibleItems = computed(() =>
  selectedTopic.value === "All"
    ? faqItems.value
    : faqItems.value.filter(
        (item) => item.group === selectedTopic.value
      )
);

const columns = computed(() => {
  const middle = Math.ceil(visibleItems.value.length / 2);

  return [
    visibleItems.value.slice(0, middle),
    visibleItems.value.slice(middle),
  ].filter((column) => column.length);
});

const selectTopic = (topic) => {
  selectedTopic.value = topic;

  const firstItem =
    topic === "All"
      ? faqItems.value[0]
      : faqItems.value.find((item) => item.group === topic);

  openId.value = firstItem?.id ?? null;
};

const toggleFaq = (id) => {
  openId.value = openId.value === id ? null : id;
};

watch(faqItems, (items) => {
  selectedTopic.value = "All";
  openId.value = items[0]?.id ?? null;
});

const root = ref(null);
const entered = ref(false);
let observer = null;

const schemaQuestions = computed(() =>
  faqItems.value.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  }))
);

let schemaScript = null;

const updateSchema = () => {
  if (typeof document === "undefined") return;

  if (!schemaScript) {
    schemaScript = document.querySelector(
      'script[data-saasbeds-faq-schema="true"]'
    );
  }

  if (!schemaScript) {
    schemaScript = document.createElement("script");
    schemaScript.type = "application/ld+json";
    schemaScript.dataset.saasbedsFaqSchema = "true";
    document.head.appendChild(schemaScript);
  }

  schemaScript.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: schemaQuestions.value,
  });
};

watch(schemaQuestions, updateSchema, { deep: true });

onMounted(() => {
  document.title = faqSeo.title;

  let descriptionTag = document.querySelector(
    'meta[name="description"]'
  );

  if (!descriptionTag) {
    descriptionTag = document.createElement("meta");
    descriptionTag.name = "description";
    document.head.appendChild(descriptionTag);
  }

  descriptionTag.content = faqSeo.description;
  updateSchema();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    entered.value = true;
    return;
  }

  if (!root.value || !("IntersectionObserver" in window)) {
    entered.value = true;
    return;
  }

  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        entered.value = true;
        observer?.disconnect();
      }
    },
    { threshold: 0.15 }
  );

  observer.observe(root.value);
});

onBeforeUnmount(() => {
  observer?.disconnect();
});
</script>

<template>
  <section
    id="faq"
    ref="root"
    class="section faq"
    :class="{ 'is-in': entered }"
    aria-labelledby="faq-title"
  >
    <div class="container">

      <div class="faq__head stack reveal">
        <h1 id="faq-title">{{ faqTitle }}</h1>
        <p class="lead text-muted">
          {{ faqDescription }}
        </p>
      </div>

      <nav class="faq__topics" aria-label="FAQ topics">
        <button
          type="button"
          class="faq__topic"
          :class="{ 'is-active': selectedTopic === 'All' }"
          :aria-pressed="selectedTopic === 'All'"
          @click="selectTopic('All')"
        >
          All
        </button>

        <button
          v-for="topic in availableTopics"
          :key="topic"
          type="button"
          class="faq__topic"
          :class="{ 'is-active': selectedTopic === topic }"
          :aria-pressed="selectedTopic === topic"
          @click="selectTopic(topic)"
        >
          {{ topic }}
        </button>
      </nav>

      <div class="faq__list">
        <div
          v-for="(column, columnIndex) in columns"
          :key="`${selectedTopic}-${columnIndex}`"
          class="faq__column"
        >
          <article
            v-for="(item, i) in column"
            :key="item.id"
            class="faq__item"
            :class="{ 'is-open': openId === item.id }"
            :style="{ '--i': i + columnIndex }"
          >
            <h2 class="faq__q">
              <button
                class="faq__btn"
                type="button"
                :aria-expanded="openId === item.id"
                :aria-controls="`faq-panel-${item.id}`"
                @click="toggleFaq(item.id)"
              >
                <span class="faq__question">
                  {{ item.question }}
                </span>

                <span class="faq__icon" aria-hidden="true">
                  <span class="faq__plus">+</span>
                  <span class="faq__close">×</span>
                </span>
              </button>
            </h2>

            <div
              :id="`faq-panel-${item.id}`"
              class="faq__a"
              :aria-hidden="openId !== item.id"
              :inert="openId !== item.id"
            >
              <div class="faq__a-inner">
                <p>{{ item.answer }}</p>

                <a
                  v-if="item.link"
                  class="faq__link"
                  :href="item.link.href"
                >
                  {{ item.link.label }}
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped src="./FAQ.css"></style>
