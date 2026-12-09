import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export let lenis = null

export function initSmoothScroll() {
  if (prefersReducedMotion() || lenis) return
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
}

export function scrollToHash(hash) {
  const el = document.querySelector(hash)
  if (!el) return
  if (lenis) {
    // segunda passada corrige a posição caso seções no caminho tenham mudado de altura
    // o Lenis já respeita o scroll-margin-top (80px) definido no CSS das seções
    lenis.scrollTo(el, {
      duration: 1.4,
      onComplete: () => { if (Math.abs(el.getBoundingClientRect().top - 80) > 4) lenis.scrollTo(el, { duration: 0.5 }) },
    })
  } else el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

/** Animações de entrada: [data-reveal] e [data-stagger] (filhos em cascata).
 *  O estado inicial (invisível) vem do CSS (html.reveal-ready), sem custo de JS no carregamento;
 *  o IntersectionObserver dispara o tween GSAP, que limpa os estilos inline no fim. */
export function initReveals(root = document) {
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    document.documentElement.classList.remove('reveal-ready')
    return () => {}
  }
  document.documentElement.classList.add('reveal-ready')
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return
      const el = e.target
      io.unobserve(el)
      const stagger = el.hasAttribute('data-stagger')
      const targets = stagger ? [...el.children] : [el]
      const type = el.dataset.reveal
      const from = stagger ? { opacity: 0, y: 60, scale: 0.96, rotate: el.dataset.stagger === 'tilt' ? -3 : 0 } : { opacity: 0, y: 48 }
      if (type === 'left') Object.assign(from, { x: -60, y: 0 })
      if (type === 'right') Object.assign(from, { x: 60, y: 0 })
      if (type === 'zoom') Object.assign(from, { scale: 0.9, y: 20 })
      el.classList.add('is-in')
      gsap.from(targets, {
        ...from, duration: stagger ? 0.9 : 1, stagger: stagger ? 0.12 : 0, ease: 'power3.out',
        clearProps: 'opacity,transform,translate,rotate,scale',
      })
    })
  }, { rootMargin: '0px 0px -8% 0px' })
  const els = root.querySelectorAll('[data-reveal]:not(.is-in), [data-stagger]:not(.is-in)')
  els.forEach((el) => io.observe(el))
  return () => io.disconnect()
}

export { gsap, ScrollTrigger }
