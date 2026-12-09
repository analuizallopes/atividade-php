import * as THREE from 'three'
import { BIRD } from '../components/brand'

const NAVY = '#1B2A5C'
const ROSE = '#E0394A'

function canvasTex(w, h, draw, { repeat } = {}) {
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  draw(c.getContext('2d'), w, h)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat) }
  return t
}

function drawBird(ctx, x, y, s, navy = NAVY, accent = ROSE) {
  ctx.save()
  ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-108, -106)
  ctx.fillStyle = navy
  ;[BIRD.wing, BIRD.body, BIRD.beak, BIRD.crown].forEach((d) => ctx.fill(new Path2D(d)))
  ctx.fillStyle = accent; ctx.fill(new Path2D(BIRD.wingTip))
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(91, 90, 2.6, 0, Math.PI * 2); ctx.fill()
  ctx.restore()
}

function arcText(ctx, text, cx, cy, r, startAngle, sweep, inward = true) {
  const chars = [...text]
  const step = sweep / (chars.length - 1)
  chars.forEach((ch, i) => {
    const a = startAngle + step * i
    ctx.save()
    ctx.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r)
    ctx.rotate(inward ? a + Math.PI / 2 : a - Math.PI / 2)
    ctx.fillText(ch, 0, 0)
    ctx.restore()
  })
}

/** Selo circular do logo (como na parede da recepção). */
export function logoTexture() {
  return canvasTex(1024, 1024, (ctx, w) => {
    const c = w / 2
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(c, c, c - 4, 0, Math.PI * 2); ctx.fill()
    ctx.strokeStyle = NAVY; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(c, c, c - 30, 0, Math.PI * 2); ctx.stroke()
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.font = '800 68px Montserrat, Arial, sans-serif'
    ctx.fillStyle = NAVY
    arcText(ctx, 'BLOOM LANGUAGE SCHOOL', c, c, c - 110, Math.PI * 1.13, Math.PI * 0.74)
    ctx.fillStyle = ROSE
    arcText(ctx, 'BLOOM LANGUAGE SCHOOL', c, c, c - 110, Math.PI * 0.87, -Math.PI * 0.74, false)
    drawBird(ctx, c + 10, c + 10, 3.1)
  })
}

/** Quadro da sala de aula. */
export function boardTexture() {
  return canvasTex(2048, 1024, (ctx, w, h) => {
    ctx.fillStyle = '#FDFDFB'; ctx.fillRect(0, 0, w, h)
    const g = ctx.createLinearGradient(0, 0, w, h)
    g.addColorStop(0, 'rgba(46,125,215,.06)'); g.addColorStop(1, 'rgba(224,57,74,.06)')
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.font = '900 260px Montserrat, Arial, sans-serif'
    ctx.fillStyle = NAVY; ctx.fillText('Hello!', w * 0.3, h * 0.42)
    ctx.fillStyle = ROSE; ctx.fillText('¡Hola!', w * 0.72, h * 0.42)
    ctx.font = '600 92px Caveat, "Comic Sans MS", cursive'
    ctx.fillStyle = '#6D4AFF'; ctx.fillText('Welcome to Bloom • Bienvenido', w * 0.5, h * 0.75)
    ctx.strokeStyle = NAVY; ctx.lineWidth = 8; ctx.lineCap = 'round'
    ctx.beginPath(); ctx.moveTo(w * 0.12, h * 0.6); ctx.quadraticCurveTo(w * 0.3, h * 0.66, w * 0.46, h * 0.6); ctx.stroke()
    drawBird(ctx, w * 0.92, h * 0.16, 1.2)
    ctx.font = '700 56px Inter, Arial'; ctx.fillStyle = 'rgba(27,42,92,.55)'; ctx.textAlign = 'left'
    ctx.fillText('Today: Greetings 👋', 70, 90)
  })
}

export function stripesTexture() {
  return canvasTex(64, 64, (ctx, w, h) => {
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = ROSE
    for (let x = 0; x < w; x += 16) ctx.fillRect(x, 0, 8, h)
  }, { repeat: [3, 1] })
}

export function woodTexture() {
  return canvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#8A5530'; ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 140; i++) {
      ctx.strokeStyle = `rgba(${60 + Math.random() * 40},${30 + Math.random() * 20},10,${0.08 + Math.random() * 0.12})`
      ctx.lineWidth = 1 + Math.random() * 3
      const x = Math.random() * w
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.bezierCurveTo(x + 10, h * 0.3, x - 10, h * 0.7, x + 4, h); ctx.stroke()
    }
    ctx.fillStyle = 'rgba(0,0,0,.18)'
    for (let x = 0; x < w; x += 128) ctx.fillRect(x, 0, 3, h)
  }, { repeat: [2, 1] })
}

export function signTexture() {
  return canvasTex(2048, 256, (ctx, w, h) => {
    ctx.fillStyle = NAVY; ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.font = '900 130px Montserrat, Arial, sans-serif'
    ctx.fillText('BLOOM LANGUAGE SCHOOL', w / 2, h / 2 + 6)
  })
}

export function glowTexture(color = '255,170,90') {
  return canvasTex(256, 256, (ctx, w) => {
    const g = ctx.createRadialGradient(w / 2, w / 2, w * 0.3, w / 2, w / 2, w / 2)
    g.addColorStop(0, `rgba(${color},.9)`); g.addColorStop(1, `rgba(${color},0)`)
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, w)
  })
}

export function posterTexture(kind) {
  return canvasTex(512, 700, (ctx, w, h) => {
    if (kind === 'es') {
      ctx.fillStyle = '#C60B1E'; ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = '#FFC400'; ctx.fillRect(0, h * 0.25, w, h * 0.5)
      ctx.fillStyle = '#C60B1E'; ctx.font = '900 92px Montserrat, Arial'; ctx.textAlign = 'center'; ctx.fillText('¡Vamos!', w / 2, h / 2 + 30)
    } else if (kind === 'en') {
      ctx.fillStyle = NAVY; ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = '#fff'; ctx.font = '900 100px Montserrat, Arial'; ctx.textAlign = 'center'
      ctx.fillText('SPEAK', w / 2, h * 0.38); ctx.fillStyle = ROSE; ctx.fillText('UP!', w / 2, h * 0.58)
      drawBird(ctx, w / 2, h * 0.8, 1.1, '#fff')
    } else {
      const g = ctx.createLinearGradient(0, 0, w, h)
      g.addColorStop(0, '#2E7DD7'); g.addColorStop(0.5, '#6D4AFF'); g.addColorStop(1, ROSE)
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = '#fff'; ctx.font = '900 70px Montserrat, Arial'; ctx.textAlign = 'center'
      ctx.fillText('ABC', w / 2, h * 0.45); ctx.font = '700 44px Inter, Arial'; ctx.fillText('learn · play · bloom', w / 2, h * 0.6)
    }
  })
}
