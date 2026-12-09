# Bloom Language School: site one-page

Site da **Bloom Language School**, escola de inglês e espanhol em Goiatuba-GO.
Feito com React + Vite + Tailwind CSS v4 + GSAP (ScrollTrigger) + Three.js/React Three Fiber + Lenis.

## Como rodar

```bash
cd bloom-site
npm install
npm run dev       # ambiente de desenvolvimento (http://localhost:5173)
npm run build     # gera a versão final em dist/
npm run preview   # testa a versão final localmente
```

A pasta `dist/` pode ser publicada em qualquer hospedagem estática (Netlify, Vercel, Hostinger, GitHub Pages…).

## Onde trocar textos, valores, fotos e links

**Tudo fica em um único arquivo: [`src/content.js`](src/content.js).**

- Itens com `// ✏️ TROCAR` ou `// ✏️ CONFIRMAR` são exemplos e precisam das informações reais.
- **Fotos:** coloque os arquivos em `public/img/` e informe o caminho (ex.: `photo: 'img/professores/ana.jpg'`).
  Enquanto o campo estiver vazio, o site mostra um placeholder ilustrado.
- **WhatsApp:** o link `https://wa.me/message/XBC3FMQ26SF4L1` já está configurado. Esse tipo de link não aceita
  mensagem pronta; por isso o site copia a mensagem (curso escolhido, resultado do teste, formulário…) e avisa o
  visitante para colar. **Recomendado:** preencha `whatsapp.phone` (ex.: `'5564999999999'`) para que todas as
  mensagens já cheguem escritas automaticamente.
- **Preços:** em `plans.showPrices` use `true` para exibir valores ou `false` para "Consulte pelo WhatsApp".
- **Promoção com contagem regressiva:** `plans.promo` (`enabled` e data `endsAt`).
- **Seções opcionais:** `inclusive.enabled`, `testimonials.videos` (IDs do YouTube), `footer.studentArea`, redes sociais vazias ficam ocultas.
- **SEO:** título, descrição e dados da escola (schema.org) ficam em `index.html`.

## Tour 3D ("Entrando na escola")

- **Desktop:** cena 3D em tempo real (`src/three/SchoolScene.jsx`), carregada sob demanda quando o visitante começa a rolar.
  A câmera percorre fachada → porta → recepção → sala de aula conforme o scroll (seção fixada + GSAP ScrollTrigger).
  A recepção foi inspirada no render enviado: painel de madeira com o selo iluminado, sofá com almofadas azuis, porta azul com listras.
- **Celular:** versão leve com sequência de 48 imagens (`public/tour/*.webp`) geradas a partir da própria cena 3D.
  Se a cena mudar, gere as imagens de novo:

  ```bash
  npm run build && npm run frames   # requer Playwright + Chromium
  ```

- **prefers-reduced-motion:** o tour vira uma grade estática com 4 imagens e todas as animações são desativadas.

## Estrutura

```
src/
  content.js            ← todo o conteúdo do site
  App.jsx               ← ordem das seções
  components/           ← menu, logo/beija-flor, botões, cursor, WhatsApp flutuante
  sections/             ← seções (Hero, Experience, About, Learning, People, Offer, Info)
  three/                ← cena 3D e texturas geradas em canvas
  lib/                  ← WhatsApp, Lenis/GSAP e animações de entrada
scripts/render-frames.mjs ← gera a sequência de imagens do tour para celular
```

## Desempenho

Lighthouse (build de produção, servidor local): **Desempenho ~89 no celular e ~100 no desktop**,
Acessibilidade 97, Boas práticas 100, SEO 100. Técnicas usadas: 3D e imagens do tour carregados só quando necessários,
seções abaixo da dobra renderizadas em segundo plano, `content-visibility`, fontes sem bloqueio de renderização.
