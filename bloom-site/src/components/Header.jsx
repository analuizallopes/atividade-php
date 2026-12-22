import { useEffect, useState } from 'react'
import { nav, whatsapp } from '../content'
import { Logo } from './brand'
import { WaButton } from './ui'

/** current: href da página atual (ex.: 'cursos.html') */
export default function Header({ current = 'index.html' }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let last = null
    const onScroll = () => { const v = window.scrollY > 24; if (v !== last) { last = v; setScrolled(v) } }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled && !open
  const isCurrent = (href) => href === current

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${solid ? 'glass shadow-[0_8px_30px_-12px_rgba(27,42,92,.25)]' : 'bg-transparent'}`}>
      <div className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-[height] duration-300 sm:px-6 ${scrolled ? 'h-16' : 'h-20'}`}>
        <a href="index.html" className="flex items-center gap-2.5">
          <Logo size={44} title="" className="drop-shadow" />
          <span className={`font-display text-lg font-extrabold leading-none transition-colors ${solid ? 'text-navy' : 'text-white'}`}>
            Bloom<span className="block text-[10px] font-bold uppercase tracking-[.22em] opacity-70">Language School</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {nav.map((n) => (
            <a key={n.href} href={n.href} aria-current={isCurrent(n.href) ? 'page' : undefined}
              className={`group relative rounded-full px-3 py-2 text-sm font-semibold transition-colors ${solid ? 'text-navy/80 hover:text-navy' : 'text-white/85 hover:text-white'} ${isCurrent(n.href) ? (solid ? '!text-rose' : '!text-white') : ''}`}>
              {n.label}
              <span className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-rose transition-transform duration-300 ${isCurrent(n.href) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <WaButton message={whatsapp.defaultMessage} className="btn btn-primary !hidden !px-5 !py-2.5 sm:!inline-flex">Aula grátis</WaButton>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className={`relative flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden ${open ? 'bg-white text-navy' : solid ? 'bg-navy text-white' : 'bg-white/15 text-white ring-1 ring-white/30'}`}>
            {[0, 1, 2].map((i) => (
              <span key={i} className="absolute h-0.5 w-5 rounded-full bg-current transition-all duration-300"
                style={{ transform: open ? (i === 1 ? 'scaleX(0)' : `rotate(${i === 0 ? 45 : -45}deg)`) : `translateY(${(i - 1) * 6}px)`, opacity: open && i === 1 ? 0 : 1 }} />
            ))}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div id="mobile-menu" className="fixed inset-x-0 top-0 -z-10 h-dvh bg-navy transition-[clip-path] duration-500 ease-out lg:hidden"
        style={{ clipPath: open ? 'circle(150% at calc(100% - 40px) 40px)' : 'circle(0% at calc(100% - 40px) 40px)', visibility: open ? 'visible' : 'hidden', transitionProperty: 'clip-path, visibility' }} aria-hidden={!open}>
        <nav className="relative flex h-full flex-col justify-center gap-1 bg-brand-gradient px-8" aria-label="Menu mobile">
          {nav.map((n, i) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} aria-current={isCurrent(n.href) ? 'page' : undefined}
              className={`font-display text-4xl font-extrabold transition-all duration-500 ${isCurrent(n.href) ? 'text-white' : 'text-white/75'}`}
              style={{ transform: open ? 'none' : 'translateY(30px)', opacity: open ? 1 : 0, transitionDelay: open ? `${120 + i * 50}ms` : '0ms' }}>
              {n.label}
            </a>
          ))}
          <div className="mt-8 transition-opacity duration-500" style={{ opacity: open ? 1 : 0, transitionDelay: open ? '450ms' : '0ms' }}>
            <WaButton message={whatsapp.defaultMessage} tabIndex={open ? 0 : -1}>Agendar aula grátis</WaButton>
          </div>
        </nav>
      </div>
    </header>
  )
}
