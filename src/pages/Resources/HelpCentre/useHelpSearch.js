import { ref, computed, nextTick } from 'vue'
import { categories, answers } from './HelpCentreData.js'

/* Shared (module-level) state so the hero search
   and the topic cards control the same results. */

const query = ref('')
const activeCategory = ref('')

export const categoryName = slug =>
  categories.find(category => category.slug === slug)?.title || ''

export function useHelpSearch() {
  const showResults = computed(() =>
    Boolean(query.value.trim() || activeCategory.value)
  )

  const activeTitle = computed(() =>
    categoryName(activeCategory.value)
  )

  const counts = computed(() => {
    const map = {}

    answers.forEach(item => {
      map[item.category] = (map[item.category] || 0) + 1
    })

    return map
  })

  const results = computed(() => {
    const terms = query.value
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)

    return answers.filter(item => {
      if (
        activeCategory.value &&
        item.category !== activeCategory.value
      ) {
        return false
      }

      const haystack = (
        item.question +
        ' ' +
        item.answer +
        ' ' +
        categoryName(item.category)
      ).toLowerCase()

      return terms.every(term => haystack.includes(term))
    })
  })

  function scrollToResults() {
    nextTick(() => {
      const reduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches

      document.getElementById('hch-results')?.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'center'
      })
    })
  }

  function selectCategory(slug) {
    activeCategory.value =
      activeCategory.value === slug ? '' : slug

    if (activeCategory.value) scrollToResults()
  }

  function searchFor(term) {
    query.value = term
    activeCategory.value = ''
    scrollToResults()
  }

  function clearAll() {
    query.value = ''
    activeCategory.value = ''
  }

  return {
    query,
    activeCategory,
    activeTitle,
    showResults,
    counts,
    results,
    selectCategory,
    searchFor,
    clearAll,
    scrollToResults
  }
}
