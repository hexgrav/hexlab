# Manual rápido para agentes (IA / devs)

> Leia isto primeiro. Objetivo: entender o kit em 2 minutos e entregar sem quebrar nada.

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
|-- assets/                         imagens animadas do README
|-- docs/
|     |-- ESTRUTURA.md              arvore completa
|     |-- CATALOGO.md               os 241 componentes, com caminho
|     `-- FONTES-E-PREVIEW.md       fontes usadas + previews
|-- biblioteca/
|     |-- componentes/react-bits/   js-css | ts-css | js-tailwind | ts-tailwind
|     `-- skills/
|           |-- gsap-skills/
|           |-- motion-design-skill/
|           |-- unslop/
|           `-- img2threejs/
|-- exemplos/
|     |-- menocare-site/
|     `-- particle-rays-demo/
|-- README.md
`-- MANUAL-AGENTES.md (este arquivo)
```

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
