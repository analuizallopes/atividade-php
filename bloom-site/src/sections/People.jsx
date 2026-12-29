import { useState } from 'react'
import { GraduationCap, Plane, Smile, RotateCcw, HeartHandshake, Check, ArrowRight } from 'lucide-react'
import { teachers, inclusive, trial, quiz, whatsapp, friendDiscount } from '../content'
import { Photo, SectionHeading, WaButton } from '../components/ui'
import { Hummingbird } from '../components/brand'

export function Teachers() {
  const [flipped, setFlipped] = useState(null)
  return (
    <section id="professores" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading eyebrow={teachers.eyebrow} title={teachers.title} subtitle={teachers.items.some((t) => t.education || t.abroad || t.fun) ? teachers.hint : undefined} />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {teachers.items.map((t, i) => {
            const details = t.education || t.abroad || t.fun
            const front = (
              <div className="relative h-full overflow-hidden rounded-[2rem] shadow-[0_25px_50px_-25px_rgba(27,42,92,.5)]">
                <Photo src={t.photo} alt={`Foto de ${t.name}`} label={t.name} seed={i} className="object-top" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-900/90 to-transparent p-6 pt-16 text-white">
                  {t.language && <span className="rounded-full bg-rose px-3 py-1 text-xs font-bold">{t.language}</span>}
                  <h3 className="mt-2 text-2xl font-extrabold">{t.name}</h3>
                </div>
              </div>
            )
            if (!details) return <li key={t.name + i} className="aspect-[3/4]">{front}</li>
            return (
              <li key={t.name + i}>
                <button type="button" onClick={() => setFlipped(flipped === i ? null : i)} aria-pressed={flipped === i}
                  aria-label={`${t.name}${t.language ? `, professor(a) de ${t.language}` : ''}. Toque para ver detalhes.`}
                  className={`flip block aspect-[3/4] w-full text-left ${flipped === i ? 'is-flipped' : ''}`}>
                  <div className="flip-inner">
                    <div className="flip-face">{front}</div>
                    <div className="flip-face flip-back flex flex-col overflow-hidden rounded-[2rem] bg-navy p-7 text-white">
                      <Hummingbird className="absolute -right-6 -top-4 w-28 opacity-20" />
                      {t.language && <span className="w-fit rounded-full bg-rose px-3 py-1 text-xs font-bold">{t.language}</span>}
                      <h3 className="mt-3 text-2xl font-extrabold">{t.name}</h3>
                      <ul className="mt-5 space-y-4 text-sm text-white/85">
                        {t.education && <li className="flex gap-3"><GraduationCap className="h-5 w-5 shrink-0 text-rose" />{t.education}</li>}
                        {t.abroad && <li className="flex gap-3"><Plane className="h-5 w-5 shrink-0 text-rose" />{t.abroad}</li>}
                        {t.fun && <li className="flex gap-3"><Smile className="h-5 w-5 shrink-0 text-rose" /><span><b>Curiosidade:</b> {t.fun}</span></li>}
                      </ul>
                      <span className="mt-auto flex items-center gap-1.5 text-xs font-semibold text-white/50"><RotateCcw className="h-3.5 w-3.5" />Toque para voltar</span>
                    </div>
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function Inclusive() {
  if (!inclusive.enabled) return null
  return (
    <section id="inclusivo" className="bg-white py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="relative mx-auto aspect-square w-full max-w-md" data-reveal="zoom" aria-hidden="true">
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#2E7DD7,#6D4AFF,#E0394A,#F2B632,#3F8F4E,#2E7DD7)] opacity-80 glow" />
          <div className="absolute inset-8 flex items-center justify-center rounded-full bg-white shadow-2xl">
            <HeartHandshake className="h-28 w-28 text-rose" strokeWidth={1.4} />
          </div>
          {['🧩', '💙', '🌈', '✨'].map((e, i) => (
            <span key={e} className="floaty absolute flex h-14 w-14 items-center justify-center rounded-full bg-white text-2xl shadow-lg"
              style={{ top: ['4%', '20%', '78%', '70%'][i], left: ['16%', '84%', '10%', '82%'][i], '--t': `${6 + i}s` }}>{e}</span>
          ))}
        </div>
        <div>
          <SectionHeading eyebrow={inclusive.eyebrow} title={inclusive.title} center={false} />
          <p className="text-lg leading-relaxed text-navy/75" data-reveal>{inclusive.text}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2" data-stagger>
            {inclusive.points.map((p) => (
              <li key={p} className="flex items-center gap-3 rounded-2xl bg-cream p-4 font-semibold"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose/10 text-rose"><Check className="h-4 w-4" /></span>{p}</li>
            ))}
          </ul>
          <WaButton message="Olá! Gostaria de conversar sobre o atendimento inclusivo da Bloom." className="btn btn-navy mt-8">Conversar com a coordenação</WaButton>
        </div>
      </div>
    </section>
  )
}

/** Destaque: 2 amigos fecham juntos = 10% de desconto cada. */
export function FriendDiscount({ className = '' }) {
  if (!friendDiscount.enabled) return null
  return (
    <div className={`relative mx-auto flex max-w-4xl flex-col items-center gap-5 rounded-[2rem] bg-white p-6 text-left text-navy shadow-2xl ring-4 ring-rose/60 sm:flex-row sm:p-8 ${className}`} data-reveal="zoom">
      <span className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-full bg-rose font-display text-white shadow-lg" aria-hidden="true">
        <b className="text-2xl font-black leading-none">10%</b><span className="text-[10px] font-bold uppercase">cada</span>
      </span>
      <div className="grow text-center sm:text-left">
        <h3 className="text-2xl font-extrabold">👯 {friendDiscount.title}</h3>
        <p className="mt-1 text-navy/75">{friendDiscount.text}</p>
      </div>
      <WaButton message={friendDiscount.message} className="btn btn-primary shrink-0">{friendDiscount.cta}</WaButton>
    </div>
  )
}

export function Trial({ discount = true }) {
  return (
    <section id="aula-gratis" className="relative overflow-hidden bg-brand-gradient py-24 text-white sm:py-32">
      <div className="absolute inset-0 opacity-[.12]" style={{ backgroundImage: 'radial-gradient(#fff 1.5px, transparent 1.5px)', backgroundSize: '30px 30px' }} />
      <Hummingbird className="floaty absolute -left-6 top-10 w-40 opacity-30" />
      <div className="relative mx-auto max-w-6xl px-5 text-center sm:px-6">
        <SectionHeading eyebrow={trial.eyebrow} title={trial.title} light />
        <ol className="grid gap-6 text-left md:grid-cols-3" data-stagger>
          {trial.steps.map((s, i) => (
            <li key={s.title} className="relative rounded-[2rem] border border-white/20 bg-white/10 p-8">
              <span className="font-display text-6xl font-black text-white/25">{i + 1}</span>
              <h3 className="mt-2 text-2xl font-extrabold">{s.title}</h3>
              <p className="mt-2 text-white/80">{s.text}</p>
              {s.link && <a href={s.link.href} className="btn mt-5 bg-white !px-5 !py-2.5 text-navy">{s.link.label} <ArrowRight className="h-4 w-4" /></a>}
              {i < 2 && <ArrowRight className="absolute -right-5 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 rounded-full bg-white p-2 text-rose shadow-lg md:block" />}
            </li>
          ))}
        </ol>
        {discount && <FriendDiscount className="mt-10" />}
        <div className="mt-12" data-reveal="zoom">
          <WaButton message={whatsapp.defaultMessage} className="btn pulse-ring bg-white !px-10 !py-5 !text-lg text-navy shadow-2xl [&>svg]:text-[#25D366]">{trial.cta}</WaButton>
        </div>
      </div>
    </section>
  )
}

export function LevelQuiz() {
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState([])
  const [picked, setPicked] = useState(null)
  const total = quiz.questions.length
  const done = answers.length === total
  const score = answers.filter((a, k) => a === quiz.questions[k].answer).length
  const result = [...quiz.results].reverse().find((r) => score >= r.min)
  const q = quiz.questions[i]

  const choose = (idx) => {
    if (picked !== null) return
    setPicked(idx)
    setTimeout(() => {
      setAnswers((a) => [...a, idx])
      setPicked(null)
      setI((n) => Math.min(n + 1, total - 1))
    }, 650)
  }
  const restart = () => { setI(0); setAnswers([]); setPicked(null) }
  const progress = (answers.length / total) * 100

  return (
    <section id="teste" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <SectionHeading eyebrow={quiz.eyebrow} title={quiz.title} />
        <div className="relative overflow-hidden rounded-[2rem] bg-white p-6 shadow-[0_30px_70px_-30px_rgba(27,42,92,.45)] sm:p-10" data-reveal="zoom">
          <div className="mb-8 flex items-center gap-4">
            <div className="h-3 flex-1 overflow-hidden rounded-full bg-navy/10" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} aria-label="Progresso do teste">
              <div className="h-full rounded-full bg-[linear-gradient(90deg,#2E7DD7,#6D4AFF,#E0394A)] transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
            <span className="text-sm font-bold text-navy/60">{Math.min(answers.length + (done ? 0 : 1), total)}/{total}</span>
          </div>

          {!done ? (
            <div key={i} className="animate-[fadeIn_.4s_ease]">
              <h3 className="text-2xl font-extrabold sm:text-3xl">{q.q}</h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {q.options.map((o, idx) => {
                  const state = picked === null ? '' : idx === q.answer ? 'bg-emerald-50 ring-emerald-500 text-emerald-800' : idx === picked ? 'bg-rose/10 ring-rose text-rose' : 'opacity-50'
                  return (
                    <button key={o} type="button" onClick={() => choose(idx)} disabled={picked !== null}
                      className={`flex items-center gap-3 rounded-2xl bg-cream p-4 text-left font-semibold ring-2 ring-transparent transition-all duration-300 hover:-translate-y-0.5 hover:ring-violet/40 ${state}`}>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white font-display text-sm font-black text-navy shadow">{'ABCD'[idx]}</span>{o}
                    </button>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="animate-[fadeIn_.5s_ease] text-center">
              <p className="text-sm font-bold uppercase tracking-[.2em] text-navy/50">Seu nível estimado</p>
              <p className="mt-3 font-display text-5xl font-black text-gradient sm:text-6xl">{result.level}</p>
              <p className="mt-2 text-navy/60">Você acertou {score} de {total} perguntas.</p>
              <p className="mx-auto mt-4 max-w-md text-lg text-navy/75">{result.text}</p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <WaButton message={`Olá, Bloom! Fiz o teste de nível no site e meu resultado foi: ${result.level} (${score}/${total} acertos). Quero agendar minha aula experimental grátis!`}>{quiz.cta}</WaButton>
                <button type="button" onClick={restart} className="btn btn-outline"><RotateCcw className="h-4 w-4" />Refazer</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
