import { onMounted, onBeforeUnmount } from 'vue'

// Observe individual cards. Content is visible without JS and with reduced motion.
export function useGuestReveal(root) {
  let observer
  onMounted(() => {
    if (!root.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const elements = root.value.querySelectorAll('[data-ge-reveal]')
    if (!elements.length) return
    root.value.classList.add('ge--animated')
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle('is-visible', entry.isIntersecting))
    }, { threshold: 0.08 })
    elements.forEach(el => observer.observe(el))
  })
  onBeforeUnmount(() => observer?.disconnect())
}
