import { ref, onMounted, onBeforeUnmount } from 'vue'
// One timer per card. Pause off screen, on hover/focus, or on request.
export function useGuestMotion(root, paused, actions) {
  const visible = new Set(), timers = []
  let observer, media
  const reduced = ref(false)
  const sync = () => { reduced.value = media.matches }
  onMounted(() => {
    media = window.matchMedia('(prefers-reduced-motion: reduce)'); sync()
    media.addEventListener?.('change', sync)
    const cards = Array.from(root.value?.querySelectorAll('[data-ge-motion]') || [])
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target)
      }), { threshold: .1 })
      cards.forEach(el => observer.observe(el))
    } else cards.forEach(el => visible.add(el))
    cards.forEach(el => {
      const action = actions[el.dataset.geMotion]
      if (!action) return
      timers.push(window.setInterval(() => {
        if (paused.value || reduced.value || document.hidden || !visible.has(el) || el.matches(':hover, :focus-within')) return
        action.run()
      }, action.ms))
    })
  })
  onBeforeUnmount(() => { timers.forEach(id => window.clearInterval(id)); observer?.disconnect(); media?.removeEventListener?.('change', sync) })
  return reduced
}
