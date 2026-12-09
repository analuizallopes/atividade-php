import { useEffect, useRef, useState } from 'react'
import { whatsapp } from '../content'
import { WaButton } from './ui'

export function WhatsAppFloat() {
  return (
    <WaButton message={whatsapp.defaultMessage} aria-label="Falar com a Bloom no WhatsApp"
      className="pulse-ring btn fixed bottom-5 right-5 z-40 !h-14 !w-14 !rounded-full !p-0 text-[#25D366] [&>svg]:!h-7 [&>svg]:!w-7 [&>svg]:text-white bg-[#25D366] shadow-[0_12px_30px_-8px_rgba(37,211,102,.7)]">
      <span className="sr-only">WhatsApp</span>
    </WaButton>
  )
}

export function Toaster() {
  const [msg, setMsg] = useState('')
  useEffect(() => {
    let t
    const h = (e) => { setMsg(e.detail); clearTimeout(t); t = setTimeout(() => setMsg(''), 3800) }
    window.addEventListener('bloom:toast', h)
    return () => { window.removeEventListener('bloom:toast', h); clearTimeout(t) }
  }, [])
  return (
    <div role="status" aria-live="polite" className={`fixed bottom-24 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white shadow-xl transition-all duration-500 ${msg ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}>
      {msg}
    </div>
  )
}

/** Cursor personalizado com rastro em gradiente (somente desktop). */
export function Cursor() {
  const canvas = useRef(null)
  const dot = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.documentElement.classList.add('has-cursor')
    const c = canvas.current, ctx = c.getContext('2d')
    let w, h, raf
    const dpr = Math.min(window.devicePixelRatio, 2)
    const resize = () => { w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr; c.style.width = innerWidth + 'px'; c.style.height = innerHeight + 'px' }
    resize()
    const pts = []
    const mouse = { x: -100, y: -100 }, pos = { x: -100, y: -100 }
    let hover = false, visible = false, sc = 1
    const move = (e) => {
      mouse.x = e.clientX; mouse.y = e.clientY; visible = true
      hover = !!e.target.closest?.('a, button, [role="button"], input, select, textarea, label, .tilt, .flip')
    }
    const leave = () => { visible = false }
    const loop = () => {
      pos.x += (mouse.x - pos.x) * 0.35; pos.y += (mouse.y - pos.y) * 0.35
      pts.push({ x: pos.x, y: pos.y })
      if (pts.length > 22) pts.shift()
      ctx.clearRect(0, 0, w, h)
      if (visible && pts.length > 1) {
        const g = ctx.createLinearGradient(pts[0].x * dpr, pts[0].y * dpr, pos.x * dpr, pos.y * dpr)
        g.addColorStop(0, 'rgba(46,125,215,0)'); g.addColorStop(.5, 'rgba(109,74,255,.55)'); g.addColorStop(1, 'rgba(224,57,74,.9)')
        ctx.lineCap = 'round'; ctx.lineJoin = 'round'
        for (let i = 1; i < pts.length; i++) {
          ctx.beginPath(); ctx.strokeStyle = g; ctx.lineWidth = (i / pts.length) * 7 * dpr
          ctx.moveTo(pts[i - 1].x * dpr, pts[i - 1].y * dpr); ctx.lineTo(pts[i].x * dpr, pts[i].y * dpr); ctx.stroke()
        }
      }
      if (dot.current) {
        sc += ((hover ? 2.4 : 1) - sc) * 0.2
        dot.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%) scale(${sc})`
        dot.current.style.opacity = visible ? 1 : 0
      }
      raf = requestAnimationFrame(loop)
    }
    loop()
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('mouseleave', leave)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf); document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move); document.removeEventListener('mouseleave', leave); window.removeEventListener('resize', resize)
    }
  }, [])
  return (
    <>
      <canvas ref={canvas} className="pointer-events-none fixed inset-0 z-[70] hidden [@media(pointer:fine)]:block" aria-hidden="true" />
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[71] hidden h-3.5 w-3.5 rounded-full border-2 border-white bg-rose opacity-0 shadow-[0_0_0_2px_rgba(224,57,74,.35)] transition-opacity duration-300 [@media(pointer:fine)]:block motion-reduce:!hidden" aria-hidden="true" />
    </>
  )
}
