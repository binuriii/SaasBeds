import { onMounted, onBeforeUnmount } from 'vue'

/* Adds .is-visible to every [data-ad-reveal] once it scrolls into view.
   Content stays visible without JS, with reduced motion, or without IntersectionObserver. */
export function useReveal(root) {
  let observer = null

  onMounted(() => {
    if (!root.value) return

    const elements = root.value.querySelectorAll('[data-ad-reveal]')

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach(element => element.classList.add('is-visible'))
      return
    }

    root.value.classList.add('ad--animated')

    observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12 }
    )

    elements.forEach(element => observer.observe(element))
  })

  onBeforeUnmount(() => observer?.disconnect())
}
