# MENOCARE UI KIT

![Hero animado](assets/hero-animado.svg)

> **O que é isso?** Um arsenal interno para criar sites e interfaces que parecem vivos, sem virar carnaval.
> Aqui mora o código, o gosto e o manual: componentes prontos, princípios de motion, truques de GSAP, fluxo de 3D por imagem e demos reais.
> **Regra de ouro:** um efeito impressiona; dez efeitos gritam. Escolha um herói.

## Manifesto

```text
  +----------------------------------------------------------+
  |  "Nao e sobre animar tudo.                              |
  |   E sobre fazer a tela parecer que sabe o que faz."     |
  +----------------------------------------------------------+
```

- Um botão que respira vale mais que dez banners gritando.
- O fundo sussurra; o conteúdo fala; o CTA não pisca, ele chama.
- Cada pixel tem função. Cada animação tem motivo. Cada página tem um batimento.
- Se parece template genérico de IA, volta pro forno.
- Se o usuário pediu menos movimento, o movimento respeita (`prefers-reduced-motion`).

---

## Mapa do kit (1 olhar)

```mermaid
flowchart LR
  A[Brief / Referencia] --> B{Escolha o heroi}
  B --> C[Background sutil<br/>React Bits]
  B --> D[Microinteracao<br/>React Bits]
  B --> E[Texto com presenca<br/>React Bits]
  C --> F[Motion com intencao<br/>GSAP + Motion Skill]
  D --> F
  E --> F
  F --> G[Polimento<br/>unslop]
  G --> H{QA}
  H -->|desktop/mobile/reduced-motion| I[Ship]
  B -. so se precisar .-> J[3D por imagem<br/>img2threejs]
  J --> F
```

## Arvore de pastas (uma dentro da outra, organizada)

```text
menocare-ui-kit/
|-- assets/                    imagens animadas deste README
|-- docs/                      catalogo, fontes e estrutura
|-- biblioteca/
|     |-- componentes/react-bits/   241 componentes x 4 variantes
|     `-- skills/                   gsap, motion, unslop, img2threejs
`-- exemplos/                  menocare-site + particle-rays-demo
```

Detalhe completo em [docs/ESTRUTURA.md](docs/ESTRUTURA.md).

## O que tem dentro

| Zona | O que é | Escopo | Licença |
|---|---|---:|---|
| `biblioteca/componentes/react-bits/` | 241 componentes React em 4 variantes | 241 x 4 pastas | MIT + Commons Clause |
| `biblioteca/skills/gsap-skills/` | Padrões GSAP/ScrollTrigger/React | skill | MIT |
| `biblioteca/skills/motion-design-skill/` | Timing, easing, camadas, acessibilidade | skill | MIT |
| `biblioteca/skills/unslop/` | Tirar cara genérica de UI | skill | CC BY 4.0 (atribuição: Damir Sokolovsky) |
| `biblioteca/skills/img2threejs/` | Imagem vira Three.js procedural | toolkit | Apache-2.0 |
| `exemplos/` | Demos reais (Menocare + laboratorio) | 2 projetos | ver fontes dos componentes |
| `docs/CATALOGO.md` | Lista dos 241 componentes com caminho | 1 arquivo | interno |
| `MANUAL-AGENTES.md` | Manual rapido para agentes/IA | 1 arquivo | interno |

## Preview animado por categoria

### Backgrounds (69)

![Preview Backgrounds](assets/preview-backgrounds.svg)

Silk, Aurora, DarkVeil, ParticleRays. Fundo de hero sutil, baixo contraste atrás do texto.

### Animations (39)

![Preview Animations](assets/preview-animations.svg)

Magnet, ClickSpark, PixelTrail, StarBorder. Cursor, clique e brilho pontual.

### Components (49)

![Preview Components](assets/preview-components.svg)

TiltedCard, SpotlightCard, Dock. Cards, menus e galerias.

### Micro (51)

![Preview Micro](assets/preview-micro.svg)

