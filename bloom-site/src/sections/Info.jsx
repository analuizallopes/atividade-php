import { useMemo, useState } from 'react'
import { Plus, MapPin, Clock, Phone, Mail, Send, RotateCcw, ArrowUpRight, Shuffle } from 'lucide-react'
import { tips, faq, contact, footer, nav, whatsapp, site } from '../content'
import { SectionHeading, SocialIcon, WaButton, WhatsAppIcon } from '../components/ui'
import { Logo } from '../components/brand'
import { waHref, onWaClick } from '../lib/whatsapp'
import { scrollToHash } from '../lib/motion'

export function Tips() {
  const dayIndex = useMemo(() => Math.floor(Date.now() / 86400000) % tips.expressions.length, [])
  const [idx, setIdx] = useState(dayIndex)
  const [flipped, setFlipped] = useState(false)
  const exp = tips.expressions[idx]
  const next = () => { setFlipped(false); setTimeout(() => setIdx((i) => (i + 1) % tips.expressions.length), 250) }
  return (
    <section id="dicas" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading eyebrow={tips.eyebrow} title={tips.title} />
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.6fr]">
          <div data-reveal="left">
            <button type="button" onClick={() => setFlipped((f) => !f)} aria-pressed={flipped} aria-label={`Expressão do dia: ${exp.en}. Toque para ver a tradução.`}
              className="block h-80 w-full text-left [perspective:1200px]">
              <div className="flip-inner" style={{ transform: flipped ? 'rotateY(180deg)' : 'none' }}>
                <div className="flip-face flex flex-col justify-between rounded-[2rem] bg-navy p-8 text-white shadow-2xl">
                  <span className="w-fit rounded-full bg-rose px-3 py-1 text-xs font-bold uppercase tracking-wider">Expressão do dia 🇺🇸</span>
                  <p className="font-display text-4xl font-black leading-tight sm:text-5xl">“{exp.en}”</p>
                  <span className="flex items-center gap-1.5 text-sm text-white/60"><RotateCcw className="h-4 w-4" />Toque para ver a tradução</span>
                </div>
                <div className="flip-face flip-back flex flex-col justify-between rounded-[2rem] bg-brand-gradient p-8 text-white shadow-2xl">
                  <span className="w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider">Tradução 🇧🇷</span>
                  <div>
                    <p className="text-lg text-white/75">{exp.en} →</p>
                    <p className="font-display text-4xl font-black leading-tight sm:text-5xl">{exp.pt}</p>
                  </div>
                  <span className="flex items-center gap-1.5 text-sm text-white/70"><RotateCcw className="h-4 w-4" />Toque para voltar</span>
                </div>
              </div>
            </button>
            <button type="button" onClick={next} className="btn btn-outline mt-4 w-full"><Shuffle className="h-4 w-4" />Outra expressão</button>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3" data-stagger>
            {tips.posts.map((p) => (
              <a key={p.title} href={p.link || tips.instagram} target="_blank" rel="noopener noreferrer"
                className={`group relative flex aspect-square flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br p-5 text-white shadow-lg transition-transform duration-500 hover:-translate-y-1 hover:rotate-[-1deg] ${p.color}`}>
                <span className="w-fit rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur">{p.tag}</span>
                <h3 className="font-display text-lg font-extrabold leading-tight sm:text-xl">{p.title}</h3>
                <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 opacity-0 transition-all duration-300 group-hover:opacity-100"><ArrowUpRight className="h-4 w-4" /></span>
              </a>
            ))}
          </div>
        </div>
        <div className="mt-10 text-center" data-reveal>
          <a href={tips.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-navy"><SocialIcon network="instagram" className="h-5 w-5" />Siga @_englishbloom_ no Instagram</a>
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />
        <ul className="space-y-3" data-stagger>
          {faq.items.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q} className={`overflow-hidden rounded-3xl transition-colors duration-300 ${isOpen ? 'bg-navy text-white' : 'bg-cream'}`}>
                <h3>
                  <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-q-${i}`}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left font-display text-lg font-extrabold">
                    {f.q}
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${isOpen ? 'rotate-[135deg] bg-rose' : 'bg-white text-navy'}`}><Plus className="h-5 w-5" /></span>
                  </button>
                </h3>
                <div id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                  <div className="overflow-hidden"><p className="px-6 pb-6 text-white/80">{f.a}</p></div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function Contact() {
  const [form, setForm] = useState({ name: '', age: '', course: contact.courseOptions[0] })
  const msg = `Olá, Bloom! 🌸\nNome: ${form.name || '-'}\nIdade do aluno: ${form.age || '-'}\nCurso de interesse: ${form.course}\nQuero agendar uma aula experimental grátis!`
  const submit = (e) => {
    e.preventDefault()
    onWaClick(msg)()
    window.open(waHref(msg), '_blank', 'noopener')
  }
  const field = 'mt-1.5 w-full rounded-2xl border-0 bg-cream px-4 py-3.5 font-medium text-navy ring-1 ring-navy/10 transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet'
  return (
    <section id="contato" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading eyebrow={contact.eyebrow} title={contact.title} />
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col overflow-hidden rounded-[2rem] bg-white shadow-xl" data-reveal="left">
            <iframe title={`Mapa: ${contact.address}`} className="h-72 w-full grow border-0 sm:h-96" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`} />
            <div className="grid gap-5 p-7 sm:grid-cols-2">
              <p className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-rose" /><span><b className="block font-display">Endereço</b><span className="text-sm text-navy/70">{contact.address}</span></span></p>
              <p className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-rose" /><span><b className="block font-display">Horário</b>{contact.hours.map((h) => <span key={h} className="block text-sm text-navy/70">{h}</span>)}</span></p>
              <a href={waHref()} onClick={onWaClick()} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-rose"><WhatsAppIcon className="h-5 w-5 shrink-0 text-[#25D366]" /><span><b className="block font-display">WhatsApp</b><span className="text-sm text-navy/70">{contact.whatsappDisplay}</span></span></a>
              <a href={`tel:${contact.phone.replace(/\D/g, '')}`} className="flex gap-3 hover:text-rose"><Phone className="h-5 w-5 shrink-0 text-rose" /><span><b className="block font-display">Telefone</b><span className="text-sm text-navy/70">{contact.phone}</span></span></a>
              {contact.email && <a href={`mailto:${contact.email}`} className="flex gap-3 hover:text-rose sm:col-span-2"><Mail className="h-5 w-5 shrink-0 text-rose" /><span><b className="block font-display">E-mail</b><span className="break-all text-sm text-navy/70">{contact.email}</span></span></a>}
            </div>
          </div>
          <form onSubmit={submit} className="relative overflow-hidden rounded-[2rem] bg-navy p-7 text-white shadow-xl sm:p-9" data-reveal="right">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-rose/30 blur-3xl" />
            <h3 className="relative text-2xl font-extrabold sm:text-3xl">{contact.formTitle}</h3>
            <p className="relative mt-2 text-white/70">Preencha e envie direto para o nosso WhatsApp.</p>
            <div className="relative mt-7 space-y-4">
              <label className="block text-sm font-semibold">Seu nome
                <input required className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Como podemos te chamar?" autoComplete="name" />
              </label>
              <label className="block text-sm font-semibold">Idade do aluno
                <input required className={field} type="number" min="3" max="99" inputMode="numeric" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} placeholder="Ex.: 8" />
              </label>
              <label className="block text-sm font-semibold">Curso de interesse
                <select className={field} value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })}>
                  {contact.courseOptions.map((c) => <option key={c}>{c}</option>)}
                </select>
              </label>
              <button type="submit" className="btn btn-primary mt-2 w-full !py-4"><Send className="h-5 w-5" />Enviar pelo WhatsApp</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const go = (e, href) => { e.preventDefault(); scrollToHash(href) }
  const socials = footer.socials.filter((s) => s.url)
  return (
    <footer className="relative overflow-hidden bg-navy-900 pt-20 text-white">
      <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#2E7DD7,#6D4AFF,#E0394A)]" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3"><Logo size={64} /><span className="font-display text-2xl font-black leading-none">Bloom<span className="block text-xs font-bold uppercase tracking-[.25em] text-white/60">Language School</span></span></div>
          <p className="mt-5 max-w-sm text-white/70">{footer.text}</p>
          <div className="mt-6 flex gap-3">
            {socials.map((s) => (
              <a key={s.network} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-rose"><SocialIcon network={s.network} className="h-5 w-5" /></a>
            ))}
          </div>
        </div>
        <nav aria-label="Links rápidos">
          <h3 className="font-display font-extrabold">Links rápidos</h3>
          <ul className="mt-4 space-y-2 text-white/70">
            {nav.map((n) => <li key={n.href}><a href={n.href} onClick={(e) => go(e, n.href)} className="hover:text-white">{n.label}</a></li>)}
            <li><a href="#teste" onClick={(e) => go(e, '#teste')} className="hover:text-white">Teste de nível</a></li>
            {footer.studentArea && <li><a href={footer.studentArea} target="_blank" rel="noopener noreferrer" className="font-semibold text-rose hover:text-white">Área do aluno →</a></li>}
          </ul>
        </nav>
        <div>
          <h3 className="font-display font-extrabold">Visite a gente</h3>
          <p className="mt-4 text-white/70">{contact.address}</p>
          {contact.hours.map((h) => <p key={h} className="text-sm text-white/60">{h}</p>)}
          <WaButton message={whatsapp.defaultMessage} className="btn btn-primary mt-5">Aula grátis</WaButton>
        </div>
      </div>
      <p className="pointer-events-none mt-16 select-none text-center font-display text-[22vw] font-black leading-[.75] text-white/[.04]" aria-hidden="true">bloom</p>
      <div className="border-t border-white/10 py-6 text-center text-sm text-white/50">
        © {new Date().getFullYear()} {site.name} · {site.city}-{site.state}. Todos os direitos reservados.
      </div>
    </footer>
  )
}
