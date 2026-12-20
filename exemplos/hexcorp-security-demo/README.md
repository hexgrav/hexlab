# Hexcorp Security — demonstração

Site conceito de uma empresa de cibersegurança, construído do zero
a partir deste kit (`menocare-ui-kit`). Serve como vitrine de uso real
dos componentes: não é um site de produção e não coleta dados.

**[Ver demo ao vivo](https://hexcorp-demonstracao-site-conceito-de-nr9a5cmwrp.openbot.site)**

## Como rodar

```bash
npm install
npm run dev
```

Abre em `http://127.0.0.1:5173/` (ou a porta que o Vite mostrar).

## Build de produção

```bash
npm run build
```

## O que usa, de onde veio

| Seção | Componente do kit | Caminho no repo |
|---|---|---|
| Hero (fundo) | DarkVeil | `biblioteca/componentes/react-bits/js-css/Backgrounds/DarkVeil/` |
| Hero (glifos) | NeonGlyphs | `exemplos/menocare-site/src/components/` (componente da demo) |
| Botões | Magnet | `biblioteca/componentes/react-bits/js-css/Animations/Magnet/` |
| Selo giratório | CircularText | `biblioteca/componentes/react-bits/js-css/TextAnimations/CircularText/` |
| Serviços | SpotlightCard | `biblioteca/componentes/react-bits/js-css/Components/SpotlightCard/` |
| Resposta | Aurora + BlurText + TiltedCard | `Backgrounds/Aurora`, `TextAnimations/BlurText`, `Components/TiltedCard` |
| Laboratório | ParticleRays | demo em `exemplos/menocare-site/src/components/` |
| Desafio | DodgeField + ClickSpark | `Micro/DodgeField`, `Animations/ClickSpark` |
| Rolagem | GSAP + ScrollTrigger | skill em `biblioteca/skills/gsap-skills/` |

As cópias usadas pelo app ficam em `src/components/`.
As fontes são DM Sans, Instrument Serif e JetBrains Mono (Google Fonts).

## Estrutura

```text
hexcorp-security-demo/
|-- index.html
|-- package.json
|-- vite.config.js
`-- src/
      |-- main.jsx
      |-- App.jsx        toda a página e as seções
      |-- App.css        tema escuro, terminal e layout
      |-- index.css      base e foco visível
      `-- components/    cópias dos componentes do kit
```

## Regras aplicadas

- 1 elemento herói por seção; o resto apoia.
- `prefers-reduced-motion` pausa fundos e interações decorativas.
- Números do hero marcados como meta de conceito, não promessa oficial.

## Licenças

Componentes React Bits sob MIT + Commons Clause: pode usar em produtos,
não redistribuir os componentes como pacote. Ver
`biblioteca/componentes/react-bits/LICENSE.md`.
