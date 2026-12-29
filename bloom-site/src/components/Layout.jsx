import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import Header from './Header'
import { Toaster, WhatsAppFloat } from './Chrome'
import { Footer } from '../sections/Info'
import { initReveals } from '../lib/motion'
import { Hummingbird } from './brand'

function Page({ current, children }) {
  useEffect(() => initReveals(document), [])
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">Pular para o conteúdo</a>
      <Header current={current} />
      <main id="conteudo">{children}</main>
      <Footer />
      <WhatsAppFloat />
      <Toaster />
    </>
  )
}

/** Monta uma página do site. */
export function mount(current, content) {
  createRoot(document.getElementById('root')).render(<StrictMode><Page current={current}>{content}</Page></StrictMode>)
}

/** Topo das páginas internas. */
export function PageHero({ title, subtitle }) {
  return (
    <section className="no-cv relative isolate overflow-hidden bg-navy-900 pb-16 pt-32 text-white sm:pb-20 sm:pt-40">
      <div className="absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-sky/40 glow" />
      <div className="absolute -right-24 top-0 -z-10 h-96 w-96 rounded-full bg-rose/35 glow" />
      <Hummingbird className="floaty absolute right-[6%] top-28 -z-10 hidden w-28 opacity-40 md:block" />
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <a href="index.html" className="text-sm font-semibold text-white/60 hover:text-white">← Início</a>
        <h1 className="rise mt-3 max-w-3xl text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">{title}</h1>
        {subtitle && <p className="rise mt-4 max-w-2xl text-lg text-white/80" style={{ '--i': 2 }}>{subtitle}</p>}
      </div>
    </section>
  )
}
