import { useEffect, useRef } from 'react'
import SchoolScene from './SchoolScene'

/** Tela cheia só com a cena 3D; o script de captura chama window.__setProgress(u). */
export default function Capture() {
  const progress = useRef({ current: 0, instant: true }).current
  useEffect(() => {
    document.body.style.margin = 0
    window.__setProgress = (u) => new Promise((res) => {
      progress.current = u
      requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(res)))
    })
    setTimeout(() => document.fonts.ready.then(() => { window.__ready = true }), 3000)
  }, [progress])
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#8FB8F5 0%,#B9A8F5 45%,#F6B6C3 80%,#F8D9C8 100%)' }}>
      <SchoolScene progress={progress} capture />
    </div>
  )
}
