import { whatsapp } from '../content'

export function waHref(message = whatsapp.defaultMessage) {
  if (whatsapp.phone) return `https://wa.me/${whatsapp.phone}?text=${encodeURIComponent(message)}`
  return whatsapp.link
}

export function toast(text) {
  window.dispatchEvent(new CustomEvent('bloom:toast', { detail: text }))
}

/** onClick para links de WhatsApp: com link curto (sem número), copia a mensagem. */
export function onWaClick(message = whatsapp.defaultMessage) {
  return () => {
    if (whatsapp.phone) return
    try {
      navigator.clipboard?.writeText(message)
      toast('Mensagem copiada! É só colar no WhatsApp 💬')
    } catch { /* ignore */ }
  }
}

export function waProps(message) {
  return { href: waHref(message), target: '_blank', rel: 'noopener noreferrer', onClick: onWaClick(message) }
}
