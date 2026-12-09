import { useLayoutEffect, useRef, useState } from 'react'
import { Award, Clock, MapPin, Users, CalendarDays, Timer, Check } from 'lucide-react'
import { courses, levels, formats, methodology, reasons, whatsapp } from '../content'
import { Icon, SectionHeading, WaButton } from '../components/ui'
import { Hummingbird } from '../components/brand'
import { gsap, prefersReducedMotion } from '../lib/motion'

/* ---------- Card com efeito 3D tilt ---------- */
function TiltCard({ children, className = '' }) {
  const ref = useRef(null)
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.setProperty('--rx', `${-y * 12}deg`)
    ref.current.style.setProperty('--ry', `${x * 14}deg`)
    ref.current.style.setProperty('--mx', `${(x + 0.5) * 100}%`)
    ref.current.style.setProperty('--my', `${(y + 0.5) * 100}%`)
  }
  const reset = () => { ref.current.style.setProperty('--rx', '0deg'); ref.current.style.setProperty('--ry', '0deg') }
  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={reset} className={`tilt group relative ${className}`}>
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: 'radial-gradient(400px circle at var(--mx) var(--my), rgba(255,255,255,.35), transparent 40%)' }} />
      {children}
    </div>
  )
}

export function Courses() {
  const [lang, setLang] = useState(0)
  const grid = useRef(null)
  const current = courses.languages[lang]
  const switchTo = (i) => {
    if (i === lang) return
    if (prefersReducedMotion() || !grid.current) return setLang(i)
    gsap.to(grid.current.children, {
      opacity: 0, y: 20, duration: 0.25, stagger: 0.03, onComplete: () => {
        setLang(i)
        requestAnimationFrame(() => gsap.fromTo(grid.current.children, { opacity: 0, y: 40, rotateX: -15 }, { opacity: 1, y: 0, rotateX: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out' }))
      },
    })
  }
  return (
    <section id="cursos" className="relative overflow-hidden bg-navy-900 py-24 text-white sm:py-32">
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet/30 blur-[120px]" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-rose/25 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading eyebrow={courses.eyebrow} title={courses.title} subtitle={courses.subtitle} light />
        <div role="tablist" aria-label="Idioma" className="relative mx-auto mb-12 flex w-fit rounded-full bg-white/10 p-1.5 backdrop-blur" data-reveal>
          <span className="absolute inset-y-1.5 left-1.5 w-[calc(50%-6px)] rounded-full bg-rose shadow-lg transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)]" style={{ transform: `translateX(${lang * 100}%)` }} />
          {courses.languages.map((l, i) => (
            <button key={l.id} role="tab" aria-selected={lang === i} aria-controls="painel-cursos" onClick={() => switchTo(i)}
              className={`relative z-10 flex w-36 items-center justify-center gap-2 rounded-full py-3 font-display font-extrabold transition-colors sm:w-44 ${lang === i ? 'text-white' : 'text-white/70 hover:text-white'}`}>
              <span aria-hidden="true">{l.flag}</span>{l.label}
            </button>
          ))}
        </div>
        <div id="painel-cursos" role="tabpanel" ref={grid} className="grid gap-6 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {current.items.map((c, i) => (
            <TiltCard key={current.id + c.id} className="rounded-3xl">
              <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[.07] p-7 backdrop-blur-md transition-colors duration-300 hover:border-white/25 hover:bg-white/[.1]">
                <div className="tilt-pop flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-3xl shadow-lg" aria-hidden="true">{c.icon}</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold">{current.label}</span>
                </div>
                <h3 className="tilt-pop mt-5 text-2xl font-extrabold">{c.name}</h3>
                <p className="mt-2 text-white/70">{c.text}</p>
                <ul className="mt-5 space-y-2 text-sm text-white/85">
                  <li className="flex gap-2"><Users className="h-4 w-4 shrink-0 text-rose" /><span><b>Faixa etária:</b> {c.age}</span></li>
                  <li className="flex gap-2"><Clock className="h-4 w-4 shrink-0 text-rose" /><span><b>Duração:</b> {c.duration}</span></li>
                  <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-rose" /><span><b>Formato:</b> {c.format}</span></li>
                </ul>
                <div className="mt-auto pt-6">
                  <WaButton message={`Olá, Bloom! Quero saber mais sobre o curso ${c.name} de ${current.label}. 🌸`} className={`btn w-full ${i % 2 ? 'btn-primary' : 'bg-white text-navy'}`}>{courses.cta}</WaButton>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Levels() {
  const root = useRef(null)
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 70%', once: true } })
      tl.from('[data-step]', { y: 80, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'back.out(1.6)' })
        .from('[data-step-bar]', { scaleY: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out' }, 0.2)
        .from('[data-climber]', { x: -300, y: 120, opacity: 0, duration: 1.4, ease: 'power2.out' }, 0.8)
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section id="niveis" ref={root} className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading eyebrow={levels.eyebrow} title={levels.title} />
        {/* Escada (desktop) */}
        <div className="relative hidden h-[26rem] md:block">
          <div data-climber className="absolute right-0 top-[-3.5rem] z-10 w-16" aria-hidden="true"><div className="-scale-x-100"><Hummingbird className="floaty w-full" /></div></div>
          <ol className="absolute inset-0 grid grid-cols-5 items-end gap-3">
            {levels.steps.map((s, i) => (
              <li key={s.name} data-step className="flex h-full flex-col justify-end">
                <div className="mb-3 px-1">
                  <h3 className="text-lg font-extrabold">{s.name}</h3>
                  <p className="text-sm text-navy/60">{s.text}</p>
                </div>
                <div data-step-bar className="origin-bottom rounded-t-3xl p-4 text-white shadow-xl" style={{ height: `${22 + i * 14}%`, background: `linear-gradient(180deg, ${['#2E7DD7', '#4D63EA', '#6D4AFF', '#A044C8', '#E0394A'][i]}, #1B2A5C)` }}>
                  <span className="font-display text-3xl font-black opacity-90">{String(i + 1).padStart(2, '0')}</span>
                  <span className="mt-1 flex items-center gap-1 text-sm font-semibold"><Timer className="h-4 w-4" />{s.time}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
        {/* Trilha (mobile) */}
        <ol className="relative space-y-4 border-l-4 border-dashed border-violet/30 pl-6 md:hidden" data-stagger>
          {levels.steps.map((s, i) => (
            <li key={s.name} className="relative rounded-2xl bg-white p-5 shadow-md">
              <span className="absolute -left-[38px] top-5 flex h-7 w-7 items-center justify-center rounded-full text-xs font-black text-white" style={{ background: ['#2E7DD7', '#4D63EA', '#6D4AFF', '#A044C8', '#E0394A'][i] }}>{i + 1}</span>
              <div className="flex items-center justify-between"><h3 className="text-lg font-extrabold">{s.name}</h3><span className="flex items-center gap-1 text-sm font-semibold text-rose"><Timer className="h-4 w-4" />{s.time}</span></div>
              <p className="mt-1 text-sm text-navy/60">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mx-auto mt-12 flex w-fit items-center gap-3 rounded-full bg-navy px-6 py-4 text-white shadow-xl" data-reveal="zoom">
          <Award className="h-7 w-7 text-amber-300" />
          <span className="font-display text-lg font-extrabold">{levels.certificate}</span>
        </div>
      </div>
    </section>
  )
}

export function Formats() {
  return (
    <section id="formatos" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading eyebrow={formats.eyebrow} title={formats.title} />
        <div className="grid gap-6 md:grid-cols-3" data-stagger>
          {formats.items.map((f) => (
            <article key={f.name} className={`relative rounded-[2rem] p-8 transition-transform duration-500 hover:-translate-y-2 ${f.highlight ? 'bg-navy text-white shadow-[0_30px_60px_-20px_rgba(27,42,92,.6)] md:-translate-y-4 md:hover:-translate-y-6' : 'bg-cream ring-1 ring-navy/10'}`}>
              {f.highlight && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-rose px-4 py-1 text-xs font-bold uppercase tracking-wider text-white">Mais flexível</span>}
              <span className="text-5xl" aria-hidden="true">{f.icon}</span>
              <h3 className="mt-4 text-2xl font-extrabold">{f.name}</h3>
              <dl className={`mt-6 space-y-3 text-sm ${f.highlight ? 'text-white/85' : 'text-navy/75'}`}>
                {[[Users, 'Alunos por turma', f.students], [Clock, 'Duração da aula', f.duration], [CalendarDays, 'Aulas por semana', f.perWeek], [Timer, 'Dias e horários', f.schedule]].map(([I, k, v]) => (
                  <div key={k} className={`flex items-start gap-3 border-b pb-3 last:border-0 ${f.highlight ? 'border-white/10' : 'border-navy/10'}`}>
                    <I className="mt-0.5 h-4 w-4 shrink-0 text-rose" /><dt className="font-semibold">{k}</dt><dd className="ml-auto text-right">{v}</dd>
                  </div>
                ))}
              </dl>
              <WaButton message={`Olá! Quero saber mais sobre as aulas no formato ${f.name}.`} className={`btn mt-6 w-full ${f.highlight ? 'btn-primary' : 'btn-navy'}`}>Quero esse formato</WaButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Methodology() {
  return (
    <section id="metodologia" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading eyebrow={methodology.eyebrow} title={methodology.title} />
        <ol className="relative grid gap-8 md:grid-cols-5" data-stagger>
          <div className="absolute left-[10%] right-[10%] top-10 hidden h-1 rounded-full bg-[linear-gradient(90deg,#2E7DD7,#6D4AFF,#E0394A)] opacity-30 md:block" aria-hidden="true" />
          {methodology.steps.map((s, i) => (
            <li key={s.name} className="group relative flex gap-4 md:flex-col md:items-center md:text-center">
              <span className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white shadow-lg ring-4 ring-cream transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <span className="absolute inset-0 animate-[spin_8s_linear_infinite] rounded-full border-2 border-dashed border-violet/40" />
                <Icon name={s.icon} className="h-8 w-8 text-rose" />
                <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-navy text-xs font-black text-white">{i + 1}</span>
              </span>
              <div><h3 className="text-lg font-extrabold">{s.name}</h3><p className="mt-1 text-sm text-navy/65">{s.text}</p></div>
            </li>
          ))}
        </ol>
        <div className="mt-20 grid gap-5 md:grid-cols-3" data-stagger>
          {methodology.blocks.map((b, i) => (
            <div key={b.title} className="rounded-3xl bg-white p-7 shadow-[0_20px_50px_-30px_rgba(27,42,92,.4)]">
              <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl text-white ${['bg-sky', 'bg-violet', 'bg-rose'][i]}`}><Check className="h-5 w-5" /></span>
              <h3 className="mt-4 text-xl font-extrabold">{b.title}</h3>
              <p className="mt-2 text-navy/70">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Reasons() {
  return (
    <section id="motivos" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading eyebrow={reasons.eyebrow} title={reasons.title} />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6" data-stagger="tilt">
          {reasons.items.map((r, i) => (
            <li key={r.title} className={`group relative overflow-hidden rounded-[2rem] p-8 text-white transition-transform duration-500 hover:-translate-y-2 hover:rotate-[-1deg] ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}`}
              style={{ background: ['linear-gradient(135deg,#1B2A5C,#3B3FB6)', 'linear-gradient(135deg,#E0394A,#FF7A59)', 'linear-gradient(135deg,#6D4AFF,#B04BD8)', 'linear-gradient(135deg,#2E7DD7,#6D4AFF)', 'linear-gradient(135deg,#1B2A5C,#E0394A)'][i] }}>
              <span className="pointer-events-none absolute -bottom-8 -right-2 font-display text-[9rem] font-black leading-none text-white/10 transition-transform duration-700 group-hover:scale-110">{i + 1}</span>
              <h3 className="relative text-2xl font-extrabold">{r.title}</h3>
              <p className="relative mt-2 text-white/80">{r.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 text-center" data-reveal>
          <WaButton message={whatsapp.defaultMessage}>Quero fazer parte da Bloom</WaButton>
        </div>
      </div>
    </section>
  )
}
