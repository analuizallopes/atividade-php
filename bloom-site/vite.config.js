import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import preact from '@preact/preset-vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

const page = (name) => resolve(import.meta.dirname, `${name}.html`)
const PAGES = ['index', 'escola', 'cursos', 'planos', 'teste', 'contato']

export default defineConfig(({ mode }) => {
  // `--mode capture` só serve para o script que gera as imagens do tour (usa React + Three.js).
  const capture = mode === 'capture'
  return {
    // O site usa o Preact (≈4 kB), com a mesma API do React (≈60 kB): carrega bem mais rápido.
    plugins: [capture ? react() : preact(), tailwindcss()],
    base: './',
    build: {
      rollupOptions: {
        // cada página do site carrega só o que precisa
        input: capture ? { capture: page('capture') } : Object.fromEntries(PAGES.map((n) => [n, page(n)])),
      },
      outDir: capture ? 'dist-capture' : 'dist',
    },
  }
})
