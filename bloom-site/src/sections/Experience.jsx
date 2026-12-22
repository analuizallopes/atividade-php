import { useEffect, useRef, useState } from 'react'
import { experience } from '../content'
import { WaButton } from '../components/ui'
import { prefersReducedMotion } from '../lib/motion'

/* Tour "Entrando na escola": sequência de imagens tiradas da cena 3D (npm run frames).
   Muito mais leve que renderizar 3D em tempo real e funciona igual em qualquer aparelho. */
export const TOUR_FRAMES = 48
const STEP_AT = [0, 0.2, 0.4, 0.7]
const src = (set, i) => `tour/${set}-${String(i).padStart(3, '0')}.webp`
const TOUR_MSG = 'Olá! Fiz o tour virtual no site e quero agendar minha aula experimental grátis.'

/** Desenha no <canvas> o quadro certo para o progresso do scroll. */
function useFrameSequence(canvas, progress, start) {
  useEffect(() => {
    if (!start) return
    const c = canvas.current, ctx = c.getContext('2d')
    const set = c.clientWidth >= c.clientHeight ? 'wide' : 'frame'
    const imgs = []
    let last = -1, raf = 0, smooth = progress.current
    const draw = (i) => {
      const img = imgs[i]
      if (!img?.complete || !img.naturalWidth) return false
      const dpr = Math.min(devicePixelRatio, 1.5)
      const w = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr)
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h }
      const s = Math.max(w / img.naturalWidth, h / img.naturalHeight)
      const iw = img.naturalWidth * s, ih = img.naturalHeight * s
      ctx.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih)
      return true
    }
    // carrega primeiro alguns quadros-chave e depois o resto, sem travar a página
    const order = [0, 12, 24, 36, 47, ...Array.from({ length: TOUR_FRAMES }, (_, i) => i)]
    order.forEach((i) => {
      if (imgs[i]) return
      const im = new Image(); im.decoding = 'async'; im.src = src(set, i)
      im.onload = () => { if (last === -1 || Math.abs(i - Math.round(smooth * (TOUR_FRAMES - 1))) < 2) last = -2 }
      imgs[i] = im
    })
    const loop = () => {
      raf = 0
      smooth += (progress.current - smooth) * 0.25
      if (Math.abs(progress.current - smooth) < 0.0005) smooth = progress.current
      let i = Math.round(smooth * (TOUR_FRAMES - 1))
      // se o quadro ainda não chegou, usa o mais próximo já carregado
      for (let d = 0; d < TOUR_FRAMES && !(imgs[i]?.complete && imgs[i].naturalWidth); d++) i = Math.max(0, i - 1)
      if (i !== last && draw(i)) last = i
      if (smooth !== progress.current || last < 0) raf = requestAnimationFrame(loop)
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop) }
    progress.kick = kick
    imgs.forEach((im) => im.addEventListener('load', kick))
    const onResize = () => { last = -2; kick() }
    window.addEventListener('resize', onResize)
    kick()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); progress.kick = null }
  }, [canvas, progress, start])
}

export default function Experience() {
  const section = useRef(null)
  const canvas = useRef(null)
  const bar = useRef(null)
  const progress = useRef(0)
  const [step, setStep] = useState(0)
  const [start, setStart] = useState(false)
  const [reduced] = useState(prefersReducedMotion)

  useEffect(() => {
    if (reduced) return
    // começa a baixar as imagens só quando a seção se aproxima da tela
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStart(true); io.disconnect() } }, { rootMargin: '600px 0px' })
    io.observe(section.current)
    let ticking = false
    const update = () => {
      ticking = false
      const r = section.current.getBoundingClientRect()
      const total = r.height - window.innerHeight
      const p = Math.min(1, Math.max(0, -r.top / total))
      if (p === progress.current) return
      progress.current = p
      if (bar.current) bar.current.style.transform = `scaleX(${p})`
      let s = 0
      STEP_AT.forEach((at, i) => { if (p >= at) s = i })
      setStep((prev) => (prev === s ? prev : s))
      progress.kick?.()
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [reduced])

  useFrameSequence(canvas, progress, start)
  const steps = experience.steps

  if (reduced) {
    return (
      <section id="tour" className="no-cv bg-navy-900 px-5 py-20 text-white">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2">
          {steps.map((s, i) => (
            <figure key={s.key} className="overflow-hidden rounded-3xl bg-white/5">
              <img src={src('wide', [2, 14, 24, TOUR_FRAMES - 1][i])} alt="" className="aspect-video w-full object-cover" loading="lazy" />
              <figcaption className="p-6"><h3 className="text-2xl font-extrabold">{s.title}</h3><p className="mt-2 text-white/75">{s.text}</p>
                {s.cta && <WaButton message={TOUR_MSG} className="btn btn-primary mt-4">{s.cta}</WaButton>}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section id="tour" ref={section} className="relative h-[420vh] bg-navy-900" aria-label="Tour virtual pela escola">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#8FB8F5_0%,#B9A8F5_45%,#F6B6C3_80%,#F8D9C8_100%)]" />
        <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden="true" />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-navy-900/85 via-navy-900/30 to-transparent" />

        <div className="absolute inset-x-0 top-0 z-10 h-1.5 bg-white/20">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-[linear-gradient(90deg,#2E7DD7,#6D4AFF,#E0394A)]" />
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-14 sm:px-10 sm:pb-20">
          <div className="mx-auto max-w-6xl">
            <span className="eyebrow !bg-white/15 !text-white">{experience.eyebrow} · {String(step + 1).padStart(2, '0')}/04</span>
            <div className="relative mt-4 min-h-[13rem] sm:min-h-[12rem]">
              {steps.map((s, i) => (
                <div key={s.key} aria-hidden={i !== step}
                  className="absolute inset-x-0 top-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(.2,.8,.2,1)]"
                  style={{ opacity: i === step ? 1 : 0, transform: `translateY(${i === step ? 0 : i < step ? -30 : 30}px)`, pointerEvents: i === step ? 'auto' : 'none' }}>
                  <h2 className="max-w-3xl text-4xl font-black leading-[1.05] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,.35)] sm:text-6xl">{s.title}</h2>
                  <p className="mt-3 max-w-xl text-lg text-white/90">{s.text}</p>
                  {s.cta && <WaButton tabIndex={i === step ? 0 : -1} message={TOUR_MSG} className="btn btn-primary pulse-ring mt-6 !px-8 !py-4">{s.cta}</WaButton>}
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
