import { useEffect, useState, startTransition } from 'react'
import Header from './components/Header'
import { Cursor, Toaster, WhatsAppFloat } from './components/Chrome'
import Hero from './sections/Hero'
import Experience from './sections/Experience'
import { About, Directors, Stats } from './sections/About'
import { Courses, Levels, Formats, Methodology, Reasons } from './sections/Learning'
import { Teachers, Inclusive, Trial, LevelQuiz } from './sections/People'
import { Plans, Events, Results, Testimonials, Online } from './sections/Offer'
import { Tips, Faq, Contact, Footer } from './sections/Info'
import { initReveals, initSmoothScroll, scrollToHash, ScrollTrigger } from './lib/motion'

export default function App() {
  // Seções abaixo da dobra são renderizadas em segundo plano (concurrent rendering),
  // evitando travar a thread principal no carregamento.
  const [rest, setRest] = useState(false)
  useEffect(() => { startTransition(() => setRest(true)) }, [])
  useEffect(() => {
    if (!rest) return
    const off = initReveals(document)
    window.dispatchEvent(new Event('bloom:rest'))
    if (location.hash) requestAnimationFrame(() => scrollToHash(location.hash))
    return off
  }, [rest])
  useEffect(() => {
    initSmoothScroll()
    // Recalcula os gatilhos de scroll quando a altura da página muda (fontes, imagens, seções renderizadas)
    let t, lastH = 0
    const ro = new ResizeObserver(([e]) => {
      const h = Math.round(e.contentRect.height)
      if (h === lastH) return
      lastH = h
      clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 300)
    })
    ro.observe(document.getElementById('conteudo'))
    return () => { clearTimeout(t); ro.disconnect() }
  }, [])

  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Experience />
        {rest && (
          <>
            <About />
            <Directors />
            <Stats />
            <Courses />
            <Levels />
            <Formats />
            <Methodology />
            <Reasons />
            <Teachers />
            <Inclusive />
            <Trial />
            <LevelQuiz />
            <Plans />
            <Events />
            <Results />
            <Testimonials />
            <Online />
            <Tips />
            <Faq />
            <Contact />
          </>
        )}
      </main>
      {rest && <Footer />}
      <WhatsAppFloat />
      <Toaster />
      <Cursor />
    </>
  )
}
