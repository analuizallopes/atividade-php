/**
 * Gera as imagens do tour "Entrando na escola" a partir da cena 3D (src/three/SchoolScene.jsx).
 *   public/tour/frame-XXX.webp  → retrato (celular)
 *   public/tour/wide-XXX.webp   → paisagem (computador/tablet)
 * Uso: npm run frames   (requer Playwright + Chromium)
 */
import { build, preview } from 'vite'
import { createRequire } from 'node:module'
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

const { chromium } = await import('playwright').catch(() => createRequire(import.meta.url)('playwright'))
const FRAMES = 48
const SETS = [
  { name: 'frame', width: 540, height: 960, scale: 1.5, quality: 62 },
  { name: 'wide', width: 1280, height: 720, scale: 1, quality: 58 },
]
const root = new URL('..', import.meta.url).pathname
const out = new URL('../public/tour/', import.meta.url)
await mkdir(out, { recursive: true })

await build({ root, mode: 'capture', logLevel: 'warn' })
const server = await preview({ root, mode: 'capture', build: { outDir: 'dist-capture' }, preview: { port: 4179, strictPort: true } })
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })

for (const set of SETS) {
  const page = await browser.newPage({ viewport: { width: set.width, height: set.height }, deviceScaleFactor: set.scale })
  page.on('console', (m) => m.type() === 'error' && console.error('[page]', m.text()))
  await page.goto('http://localhost:4179/capture.html')
  await page.waitForFunction(() => window.__ready && window.__setProgress, null, { timeout: 60000 })
  await page.waitForTimeout(1500)
  for (let i = 0; i < FRAMES; i++) {
    await page.evaluate((u) => window.__setProgress(u), i / (FRAMES - 1))
    await page.waitForTimeout(120)
    const png = await page.screenshot({ type: 'png' })
    await sharp(png).webp({ quality: set.quality }).toFile(new URL(`${set.name}-${String(i).padStart(3, '0')}.webp`, out).pathname)
    process.stdout.write(`\r${set.name} ${i + 1}/${FRAMES}`)
  }
  console.log()
  await page.close()
}
console.log('OK →', out.pathname)
await browser.close()
server.httpServer.close()
