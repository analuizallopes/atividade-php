/**
 * Gera a sequência de imagens do tour 3D usada no celular (public/tour/*.webp).
 * Uso: npm run build && npm run frames
 * Requer o Playwright com Chromium instalado (npm i -D playwright && npx playwright install chromium).
 */
import { preview } from 'vite'
import { createRequire } from 'node:module'
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

const { chromium } = await import('playwright').catch(() => createRequire(import.meta.url)('playwright'))

const FRAMES = 48
const W = 540, H = 960
const out = new URL('../public/tour/', import.meta.url)
await mkdir(out, { recursive: true })

const server = await preview({ preview: { port: 4179, strictPort: true } })
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1.5 })
page.on('console', (m) => m.type() === 'error' && console.error('[page]', m.text()))
await page.goto('http://localhost:4179/?capture=1')
await page.waitForFunction(() => window.__ready && window.__setProgress, null, { timeout: 60000 })
await page.waitForTimeout(1500)

for (let i = 0; i < FRAMES; i++) {
  await page.evaluate((u) => window.__setProgress(u), i / (FRAMES - 1))
  await page.waitForTimeout(120)
  const png = await page.screenshot({ type: 'png' })
  const name = `frame-${String(i).padStart(3, '0')}.webp`
  await sharp(png).webp({ quality: 62 }).toFile(new URL(name, out).pathname)
  process.stdout.write(`\r${i + 1}/${FRAMES}`)
}
console.log('\nOK →', out.pathname)
await browser.close()
server.httpServer.close()
