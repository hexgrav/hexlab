# Manual rápido para agentes (IA / devs)

> **Comece por [`AGENTS.md`](AGENTS.md)**: é o guia de entrada de 3 minutos (mapa, regras, GSAP, texturas, comandos e checklist). Este arquivo aprofunda fluxos, fontes e licenças.
>
> Objetivo: entender o kit em 2 minutos e entregar sem quebrar nada.

## Ativação rápida: palavra-chave H7-KIT

Se o usuário digitar **H7-KIT** (ou "ativa o kit H7"), ative este repositório assim:

1. Leia este manual inteiro.
2. Leia `docs/ESTRUTURA.md` e `docs/CATALOGO.md`.
3. Use a receita: 1 herói por tela, componente certo da variante certa, GSAP com limpeza no React, `prefers-reduced-motion` sempre.
4. Não empilhe efeitos. Fundo sussurra, conteúdo fala, CTA chama.

Frase de ativação sugerida para colar em outro agente:

```text
H7-KIT: use o repo menocare-ui-kit. Leia MANUAL-AGENTES.md e docs/ESTRUTURA.md,
escolha 1 componente herói de biblioteca/componentes/react-bits/js-css,
copie para src/components, anime com GSAP e respeite prefers-reduced-motion.
```

## O que é este repo

Kit interno da Menocare para criar sites/UI com animação de qualidade.

- **componentes prontos** para copiar (`biblioteca/componentes/`)
- **skills/guias** para decidir como animar (`biblioteca/skills/`)
- **demos** para copiar padrão real (`exemplos/`)
- **documentacao** (`docs/`): estrutura, catalogo dos 241 componentes, fontes e previews

Nao é um pacote npm. É um arsenal para copiar/colar com critério.

## Mapa rapido (estrutura nova)

