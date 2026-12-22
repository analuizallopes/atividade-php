import { ArrowRight } from 'lucide-react'
import { about, courses, explore } from '../content'
import { Icon, SectionHeading } from '../components/ui'

/** Resumo da escola com os diferenciais. */
export function Intro() {
  return (
    <section id="explore" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} subtitle={about.intro} />
        <div data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {about.differentials.map((d, i) => (
            <article key={d.title} className="rounded-3xl bg-white p-7 shadow-[0_20px_50px_-30px_rgba(27,42,92,.4)] ring-1 ring-navy/5 transition-transform duration-300 hover:-translate-y-1">
              <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white ${['bg-navy', 'bg-rose', 'bg-violet', 'bg-sky'][i % 4]}`}>
                <Icon name={d.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-5 text-xl font-extrabold">{d.title}</h3>
              <p className="mt-2 text-navy/70">{d.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center" data-reveal>
          <a href="escola.html" className="btn btn-navy">Conheça nossa história <ArrowRight className="h-4 w-4" /></a>
        </div>
      </div>
    </section>
  )
}

/** Vitrine compacta dos cursos (inglês + espanhol). */
export function CoursesPreview() {
  const en = courses.languages[0]
  return (
    <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28">
      <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-violet/30 glow" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading eyebrow={courses.eyebrow} title={courses.title} subtitle={courses.subtitle} light />
        <ul data-stagger className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {en.items.slice(0, 5).map((c) => (
            <li key={c.id} className="rounded-2xl border border-white/10 bg-white/[.07] p-5">
              <span className="text-3xl" aria-hidden="true">{c.icon}</span>
              <h3 className="mt-2 font-display text-lg font-extrabold">{c.name}</h3>
              <p className="text-sm text-white/65">{c.age}</p>
            </li>
          ))}
          <li className="rounded-2xl bg-rose p-5">
            <span className="text-3xl" aria-hidden="true">🇪🇸</span>
            <h3 className="mt-2 font-display text-lg font-extrabold">Espanhol</h3>
            <p className="text-sm text-white/80">Para todas as idades</p>
          </li>
        </ul>
        <div className="mt-10 text-center" data-reveal>
          <a href="cursos.html" className="btn bg-white text-navy">Ver todos os cursos e níveis <ArrowRight className="h-4 w-4" /></a>
        </div>
      </div>
    </section>
  )
}

/** Cartões que levam para as outras páginas. */
export function Explore() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading eyebrow={explore.eyebrow} title={explore.title} />
        <ul data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {explore.items.map((x, i) => (
            <li key={x.href}>
              <a href={x.href} className={`group relative flex h-full min-h-48 flex-col justify-end overflow-hidden rounded-[2rem] p-7 text-white shadow-lg transition-transform duration-300 hover:-translate-y-1 ${i === 0 ? 'sm:col-span-2 lg:col-span-1 lg:row-span-2' : ''}`}
                style={{ background: ['#1B2A5C', 'linear-gradient(135deg,#E0394A,#FF7A59)', 'linear-gradient(135deg,#6D4AFF,#B04BD8)', 'linear-gradient(135deg,#2E7DD7,#6D4AFF)', 'linear-gradient(135deg,#1B2A5C,#3B3FB6)', 'linear-gradient(135deg,#F2A33A,#E0394A)'][i % 6] }}>
                {x.image && <img src={x.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105" />}
                {x.image && <span className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/30 to-transparent" />}
                <span className="relative text-4xl" aria-hidden="true">{x.emoji}</span>
                <h3 className="relative mt-3 text-2xl font-extrabold">{x.title}</h3>
                <p className="relative mt-1 text-white/85">{x.text}</p>
                <span className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-bold">Ver mais <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
