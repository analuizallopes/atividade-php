import { ArrowDown, Check } from 'lucide-react'
import { hero, whatsapp } from '../content'
import { Hummingbird } from '../components/brand'
import { WaButton } from '../components/ui'

const WORD_SPOTS = [
  { left: '4%', top: '13%', r: -8, t: 7 }, { left: '78%', top: '15%', r: 6, t: 8 },
  { left: '66%', top: '88%', r: 5, t: 9 }, { left: '84%', top: '62%', r: -6, t: 6.5 },
  { left: '46%', top: '9%', r: 3, t: 10 }, { left: '8%', top: '90%', r: -4, t: 8.5 },
  { left: '72%', top: '74%', r: 7, t: 7.5 }, { left: '90%', top: '38%', r: -10, t: 9.5 },
  { left: '64%', top: '30%', r: 4, t: 8 }, { left: '36%', top: '92%', r: -3, t: 11 },
]

export default function Hero() {
  let n = 0
  const titleWords = (txt) => txt.split(' ').map((w, i) => (
    <span key={w + i} className="inline-block pb-2 align-bottom"><span className="rise inline-block" style={{ '--i': n++ }}>{w}&nbsp;</span></span>
  ))

  return (
    <section id="topo" className="relative isolate flex min-h-[92svh] items-start overflow-hidden bg-navy-900 pt-28 pb-16 text-white md:items-center md:pt-24">
      {/* Fundo */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-sky/40 glow" />
        <div className="absolute right-[-10rem] top-10 h-[30rem] w-[30rem] rounded-full bg-violet/45 glow" />
        <div className="absolute bottom-[-12rem] left-1/3 h-[30rem] w-[30rem] rounded-full bg-rose/40 glow" />
        <div className="absolute inset-0 opacity-[.07]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
      </div>

      {/* Palavras flutuantes */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        {hero.floatingWords.slice(0, 8).map((w, i) => {
          const s = WORD_SPOTS[i % WORD_SPOTS.length]
          return (
            <span key={w} className={`absolute hidden ${i > 3 ? 'md:block' : 'sm:block'}`} style={{ left: s.left, top: s.top }}>
              <span className="floaty block rounded-2xl border border-white/15 bg-white/[.06] px-4 py-2 font-display text-sm font-bold text-white/70 sm:text-lg"
                style={{ '--r': `${s.r}deg`, '--t': `${s.t}s`, '--dx': `${(i % 2 ? -1 : 1) * 14}px` }}>
                {w}
              </span>
            </span>
          )
        })}
      </div>

      {/* Beija-flor */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -ml-14 -mt-14 hidden w-28 opacity-90 motion-reduce:hidden sm:-ml-20 sm:-mt-20 sm:block sm:w-40" aria-hidden="true">
        <Hummingbird flap className="bird-fly w-full" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6">
        <div className="max-w-3xl">
          <p className="rise mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold sm:text-sm">
            <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose opacity-75" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose" /></span>
            {hero.badge}
          </p>
          <h1 className="min-h-[3.65em] text-[2.6rem] font-black sm:min-h-0 leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.2rem]">
            {titleWords(hero.titleBefore)}
            <span className="inline-block pb-2 align-bottom"><span style={{ '--i': n++ }} className="rise text-gradient inline-block !bg-[linear-gradient(100deg,#7DB7FF,#A78BFF_45%,#FF5A6B)] italic">{hero.titleHighlight}&nbsp;</span></span>
            {titleWords(hero.titleAfter)}
          </h1>
          <p className="rise mt-6 max-w-xl text-lg text-white/80 sm:text-xl">{hero.subtitle}</p>
          <div className="rise mt-9 flex flex-col gap-3 sm:flex-row">
            <WaButton message={whatsapp.defaultMessage} className="btn btn-primary !px-7 !py-4 !text-base">{hero.primaryCta}</WaButton>
            <a href="cursos.html" className="btn btn-ghost !px-7 !py-4 !text-base">{hero.secondaryCta}</a>
          </div>
          <ul className="rise mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75">
            {hero.trust.map((t) => <li key={t} className="flex items-center gap-1.5"><Check className="h-4 w-4 text-rose" />{t}</li>)}
          </ul>
        </div>
      </div>

      <a href="#explore" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-semibold uppercase tracking-[.2em] text-white/60 sm:flex">
        Conheça a Bloom
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  )
}