```text
menocare-ui-kit/
|-- AGENTS.md                       <- COMECE AQUI: guia de 3 min para qualquer IA/agente
|-- MANUAL-AGENTES.md               <- este manual (fluxos, fontes, licencas)
|-- README.md                       <- vitrine + mapa rapido
|-- assets/                         imagens e previews do README
|-- docs/
|     |-- GALERIAS-ESTUDO.md        os 6 portoes antes de codar (Rebrand, Design Spells, CTA...)
|     |-- SKILLS-ESTUDO-4REPOS.md   Jakub, Elaya, Garden, MengTo
|     |-- AWWWARDS-PADRAO.md        playbook do que separa premiado de template
|     |-- GSAP-PLUGINS.md           estudo dos 25 plugins + nucleo + eases + React
|     |-- STACK-REAL-MAXIMA.md      stack, pipeline e performance
|     |-- ESTUDO-SITES-SOTM.md      31 Sites of the Month analisados
|     |-- REPOS-NECESSARIOS.md      repos e ferramentas essenciais
|     |-- ESTRUTURA.md              arvore de pastas
|     |-- CATALOGO.md               os 241 componentes, com caminho
|     |-- FONTES-E-PREVIEW.md       fontes usadas + previews
|     `-- acervo-awwwards-3d/      ACERVO AWWWARDS 3D (autoria: CRIADOR HEX E VETOR)
|           |-- README.md            mapa dos 12 guias
|           |-- 01..10-*.md          criterios, teardown, Three.js, GLSL, scroll, arte, som, performance, acessibilidade, QA
|           |-- 11-catalogo-links.md links curados (galerias, estudios, docs, assets)
|           |-- 12-catalogo-github.md  curadoria + estatisticas dos milhares de repos
|           |-- catalogo-github/      listas geradas por tema (top 300 geral + 11 categorias + estatisticas)
|           `-- dados/                repos-github.jsonl / .csv / .json + scripts de coleta e geracao
|-- biblioteca/
|     |-- componentes/react-bits/   js-css | ts-css | js-tailwind | ts-tailwind | sounds
|     |-- skills/                   gsap-skills, motion-design-skill, unslop, img2threejs,
|     |                             jakubkrehel, elayadesign, garden-skills, mengto
|     |-- texturas/polyhaven/       texturas PBR CC0 (rock_face, dark_rock_02) + README
|     `-- referencias-webgl/        10 repos reais de estudo (6 sites/projetos + webgl-noise, glsl-sandbox, phenomenon, awesome-casestudy)
|-- exemplos/
|     |-- menocare-site/            landing Menocare (Silk + DodgeField)
|     |-- particle-rays-demo/       laboratorio (ParticleRays + NeonGlyphs + GSAP)
|     |-- hexcorp-security-demo/    demo Hexcorp Security
|     |-- site-do-zero/             demo estilo site premiado
|     |-- gsap-plugins-lab/         lab com 18 plugins GSAP rodando (HTML puro, offline)
|     `-- awwwards-3d-lab/          lab 3D offline: estudio ficticio VETOR (Three.js r187 + GLSL + GSAP + Lenis)
`-- .gitignore
```

> **Assinatura / autoria:** `CRIADOR HEX E VETOR` — acervo Awwwards 3D e lab VETOR°. Preserve e cite ao usar ou estender.

## Como escolher a variante do React Bits

| Situacao do projeto | Use |
|---|---|
| React sem Tailwind/shadcn (Vite simples) | `biblioteca/componentes/react-bits/js-css/` |
| React + TypeScript sem Tailwind | `.../ts-css/` |
| React + Tailwind | `.../js-tailwind/` |
| React + TS + Tailwind | `.../ts-tailwind/` |

Sem shadcn/Tailwind configurado: nao rode `shadcn add`; copie a pasta `js-css` na mao.

## Receita (sempre)

1. Entenda o pedido: onde entra, objetivo, marca, mobile.
2. Defina **1 heroi**: fundo OU micro OU texto. Nao empilhe.
3. Escolha o componente (tabela abaixo ou `docs/CATALOGO.md`).
4. Copie para `src/components/<Nome>/`.
5. Ajuste imports; instale as dependencias que o componente usa.
6. Integre com `prefers-reduced-motion` e sem quebrar CTA/navegacao.
7. Valide: build + desktop + mobile + reduced-motion.

## Qual componente usar

| Preciso de | Pasta | Exemplos |
|---|---|---|
| Fundo de hero sutil | `Backgrounds/` | Silk, Aurora, DarkVeil |
| Microinteracao | `Micro/` | DodgeField, Bobble |
| Texto com impacto | `TextAnimations/` | SplitText, BlurText |
| Card/galeria/nav | `Components/` | TiltedCard, SpotlightCard, Dock |
| Cursor/scroll | `Animations/` | ClickSpark, Magnet, PixelTrail |

Previews animados por categoria: `assets/preview-*.svg` (tambem no README).

## Fontes

- **DM Sans + Instrument Serif**: demo `exemplos/particle-rays-demo/`
- **Inter (pilha do sistema)**: demo `exemplos/menocare-site/`
- Detalhes e pareamentos: `docs/FONTES-E-PREVIEW.md`

## Padroes obrigatorios

- **Reduced motion** ativo: pausar/remover animacao decorativa.
- **GSAP**: `timeline` > `delay`; `x/y/scale/rotation/autoAlpha`; ScrollTrigger no topo; React com `useGSAP`/`gsap.context()` + `revert()`.
- **Timing**: hover <100ms, press <150ms; entrada desacelera, saida acelera.
- **Hierarquia**: 1 heroi por tela.
- **Nao quebrar**: CTA, formulario, navegacao, leitura.
- **Performance**: `transform/opacity`; evitar layout thrash.

## Fluxos por pedido

- **Site animado**: personalidade -> 1 fundo sutil -> 1-2 micros -> timeline/scroll -> QA.
- **UI generica/feia**: usar skill em `biblioteca/skills/unslop/` (ordem: espaco -> cor -> icone -> texto -> tipo -> layout -> detalhe -> visual -> motion).
- **3D fiel a imagem**: usar `biblioteca/skills/img2threejs/` (analisar -> spec -> passes -> comparar). Lado oculto = hipotese.

## O que NAO fazer

> Regras completas (as 10 que nao se quebram) e checklist de entrega: [`AGENTS.md`](AGENTS.md).

- Nao empilhar efeitos competindo no mesmo bloco.
- Nao ignorar `prefers-reduced-motion`.
- Nao cobrir texto/CTA com fundo barulhento.
- Nao commitar `node_modules/`, `dist/`, `.env`.
- Nao redistribuir os componentes React Bits como pacote/produto (Commons Clause).

## Checklist de entrega

- [ ] Build passa
- [ ] Desktop e mobile ok
- [ ] `prefers-reduced-motion` ok
- [ ] CTA/navegacao/form funcionam
- [ ] So 1 heroi por secao principal
- [ ] Dependencias novas listadas