DodgeField, Bobble, TiltedPill. Microinteração curta; nunca bloquear o CTA.

### TextAnimations (33)

![Preview TextAnimations](assets/preview-textanimations.svg)

SplitText, BlurText, DecryptedText. Um título-herói por tela.

Lista completa: [docs/CATALOGO.md](docs/CATALOGO.md).

## Fontes do kit (com preview)

![Preview de fontes](assets/preview-fontes.svg)

| Fonte | Onde aparece | Uso |
|---|---|---|
| DM Sans | demo laboratorio | títulos modernos |
| Instrument Serif | demo laboratorio | destaque editorial/itálico |
| Inter | demo Menocare | texto de interface |

Detalhes, pareamentos e como importar: [docs/FONTES-E-PREVIEW.md](docs/FONTES-E-PREVIEW.md).

## Receita rápida (30 segundos)

1. **Direção:** 1 personalidade (`Premium` / `Playful` / `Corporate` / `Energetic`).
2. **1 herói:** um fundo OU micro OU texto animado. Não os três no máximo.
3. **Copie o componente:** `biblioteca/componentes/react-bits/js-css/<Categoria>/<Nome>/` para `src/components/<Nome>/`.
4. **Instale as deps** que o componente pedir (`gsap`, `three`, `ogl`, `framer-motion`...).
5. **Anime com intenção:** timeline GSAP; entrada desacelera, saída acelera.
6. **QA:** desktop + mobile + `prefers-reduced-motion`. CTA/navegação nunca quebram.

## Como usar um componente (exemplo Silk)

```jsx
import Silk from './components/Silk/Silk';

<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Silk color="#5227FF" speed={5} scale={1} noiseIntensity={1.5} />
</div>
```

Dica: sem shadcn/Tailwind no projeto, use a variante `js-css` e copie a pasta na mão.

## Padrões de motion (não negociáveis)

- **Hover** < 100ms, **press** < 150ms.
- **Entrada** desacelera; **saída** acelera. Linear = robótico.
- **1 herói** por tela; o resto apoia em silêncio.
- **`prefers-reduced-motion`:** pausar/remover efeito decorativo.
- **GSAP:** `timeline` > `delay`; ScrollTrigger no topo; React com `useGSAP`/`gsap.context()` + `revert()`.
- **Performance:** animar `transform`/`opacity`.

## Demos

```bash
cd exemplos/menocare-site
npm install
npm run dev
```

- `exemplos/menocare-site` — landing Menocare (Silk no hero + DodgeField).
- `exemplos/particle-rays-demo` — laboratório (ParticleRays/NeonGlyphs + GSAP).
- `exemplos/hexcorp-security-demo` — demonstração Hexcorp Security (DarkVeil, Aurora, SpotlightCard, TiltedCard, Magnet, ClickSpark, DodgeField). [Ver demo ao vivo](https://hexcorp-demonstracao-site-conceito-de-nr9a5cmwrp.openbot.site)

## Para agentes / IA

Leia [MANUAL-AGENTES.md](MANUAL-AGENTES.md) antes de mexer.

## Licenças e uso

- **React Bits (MIT + Commons Clause):** pode usar/modificar em sites/apps/produtos, inclusive comercial. Não pode vender/redistribuir os componentes em si como pacote/produto. Detalhes em `biblioteca/componentes/react-bits/LICENSE.md`.
- **unslop (CC BY 4.0):** manter atribuição a Damir Sokolovsky.
- **gsap-skills / motion-design-skill:** MIT. **img2threejs:** Apache-2.0.
- Não commitar segredos (`.env`), `node_modules/` ou `dist/`.

## Fontes

- https://github.com/DavidHDev/react-bits
- https://github.com/greensock/gsap-skills
- https://github.com/LottieFiles/motion-design-skill
- https://github.com/heydamir/unslop
- https://github.com/img2threejs/img2threejs
- https://github.com/google-gemini/demolab (referência de skill de front-end)

---

Feito para a equipe Menocare criar interfaces com personalidade, movimento e critério.
