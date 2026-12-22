import { useEffect, useState } from 'react'
import { whatsapp } from '../content'
import { WaButton } from './ui'

export function WhatsAppFloat() {
  return (
    <WaButton message={whatsapp.defaultMessage} aria-label="Falar com a Bloom no WhatsApp"
      className="pulse-ring btn fixed bottom-5 right-5 z-40 !h-14 !w-14 !rounded-full !p-0 text-[#25D366] [&>svg]:!h-7 [&>svg]:!w-7 [&>svg]:text-white bg-[#25D366] shadow-[0_12px_30px_-8px_rgba(37,211,102,.7)]">
      <span className="sr-only">WhatsApp</span>
    </WaButton>
  )
}

export function Toaster() {
  const [msg, setMsg] = useState('')
  useEffect(() => {
    let t
    const h = (e) => { setMsg(e.detail); clearTimeout(t); t = setTimeout(() => setMsg(''), 3800) }
    window.addEventListener('bloom:toast', h)
    return () => { window.removeEventListener('bloom:toast', h); clearTimeout(t) }
  }, [])
  return (
    <div role="status" aria-live="polite" className={`fixed bottom-24 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white shadow-xl transition-all duration-500 ${msg ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}>
      {msg}
    </div>
  )
}
