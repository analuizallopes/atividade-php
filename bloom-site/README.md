# Bloom Language School: site one-page

Site da **Bloom Language School**, escola de inglês e espanhol em Goiatuba-GO.
Feito com Vite + Preact (API do React, bem mais leve) + Tailwind CSS v4. Animações em CSS puro.
O site é dividido em páginas leves: cada página baixa só o que precisa.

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

## Páginas

| Arquivo | Página | Seções |
|---|---|---|
| `index.html` → `src/pages/home.jsx` | Início | Hero, resumo da escola, números, prévia dos cursos, "Explore a Bloom" (botões para as outras páginas), aula grátis, depoimentos |
| `escola.html` → `src/pages/escola.jsx` | A Escola | Tour virtual, história, diretores, números, professores, atendimento inclusivo, eventos, resultados |
| `cursos.html` → `src/pages/cursos.jsx` | Cursos | Cursos, níveis, formatos, metodologia, 5 motivos, aulas on-line |
| `planos.html` → `src/pages/planos.jsx` | Planos | Planos, FAQ |
| `teste.html` → `src/pages/teste.jsx` | Teste de nível | Quiz, dicas de inglês |
| `contato.html` → `src/pages/contato.jsx` | Contato | Mapa, formulário, FAQ |

Para mudar uma seção de página, basta mover a linha correspondente (ex.: `<Faq />`) de um arquivo `src/pages/*.jsx` para outro.
O menu fica em `nav` e os cartões da página inicial em `explore`, ambos em `src/content.js`.
Na Vercel, `vercel.json` (`cleanUrls`) deixa os endereços sem `.html` (ex.: `/cursos`).

## Tour virtual ("Entrando na escola")

Sequência de 48 imagens geradas a partir de uma cena 3D (`src/three/SchoolScene.jsx`):
`public/tour/frame-*.webp` (celular, retrato) e `public/tour/wide-*.webp` (computador, paisagem).
A imagem muda conforme o visitante rola a página. Nenhum 3D roda no site, por isso é leve em qualquer aparelho.
Se a cena mudar, gere as imagens de novo:

```bash
npm run frames   # requer Playwright + Chromium
```

Com "reduzir movimento" ativado no aparelho, o tour vira uma grade com 4 imagens e as animações são desligadas.

## Estrutura

```
*.html                  ← uma por página (título e descrição para o Google)
src/
  content.js            ← todo o conteúdo do site
  pages/                ← quais seções aparecem em cada página
  components/           ← menu, layout, logo/beija-flor, botões, WhatsApp flutuante
  sections/             ← seções (Hero, Home, Experience, About, Learning, People, Offer, Info)
  three/                ← cena 3D usada só para gerar as imagens do tour (capture.html)
  lib/                  ← WhatsApp e animações de entrada
scripts/render-frames.mjs ← gera as imagens do tour
```

## Desempenho

Lighthouse (build de produção, servidor local): **Desempenho 99–100 no celular e 100 no computador**,
Acessibilidade 96–97, Boas práticas 100, SEO 100. JavaScript da página inicial: ~32 kB compactado (antes ~470 kB + 3D).
