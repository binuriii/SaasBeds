import { onMounted, onBeforeUnmount, watch } from 'vue'
export function useCustomerSeo(getSeo) {
  let oldTitle, changes = [], stop
  function restore() { changes.reverse().forEach(fn => fn()); changes = [] }
  function write(selector, tag, attrs, key, value) {
    let node = document.head.querySelector(selector)
    const created = !node
    if (!node) { node = document.createElement(tag); Object.entries(attrs).forEach(([k,v]) => node.setAttribute(k,v)); document.head.appendChild(node) }
    const old = node.getAttribute(key)
    node.setAttribute(key,value)
    changes.push(() => { if (node.getAttribute(key) !== value) return; if (created) node.remove(); else if (old === null) node.removeAttribute(key); else node.setAttribute(key,old) })
  }
  onMounted(() => {
    oldTitle = document.title
    stop = watch(getSeo, s => {
      restore(); document.title = s.title
      write('meta[name="description"]','meta',{name:'description'},'content',s.description)
      write('link[rel="canonical"]','link',{rel:'canonical'},'href',s.canonical)
      write('meta[name="robots"]','meta',{name:'robots'},'content',s.robots || 'index, follow')
      if (s.faq) {
        const node = document.createElement('script'); node.type = 'application/ld+json'
        node.textContent = JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:s.faq.map(item=>({'@type':'Question',name:item.question,acceptedAnswer:{'@type':'Answer',text:item.answer}}))})
        document.head.appendChild(node); changes.push(()=>node.remove())
      }
    }, { immediate:true })
  })
  onBeforeUnmount(() => { stop?.(); restore(); if (oldTitle !== undefined) document.title = oldTitle })
}
export function useCustomerReveal(root) {
  let observer
  onMounted(() => {
    if (!root.value || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    observer = new IntersectionObserver(entries => entries.forEach(({target,isIntersecting})=>target.classList.toggle('is-visible',isIntersecting)),{threshold:.12})
    root.value.classList.add('cst--motion')
    root.value.querySelectorAll('[data-cst-reveal]').forEach(el=>observer.observe(el))
  })
  onBeforeUnmount(()=>observer?.disconnect())
}
