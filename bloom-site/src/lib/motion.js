/* Animações leves: só CSS + IntersectionObserver (sem bibliotecas pesadas). */

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Executa `cb` uma vez quando `el` entra na tela. */
export function onVisible(el, cb, rootMargin = '0px 0px -8% 0px') {
  if (!el) return () => {}
  if (!('IntersectionObserver' in window)) { cb(); return () => {} }
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); cb() } }, { rootMargin })
  io.observe(el)
  return () => io.disconnect()
}

/** Entrada das seções: [data-reveal] (left | right | zoom) e [data-stagger] (filhos em cascata). */
export function initReveals(root = document) {
  const html = document.documentElement
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) { html.classList.remove('reveal-ready'); return () => {} }
  html.classList.add('reveal-ready')
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return
      const el = e.target
      io.unobserve(el)
      let n = 1
      if (el.hasAttribute('data-stagger')) {
        const kids = [...el.children]
        kids.forEach((c, i) => c.style.setProperty('--i', i))
        n = kids.length
      }
      el.classList.add('is-in')
      // depois da entrada, devolve as transições normais (hover etc.) aos elementos
      setTimeout(() => el.classList.add('reveal-done'), 900 + n * 90)
    })
  }, { rootMargin: '0px 0px -8% 0px' })
  root.querySelectorAll('[data-reveal]:not(.is-in), [data-stagger]:not(.is-in)').forEach((el) => io.observe(el))
  return () => io.disconnect()
}
