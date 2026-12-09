import { useEffect, useRef, useState } from 'react'
import { Check, ChevronLeft, ChevronRight, X, Wifi, Laptop, Headphones, Video, Sparkles, Quote } from 'lucide-react'
import { plans, events, results, testimonials, online } from '../content'
import { Photo, SectionHeading, Stars, WaButton } from '../components/ui'

function useCountdown(endsAt) {
  const [left, setLeft] = useState(() => Math.max(0, new Date(endsAt) - Date.now()))
  useEffect(() => {
    const t = setInterval(() => setLeft(Math.max(0, new Date(endsAt) - Date.now())), 1000)
    return () => clearInterval(t)
  }, [endsAt])
  const s = Math.floor(left / 1000)
  return { done: left <= 0, d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 }
}

function PromoBar() {
  const c = useCountdown(plans.promo.endsAt)
  if (!plans.promo.enabled || c.done) return null
  return (
    <div className="mb-12 flex flex-col items-center justify-between gap-4 rounded-3xl bg-brand-gradient p-5 text-white shadow-xl sm:flex-row sm:px-8" data-reveal="zoom">
      <p className="flex items-center gap-2 text-center font-display font-extrabold sm:text-left"><Sparkles className="h-5 w-5 shrink-0" />{plans.promo.text}</p>
      <div className="flex gap-2" aria-label="Tempo restante da promoção">
        {[['d', 'dias'], ['h', 'horas'], ['m', 'min'], ['s', 'seg']].map(([k, l]) => (
          <div key={k} className="min-w-14 rounded-xl bg-white/15 px-2 py-1.5 text-center backdrop-blur">
            <span className="block font-display text-2xl font-black tabular-nums">{String(c[k]).padStart(2, '0')}</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-white/75">{l}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Plans() {
  return (
    <section id="planos" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading eyebrow={plans.eyebrow} title={plans.title} />
        <PromoBar />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {plans.items.map((p) => (
            <article key={p.name} className={`relative flex flex-col rounded-[2rem] p-7 transition-transform duration-500 hover:-translate-y-2 ${p.popular ? 'bg-navy text-white shadow-[0_30px_60px_-20px_rgba(27,42,92,.6)] ring-4 ring-rose lg:scale-105' : 'bg-cream ring-1 ring-navy/10'}`}>
              {p.popular && <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-rose px-4 py-1 text-xs font-bold uppercase tracking-wider text-white">⭐ Mais popular</span>}
              <h3 className="text-2xl font-extrabold">{p.name}</h3>
              <div className="mt-4 min-h-[3.5rem]">
                {plans.showPrices ? (
                  <p><span className="font-display text-4xl font-black">{p.price}</span><span className={p.popular ? 'text-white/60' : 'text-navy/50'}>{p.period}</span></p>
                ) : (
                  <p className={`font-display text-lg font-extrabold ${p.popular ? 'text-white' : 'text-navy'}`}>Consulte pelo WhatsApp</p>
                )}
              </div>
              <ul className={`mt-4 space-y-2.5 text-sm ${p.popular ? 'text-white/85' : 'text-navy/75'}`}>
                {p.features.map((f) => <li key={f} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-rose" />{f}</li>)}
              </ul>
              <div className="mt-auto pt-7">
                <WaButton message={`Olá! Quero saber os valores do plano ${p.name}.`} className={`btn w-full ${p.popular ? 'btn-primary' : 'btn-navy'}`}>Quero esse plano</WaButton>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3" data-stagger>
          {plans.info.map((i) => (
            <div key={i.title} className="rounded-2xl border border-dashed border-navy/20 p-5">
              <h3 className="font-display font-extrabold">{i.title}</h3>
              <p className="mt-1 text-sm text-navy/70">{i.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Carrossel arrastável + filtro + lightbox ---------- */
export function Events() {
  const [cat, setCat] = useState(events.categories[0])
  const [open, setOpen] = useState(null)
  const track = useRef(null)
  const drag = useRef({ down: false, x: 0, left: 0, moved: false })
  const list = events.items.filter((e) => cat === events.categories[0] || e.category === cat)

  const onDown = (e) => { if (e.pointerType !== 'mouse') return; drag.current = { down: true, x: e.clientX, left: track.current.scrollLeft, moved: false } }
  const onMove = (e) => {
    const d = drag.current
    if (!d.down) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 5) d.moved = true
    track.current.scrollLeft = d.left - dx
  }
  const onUp = () => { drag.current.down = false }
  const scrollBy = (dir) => track.current.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: 'smooth' })

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((o) => (o + 1) % list.length)
      if (e.key === 'ArrowLeft') setOpen((o) => (o - 1 + list.length) % list.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, list.length])

  return (
    <section id="eventos" className="overflow-hidden bg-navy-900 py-24 text-white sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading eyebrow={events.eyebrow} title={events.title} light />
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4" data-reveal>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
            {events.categories.map((c) => (
              <button key={c} type="button" onClick={() => { setCat(c); track.current.scrollTo({ left: 0 }) }} aria-pressed={cat === c}
                className={`rounded-full px-4 py-2 text-sm font-bold transition-all duration-300 ${cat === c ? 'bg-rose text-white shadow-lg' : 'bg-white/10 text-white/75 hover:bg-white/20'}`}>{c}</button>
            ))}
          </div>
          <div className="hidden gap-2 sm:flex">
            <button type="button" onClick={() => scrollBy(-1)} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Anterior"><ChevronLeft /></button>
            <button type="button" onClick={() => scrollBy(1)} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Próximo"><ChevronRight /></button>
          </div>
        </div>
      </div>
      <div ref={track} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={onUp}
        className="no-scrollbar flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 active:cursor-grabbing sm:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
        {list.map((e, i) => (
          <button key={e.title} type="button" onClick={() => !drag.current.moved && setOpen(i)}
            className="group relative aspect-[4/5] w-[75vw] max-w-sm shrink-0 snap-start overflow-hidden rounded-[2rem] text-left sm:w-80">
            <div className="h-full w-full transition-transform duration-700 group-hover:scale-110">
              <Photo src={e.photo} alt={e.title} emoji={e.emoji} seed={i + 1} />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 pt-20">
              <span className="text-xs font-bold uppercase tracking-wider text-white/70">{e.category}</span>
              <h3 className="text-xl font-extrabold">{e.title}</h3>
            </div>
          </button>
        ))}
      </div>

      {open !== null && list[open] && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-900/90 p-4 backdrop-blur-md animate-[fadeIn_.3s_ease]" role="dialog" aria-modal="true" aria-label={list[open].title} onClick={() => setOpen(null)}>
          <div className="relative w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl"><Photo src={list[open].photo} alt={list[open].title} emoji={list[open].emoji} seed={open + 1} /></div>
            <p className="mt-4 text-center font-display text-xl font-extrabold">{list[open].title}</p>
            <button type="button" autoFocus onClick={() => setOpen(null)} className="absolute -top-4 -right-2 flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-lg" aria-label="Fechar"><X /></button>
            <button type="button" onClick={() => setOpen((open - 1 + list.length) % list.length)} className="absolute left-2 top-[40%] flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-navy" aria-label="Foto anterior"><ChevronLeft /></button>
            <button type="button" onClick={() => setOpen((open + 1) % list.length)} className="absolute right-2 top-[40%] flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-navy" aria-label="Próxima foto"><ChevronRight /></button>
          </div>
        </div>
      )}
    </section>
  )
}

export function Results() {
  return (
    <section id="resultados" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading eyebrow={results.eyebrow} title={results.title} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {results.items.map((r, i) => (
            <li key={r.title} className="group relative overflow-hidden rounded-[2rem] bg-white p-7 text-center shadow-[0_20px_50px_-30px_rgba(27,42,92,.45)] transition-all duration-500 hover:-translate-y-2">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,#2E7DD7,#6D4AFF,#E0394A)]" />
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cream text-4xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12" aria-hidden="true">{r.icon}</span>
              <h3 className="mt-5 text-lg font-extrabold">{r.title}</h3>
              <p className="mt-1 text-sm text-navy/60">{r.who}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Testimonials() {
  const items = testimonials.items
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((n) => (n + 1) % items.length), 5000)
    return () => clearInterval(t)
  }, [paused, items.length])
  return (
    <section id="depoimentos" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <SectionHeading eyebrow={testimonials.eyebrow} title={testimonials.title} />
        <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} data-reveal>
          <div className="overflow-hidden rounded-[2.5rem]">
            <div className="flex transition-transform duration-700 ease-[cubic-bezier(.65,0,.35,1)]" style={{ transform: `translateX(-${i * 100}%)` }} aria-live="polite">
              {items.map((t, k) => (
                <figure key={k} aria-hidden={k !== i} className="relative w-full shrink-0 bg-cream p-8 sm:p-14">
                  <Quote className="absolute right-8 top-8 h-16 w-16 text-rose/15" />
                  <Stars n={t.stars} />
                  <blockquote className="mt-5 font-display text-xl font-bold leading-snug sm:text-3xl">“{t.text}”</blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span className="h-14 w-14 overflow-hidden rounded-full ring-4 ring-white"><Photo src={t.photo} alt={t.name} label={t.name} seed={k + 2} className="[&>span]:!text-lg" /></span>
                    <span><b className="block font-display">{t.name}</b><span className="text-sm text-navy/60">{t.role}</span></span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="mt-6 flex items-center justify-center gap-3">
            <button type="button" onClick={() => setI((i - 1 + items.length) % items.length)} className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white transition-transform hover:scale-110" aria-label="Depoimento anterior"><ChevronLeft /></button>
            {items.map((_, k) => (
              <button key={k} type="button" onClick={() => setI(k)} aria-label={`Ir para depoimento ${k + 1}`} aria-current={k === i}
                className={`h-2.5 rounded-full transition-all duration-500 ${k === i ? 'w-8 bg-rose' : 'w-2.5 bg-navy/20'}`} />
            ))}
            <button type="button" onClick={() => setI((i + 1) % items.length)} className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white transition-transform hover:scale-110" aria-label="Próximo depoimento"><ChevronRight /></button>
          </div>
        </div>
        {testimonials.videos.length > 0 && (
          <div className="mt-14 grid gap-5 sm:grid-cols-2" data-stagger>
            {testimonials.videos.map((v) => (
              <div key={v.youtubeId} className="aspect-video overflow-hidden rounded-3xl shadow-xl">
                <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`} title={v.title} loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export function Online() {
  return (
    <section id="online" className="relative overflow-hidden bg-navy py-24 text-white sm:py-32">
      <div className="absolute -right-32 top-0 h-[28rem] w-[28rem] rounded-full bg-violet/40 blur-[120px]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow={online.eyebrow} title={online.title} light center={false} />
          <p className="text-lg text-white/80" data-reveal>{online.text}</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold" data-reveal><Video className="h-4 w-4 text-rose" />Plataforma: {online.platform}</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2" data-stagger>
            <div>
              <h3 className="mb-3 font-display font-extrabold">Como funciona</h3>
              <ul className="space-y-2 text-sm text-white/80">{online.how.map((h) => <li key={h} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-rose" />{h}</li>)}</ul>
            </div>
            <div>
              <h3 className="mb-3 font-display font-extrabold">O que você precisa</h3>
              <ul className="space-y-2 text-sm text-white/80">{online.needs.map((h, k) => { const I = [Laptop, Wifi, Headphones, Sparkles][k % 4]; return <li key={h} className="flex gap-2"><I className="h-4 w-4 shrink-0 text-rose" />{h}</li> })}</ul>
            </div>
          </div>
          <WaButton message="Olá! Moro em outra cidade e quero saber sobre as aulas on-line ao vivo." className="btn btn-primary mt-10">Quero estudar on-line</WaButton>
        </div>
        {/* Mockup de videochamada */}
        <div className="relative" data-reveal="right" aria-hidden="true">
          <div className="rounded-[2rem] bg-white/10 p-3 shadow-2xl ring-1 ring-white/20 backdrop-blur">
            <div className="flex items-center gap-1.5 px-2 pb-3"><span className="h-3 w-3 rounded-full bg-rose" /><span className="h-3 w-3 rounded-full bg-amber-400" /><span className="h-3 w-3 rounded-full bg-emerald-400" /><span className="ml-3 text-xs text-white/60">Aula ao vivo · Bloom</span></div>
            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-3 aspect-video overflow-hidden rounded-2xl"><Photo alt="Professor(a)" emoji="👩‍🏫" seed={0} /></div>
              {['🧑', '👧', '👨‍💼'].map((e, k) => <div key={e} className="aspect-video overflow-hidden rounded-xl"><Photo alt="Aluno" emoji={e} seed={k + 1} className="[&>span]:!text-2xl" /></div>)}
            </div>
            <div className="mt-3 flex justify-center gap-3">{['🎤', '📷', '💬', '✋'].map((e) => <span key={e} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">{e}</span>)}</div>
          </div>
          <span className="floaty absolute -left-6 top-10 rounded-2xl bg-white px-4 py-2 font-display font-extrabold text-navy shadow-xl">Hello, class! 👋</span>
          <span className="floaty absolute -right-3 bottom-16 rounded-2xl bg-rose px-4 py-2 font-display font-extrabold text-white shadow-xl" style={{ '--t': '9s' }}>¡Muy bien! 🎉</span>
        </div>
      </div>
    </section>
  )
}
