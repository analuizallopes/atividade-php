import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Sparkles, X } from 'lucide-react'
import { about, directors, stats } from '../content'
import { Icon, Photo, SectionHeading, WaButton } from '../components/ui'
import { Logo } from '../components/brand'
import { onVisible, prefersReducedMotion } from '../lib/motion'

const thumb = (src) => src.replace(/\.webp$/, '-p.webp')

/** Grade de fotos do projeto da nova sede, com visualização ampliada. */
function CampusGallery({ title, items }) {
  const [open, setOpen] = useState(null)
  const go = (d) => setOpen((o) => (o + d + items.length) % items.length)
  useEffect(() => {
    if (open === null) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    window.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.documentElement.style.overflow = '' }
  }, [open])
  return (
    <div className="relative mx-auto mt-16 max-w-7xl px-5 sm:px-6">
      <h3 className="text-center text-2xl font-extrabold sm:text-3xl" data-reveal>{title}</h3>
      <p className="mt-2 text-center text-sm text-white/60" data-reveal>Imagens do projeto · toque para ampliar</p>
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" data-stagger>
        {items.map((g, i) => (
          <li key={g.src}>
            <button type="button" onClick={() => setOpen(i)} className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl ring-1 ring-white/10">
              <img src={thumb(g.src)} alt={`Nova sede: ${g.caption}`} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-900/90 to-transparent p-3 pt-8 text-left text-sm font-bold">{g.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={items[open].caption} className="fixed inset-0 z-[90] flex items-center justify-center bg-navy-900/95 p-4 animate-[fadeIn_.25s_ease_both]" onClick={() => setOpen(null)}>
          <figure className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img src={items[open].src} alt={`Nova sede: ${items[open].caption}`} className="max-h-[80vh] w-full rounded-2xl object-contain" />
            <figcaption className="mt-3 text-center font-display font-bold">{items[open].caption} <span className="text-white/50">· {open + 1}/{items.length}</span></figcaption>
          </figure>
          <button type="button" aria-label="Fechar" onClick={() => setOpen(null)} className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"><X className="h-5 w-5" /></button>
          <button type="button" aria-label="Foto anterior" onClick={(e) => { e.stopPropagation(); go(-1) }} className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"><ChevronLeft className="h-6 w-6" /></button>
          <button type="button" aria-label="Próxima foto" onClick={(e) => { e.stopPropagation(); go(1) }} className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"><ChevronRight className="h-6 w-6" /></button>
        </div>
      )}
    </div>
  )
}

/** Destaque da nova sede própria (página inicial e A Escola). */
export function NewCampus() {
  const c = about.newCampus
  if (!c?.enabled) return null
  return (
    <section id="nova-sede" className="no-cv relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28">
      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-rose/30 glow" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-violet/30 glow" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-2">
        <div data-reveal="left">
          <span className="eyebrow !bg-rose !text-white"><Sparkles className="h-3.5 w-3.5" />{c.eyebrow}</span>
          <h2 className="mt-4 text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">{c.title}</h2>
          <p className="mt-5 max-w-xl text-lg text-white/80">{c.text}</p>
          <WaButton message={c.message} className="btn btn-primary pulse-ring mt-8 !px-7 !py-4">{c.cta}</WaButton>
        </div>
        <div className="relative" data-reveal="right">
          <div className="absolute -inset-3 rotate-[2deg] rounded-[2.5rem] bg-brand-gradient opacity-80" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl">
            <Photo src={c.photo} alt="Projeto da fachada da nova sede da Bloom Language School em Goiatuba" emoji="🏗️" caption="Nova sede · 2027" seed={3} className="[&>span]:!text-7xl" />
          </div>
        </div>
      </div>
      {c.gallery?.length > 0 && <CampusGallery title={c.galleryTitle} items={c.gallery} />}
    </section>
  )
}

