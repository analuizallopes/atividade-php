import { useLayoutEffect, useRef } from 'react'
import { Quote } from 'lucide-react'
import { about, directors, stats } from '../content'
import { Icon, Photo, SectionHeading } from '../components/ui'
import { Logo } from '../components/brand'
import { gsap, prefersReducedMotion } from '../lib/motion'

export function About() {
  const tl = useRef(null)
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-tl-line]', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: tl.current, start: 'top 70%', end: 'bottom 60%', scrub: true } })
      gsap.utils.toArray('[data-tl-item]').forEach((el, i) => {
        gsap.from(el, { opacity: 0, x: i % 2 ? 60 : -60, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 82%', once: true } })
      })
      gsap.from('[data-mission] span', { opacity: 0.12, stagger: 0.04, ease: 'none', scrollTrigger: { trigger: '[data-mission]', start: 'top 80%', end: 'bottom 55%', scrub: true } })
    }, tl.current.parentElement)
    return () => ctx.revert()
  }, [])

  return (
    <section id="sobre" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} subtitle={about.intro} />

        {/* Linha do tempo */}
        <div ref={tl} className="relative mx-auto mt-16 max-w-4xl">
          <div className="absolute left-5 top-0 h-full w-1 rounded-full bg-navy/10 md:left-1/2 md:-translate-x-1/2" />
          <div data-tl-line className="absolute left-5 top-0 h-full w-1 origin-top rounded-full bg-[linear-gradient(180deg,#2E7DD7,#6D4AFF,#E0394A)] md:left-1/2 md:-translate-x-1/2" />
          <ol className="space-y-10">
            {about.timeline.map((m, i) => (
              <li key={m.year} data-tl-item className={`relative pl-16 md:w-1/2 md:pl-0 ${i % 2 ? 'md:ml-auto md:pl-14' : 'md:pr-14 md:text-right'}`}>
                <span className={`absolute left-0 top-1 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[11px] font-black text-rose shadow-lg ring-4 ring-cream md:top-2 ${i % 2 ? 'md:-left-[22px]' : 'md:left-auto md:-right-[22px]'}`}>
                  <span className="h-3 w-3 rounded-full bg-rose" />
                </span>
                <div className="rounded-3xl bg-white p-6 shadow-[0_20px_50px_-25px_rgba(27,42,92,.35)] transition-transform duration-500 hover:-translate-y-1">
                  <span className="font-display text-3xl font-black text-gradient">{m.year}</span>
                  <h3 className="mt-1 text-xl font-extrabold">{m.title}</h3>
                  <p className="mt-2 text-navy/70">{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Missão */}
        <div className="relative mx-auto mt-28 max-w-5xl text-center">
          <span className="eyebrow">Nossa missão</span>
          <p data-mission className="mt-6 font-display text-3xl font-black leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
            {about.mission.split(' ').map((w, i) => <span key={i} className={i % 5 === 2 ? 'text-rose' : ''}>{w} </span>)}
          </p>
        </div>

        {/* Diferenciais */}
        <div data-stagger className="mt-24 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {about.differentials.map((d, i) => (
            <article key={d.title} className="group relative overflow-hidden rounded-3xl bg-white p-7 shadow-[0_20px_50px_-30px_rgba(27,42,92,.4)] ring-1 ring-navy/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-25px_rgba(109,74,255,.45)]">
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand-gradient opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30" />
              <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 ${['bg-navy', 'bg-rose', 'bg-violet', 'bg-sky'][i % 4]}`}>
                <Icon name={d.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-5 text-xl font-extrabold">{d.title}</h3>
              <p className="mt-2 text-navy/70">{d.text}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Certificações e parcerias */}
      {about.partners.length > 0 && (
        <div className="mt-24" data-reveal>
          <p className="mb-6 text-center text-xs font-bold uppercase tracking-[.25em] text-navy/50">{about.partnersTitle}</p>
          <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
            <div className="marquee flex w-max gap-5">
              {[...about.partners, ...about.partners].map((p, i) => (
                <div key={i} aria-hidden={i >= about.partners.length} className="flex h-20 min-w-56 items-center justify-center gap-3 rounded-2xl border border-navy/10 bg-white px-6 font-display font-extrabold text-navy/70">
                  {p.logo ? <img src={p.logo} alt={p.name} className="max-h-12" loading="lazy" /> : <><span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy/5 text-lg">🏅</span>{p.name}</>}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export function Directors() {
  const root = useRef(null)
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-parallax-img]', { yPercent: -12 }, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.from('[data-sign]', { attr: { width: 0 }, duration: 2.2, ease: 'power2.inOut', scrollTrigger: { trigger: '[data-sign]', start: 'top 85%', once: true } })
    }, root)
    return () => ctx.revert()
  }, [])
  const [n1, n2] = directors.names
  return (
    <section id="diretores" ref={root} className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-2">
        <div className="relative" data-reveal="left">
          <div className="absolute -inset-4 rotate-[-3deg] rounded-[2.5rem] bg-brand-gradient opacity-90" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl">
            <div data-parallax-img className="absolute inset-[-14%_0]">
              <Photo src={directors.photo} alt={`Foto dos diretores ${n1} e ${n2}`} emoji="💑" caption="Foto do casal" seed={4} className="[&>span]:!text-7xl" />
            </div>
          </div>
          <div className="absolute -bottom-6 -right-3 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-xl sm:-right-6">
            <Logo size={44} />
            <div className="text-sm leading-tight"><b className="font-display">{n1} &amp; {n2}</b><span className="block text-navy/60">Fundadores da Bloom</span></div>
          </div>
        </div>
        <div>
          <SectionHeading eyebrow={directors.eyebrow} title={directors.title} center={false} />
          <div className="space-y-4 text-lg leading-relaxed text-navy/75" data-reveal>
            {directors.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
          <blockquote className="relative mt-10 rounded-3xl bg-navy p-8 text-white" data-reveal="zoom">
            <Quote className="absolute -top-5 left-6 h-10 w-10 rounded-full bg-rose p-2 text-white" />
            <p className="font-display text-xl font-bold leading-snug sm:text-2xl">“{directors.quote}”</p>
          </blockquote>
          <div className="mt-8 flex items-end gap-6">
            <svg viewBox="0 0 420 90" className="h-20 w-auto max-w-full" role="img" aria-label={`Assinatura de ${n1} e ${n2}`}>
              <defs><clipPath id="sig-clip"><rect data-sign x="0" y="0" width="420" height="90" /></clipPath></defs>
              <text x="4" y="62" clipPath="url(#sig-clip)" fontFamily="Caveat, cursive" fontSize="58" fill="#1B2A5C">{n1} &amp; {n2}</text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

function Counter({ value, suffix }) {
  const el = useRef(null)
  useLayoutEffect(() => {
    if (prefersReducedMotion()) { el.current.textContent = value.toLocaleString('pt-BR') + suffix; return }
    const o = { v: 0 }
    const t = gsap.to(o, {
      v: value, duration: 2.2, ease: 'power3.out',
      onUpdate: () => { if (el.current) el.current.textContent = Math.round(o.v).toLocaleString('pt-BR') + suffix },
      scrollTrigger: { trigger: el.current, start: 'top 90%', once: true },
    })
    return () => t.kill()
  }, [value, suffix])
  return <span ref={el}>0{suffix}</span>
}

export function Stats() {
  return (
    <section aria-label="Números da Bloom" className="relative overflow-hidden bg-brand-gradient py-20 text-white">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      <dl data-stagger className="relative mx-auto grid max-w-6xl grid-cols-2 gap-y-12 px-5 text-center lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col">
            <dt className="order-2 mt-2 text-sm font-semibold uppercase tracking-[.15em] text-white/75">{s.label}</dt>
            <dd className="font-display text-5xl font-black sm:text-6xl"><Counter value={s.value} suffix={s.suffix} /></dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
