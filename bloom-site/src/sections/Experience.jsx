import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { experience } from '../content'
import { WaButton, useMediaQuery } from '../components/ui'
import { ScrollTrigger, prefersReducedMotion } from '../lib/motion'

const SchoolScene = lazy(() => import('../three/SchoolScene'))

/* Sequência de imagens usada no celular (gerada com `npm run frames`) */
export const TOUR_FRAMES = 48
const frameSrc = (i) => `tour/frame-${String(i).padStart(3, '0')}.webp`
const STEP_AT = [0, 0.2, 0.4, 0.7]

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch { return false }
}

/** Fallback leve: desenha o frame certo num <canvas> conforme o scroll. */
function FrameSequence({ progress, near }) {
  const canvas = useRef(null)
  const imgs = useRef([])
  useEffect(() => {
    if (!near || imgs.current.length) return
    const c = canvas.current, ctx = c.getContext('2d')
    let last = -1, raf
    const draw = (i) => {
      const img = imgs.current[i]
      if (!img?.complete || !img.naturalWidth) return false
      const dpr = Math.min(devicePixelRatio, 2)
      const w = c.clientWidth * dpr, h = c.clientHeight * dpr
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h }
      const s = Math.max(w / img.naturalWidth, h / img.naturalHeight)
      const iw = img.naturalWidth * s, ih = img.naturalHeight * s
      ctx.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih)
      return true
    }
    imgs.current = Array.from({ length: TOUR_FRAMES }, (_, i) => {
      const im = new Image(); im.decoding = 'async'; im.src = frameSrc(i)
      if (i === 0) im.onload = () => draw(0)
      return im
    })
    let smooth = 0
    const loop = () => {
      smooth += ((progress.current || 0) - smooth) * 0.2
      const i = Math.round(smooth * (TOUR_FRAMES - 1))
      if (i !== last && draw(i)) last = i
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => cancelAnimationFrame(raf)
  }, [near, progress])
  return <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden="true" />
}

export default function Experience() {
  const section = useRef(null)
  const bar = useRef(null)
  const progress = useRef(0)
  const progressObj = useRef({ current: 0 }).current
  const [step, setStep] = useState(0)
  const [active, setActive] = useState(false)
  const [near, setNear] = useState(false)
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const [mode, setMode] = useState(null) // '3d' | 'frames' | 'static'

  useEffect(() => {
    if (prefersReducedMotion()) return setMode('static')
    setMode(isDesktop && hasWebGL() ? '3d' : 'frames')
  }, [isDesktop])

  // Só baixa o 3D / as imagens quando o visitante começa a rolar e a seção está por perto
  useEffect(() => {
    let inView = false, interacted = window.scrollY > 0
    const check = () => inView && interacted && setNear(true)
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; check() }, { rootMargin: '700px 0px' })
    io.observe(section.current)
    const onInteract = () => { interacted = true; check() }
    const evs = ['scroll', 'wheel', 'touchstart', 'keydown', 'pointerdown']
    evs.forEach((ev) => window.addEventListener(ev, onInteract, { passive: true, once: true }))
    return () => { io.disconnect(); evs.forEach((ev) => window.removeEventListener(ev, onInteract)) }
  }, [])

  useEffect(() => {
    if (mode === 'static') return
    const st = ScrollTrigger.create({
      trigger: section.current, start: 'top top', end: 'bottom bottom',
      onUpdate: (self) => {
        const p = self.progress
        progress.current = p; progressObj.current = p
        if (bar.current) bar.current.style.transform = `scaleX(${p})`
        let s = 0
        STEP_AT.forEach((at, i) => { if (p >= at) s = i })
        setStep((prev) => (prev === s ? prev : s))
      },
      onToggle: (self) => setActive(self.isActive),
    })
    return () => st.kill()
  }, [mode, progressObj])

  const steps = experience.steps

  if (mode === 'static') {
    return (
      <section id="tour" className="bg-navy-900 px-5 py-20 text-white">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2">
          {steps.map((s, i) => (
            <figure key={s.key} className="overflow-hidden rounded-3xl bg-white/5">
              <img src={frameSrc([2, 14, 24, TOUR_FRAMES - 1][i])} alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" />
              <figcaption className="p-6"><h3 className="text-2xl font-extrabold">{s.title}</h3><p className="mt-2 text-white/75">{s.text}</p>
                {s.cta && <WaButton message="Olá! Fiz o tour virtual no site e quero agendar minha aula experimental grátis." className="btn btn-primary mt-4">{s.cta}</WaButton>}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section id="tour" ref={section} className="relative h-[500vh] bg-navy-900" aria-label="Tour virtual pela escola">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* céu em gradiente da marca */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#8FB8F5_0%,#B9A8F5_45%,#F6B6C3_80%,#F8D9C8_100%)]" />
        {near && mode === '3d' && (
          <Suspense fallback={null}>
            <div className="absolute inset-0"><SchoolScene progress={progressObj} active={active || !progress.current} /></div>
          </Suspense>
        )}
        {mode === 'frames' && <FrameSequence progress={progress} near={near} />}

        {/* vinheta para leitura */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(17,27,61,.55)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-900/80 to-transparent" />

        {/* barra de progresso */}
        <div className="absolute inset-x-0 top-0 z-10 h-1.5 bg-white/20">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-[linear-gradient(90deg,#2E7DD7,#6D4AFF,#E0394A)]" />
        </div>

        {/* textos sincronizados */}
        <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-14 sm:px-10 sm:pb-20">
          <div className="mx-auto max-w-6xl">
            <span className="eyebrow !bg-white/15 !text-white backdrop-blur">{experience.eyebrow} · {String(step + 1).padStart(2, '0')}/04</span>
            <div className="relative mt-4 min-h-[13rem] sm:min-h-[12rem]">
              {steps.map((s, i) => (
                <div key={s.key} aria-hidden={i !== step}
                  className="absolute inset-x-0 top-0 transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)]"
                  style={{ opacity: i === step ? 1 : 0, transform: `translateY(${i === step ? 0 : i < step ? -30 : 30}px)`, filter: i === step ? 'none' : 'blur(6px)', pointerEvents: i === step ? 'auto' : 'none' }}>
                  <h2 className="max-w-3xl text-4xl font-black leading-[1.05] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,.35)] sm:text-6xl">{s.title}</h2>
                  <p className="mt-3 max-w-xl text-lg text-white/90">{s.text}</p>
                  {s.cta && <WaButton tabIndex={i === step ? 0 : -1} message="Olá! Fiz o tour virtual no site e quero agendar minha aula experimental grátis." className="btn btn-primary pulse-ring mt-6 !px-8 !py-4">{s.cta}</WaButton>}
                </div>
              ))}
            </div>
            <ol className="mt-2 flex gap-2" aria-label="Etapas do tour">
              {steps.map((s, i) => (
                <li key={s.key} className={`h-1.5 rounded-full transition-all duration-500 ${i === step ? 'w-10 bg-rose' : 'w-4 bg-white/40'}`}><span className="sr-only">{s.title}</span></li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