export function About() {
  return (
    <section id="sobre" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} subtitle={about.intro} />

        {/* Linha do tempo */}
        <div className="relative mx-auto mt-16 max-w-4xl">
          <div className="absolute left-5 top-0 h-full w-1 rounded-full bg-navy/10 md:left-1/2 md:-translate-x-1/2" />
          <div className="absolute left-5 top-0 h-full w-1 origin-top rounded-full bg-[linear-gradient(180deg,#2E7DD7,#6D4AFF,#E0394A)] md:left-1/2 md:-translate-x-1/2" />
          <ol className="space-y-10">
            {about.timeline.map((m, i) => (
              <li key={m.year} data-reveal={i % 2 ? 'right' : 'left'} className={`relative pl-16 md:w-1/2 md:pl-0 ${i % 2 ? 'md:ml-auto md:pl-14' : 'md:pr-14 md:text-right'}`}>
                <span className={`absolute left-0 top-1 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[11px] font-black text-rose shadow-lg ring-4 ring-cream md:top-2 ${i % 2 ? 'md:-left-[22px]' : 'md:left-auto md:-right-[22px]'}`}>
                  <span className="h-3 w-3 rounded-full bg-rose" />
                </span>
                <div className={`rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1 ${m.highlight ? 'bg-navy text-white shadow-[0_25px_60px_-20px_rgba(224,57,74,.6)] ring-4 ring-rose' : 'bg-white shadow-[0_20px_50px_-25px_rgba(27,42,92,.35)]'}`}>
                  {m.highlight && <span className="mb-2 inline-block rounded-full bg-rose px-3 py-1 text-xs font-bold uppercase tracking-wider">Novidade</span>}
                  <span className={`block font-display text-3xl font-black ${m.highlight ? 'text-white' : 'text-gradient'}`}>{m.year}</span>
                  <h3 className="mt-1 text-xl font-extrabold">{m.title}</h3>
                  <p className={`mt-2 ${m.highlight ? 'text-white/85' : 'text-navy/70'}`}>{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Missão */}
        <div className="relative mx-auto mt-28 max-w-5xl text-center">
          <span className="eyebrow">Nossa missão</span>
          <p data-reveal className="mt-6 font-display text-3xl font-black leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
            {about.mission.split(' ').map((w, i) => <span key={i} className={i % 5 === 2 ? 'text-rose' : ''}>{w} </span>)}
          </p>
        </div>

        {/* Diferenciais */}
        <div data-stagger className="mt-24 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {about.differentials.map((d, i) => (
            <article key={d.title} className="group relative overflow-hidden rounded-3xl bg-white p-7 shadow-[0_20px_50px_-30px_rgba(27,42,92,.4)] ring-1 ring-navy/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-25px_rgba(109,74,255,.45)]">
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand-gradient opacity-0 glow transition-opacity duration-500 group-hover:opacity-30" />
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
          <ul className="flex flex-wrap justify-center gap-5">
            {about.partners.map((p) => (
              <li key={p.name} className="flex h-20 min-w-56 items-center justify-center gap-3 rounded-2xl border border-navy/10 bg-white px-6 font-display font-extrabold text-navy/70">
                {p.logo ? <img src={p.logo} alt={p.name} className="max-h-12" loading="lazy" /> : <><span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy/5 text-lg" aria-hidden="true">🏅</span>{p.name}</>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

export function Directors() {
  const [n1, n2] = directors.names
  return (
    <section id="diretores" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-2">
        <div className="relative" data-reveal="left">
          <div className="absolute -inset-4 rotate-[-3deg] rounded-[2.5rem] bg-brand-gradient opacity-90" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl">
            <div className="absolute inset-0">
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
          <div className="mt-8 flex items-end gap-6" data-reveal>
            <svg viewBox="0 0 420 90" className="h-20 w-auto max-w-full" role="img" aria-label={`Assinatura de ${n1} e ${n2}`}>
              <text className="sig" x="4" y="62" fontFamily="Caveat, cursive" fontSize="58" fill="#1B2A5C">{n1} &amp; {n2}</text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

function Counter({ value, suffix }) {
  const el = useRef(null)
  useEffect(() => {
    const fmt = (v) => Math.round(v).toLocaleString('pt-BR') + suffix
    if (prefersReducedMotion()) { el.current.textContent = fmt(value); return }
    let raf
    const off = onVisible(el.current, () => {
      const t0 = performance.now()
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 2000)
        el.current.textContent = fmt(value * (1 - (1 - k) ** 3))
        if (k < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    return () => { off(); cancelAnimationFrame(raf) }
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
