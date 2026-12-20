# Fontes e preview de estilos

> **Nota honesta:** o GitHub nao carrega fontes web de terceiros dentro do README.
> O preview abaixo usa a fonte se ela estiver instalada no seu aparelho; se nao estiver, cai para um fallback parecido (Arial/Georgia).
> Para usar a fonte de verdade no site, importe a familia no CSS do projeto (link do Google Fonts no fim).

![Preview de fontes](../assets/preview-fontes.svg)

## Fontes que ja aparecem nas demos deste kit

| Fonte | Onde aparece | Uso ideal | Fallback |
|---|---|---|---|
| **DM Sans** | `exemplos/particle-rays-demo/` (Google Fonts) | titulos e texto modernos, limpos | Arial / sans-serif |
| **Instrument Serif** | `exemplos/particle-rays-demo/` (Google Fonts, com italico) | destaque editorial, palavras de efeito | Georgia / serif |
| **Inter** | `exemplos/menocare-site/` (pilha do sistema) | texto de interface e leitura longa | "Segoe UI", system-ui, sans-serif |

Trechos reais encontrados nas demos:

```css
/* menocare-site */
font-family: Inter, "Segoe UI", system-ui, -apple-system, sans-serif;

/* particle-rays-demo (Google Fonts) */
DM Sans:400,500,600 + Instrument Serif (normal e italico)
```

## Pareamento recomendado (estilos de fonte)

| Estilo | Titulo | Texto | Sensacao |
|---|---|---|---|
| **Editorial premium** | Instrument Serif italico | DM Sans | revista chique, humana |
| **Produto limpo** | DM Sans 600 | Inter | SaaS claro, direto |
| **Impacto hero** | DM Sans 600 (grande) | Inter | forte sem gritar |

## Como importar no seu projeto

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
```

```css
:root {
  --sans: "DM Sans", Inter, "Segoe UI", system-ui, sans-serif;
  --serif: "Instrument Serif", Georgia, serif;
}
```

## Preview por categoria de componente

Cada imagem abaixo e um cartao animado (SVG) que representa a categoria.
O preview real de cada componente esta na pasta dele, em
`biblioteca/componentes/react-bits/<variante>/<Categoria>/<Nome>/` —
a lista completa com caminhos esta em [CATALOGO.md](CATALOGO.md).

### Backgrounds (69)

![Preview Backgrounds](../assets/preview-backgrounds.svg)

Exemplos: Silk, Aurora, DarkVeil, ParticleRays. Uso: fundo de hero sutil, baixo contraste atras do texto.

### Animations (39)

![Preview Animations](../assets/preview-animations.svg)

Exemplos: Magnet, ClickSpark, PixelTrail, StarBorder. Uso: cursor, clique e brilho pontual.

### Components (49)

![Preview Components](../assets/preview-components.svg)

Exemplos: TiltedCard, SpotlightCard, Dock. Uso: cards, menus e galerias.

### Micro (51)

![Preview Micro](../assets/preview-micro.svg)

Exemplos: DodgeField, Bobble, TiltedPill. Uso: microinteracao curta e opcional (nunca bloquear o CTA).

### TextAnimations (33)

![Preview TextAnimations](../assets/preview-textanimations.svg)

Exemplos: SplitText, BlurText, DecryptedText. Uso: um titulo-heroi por tela, nao todos os textos.

## Limite importante

Preview de **cada um dos 241 componentes** como imagem real exigiria renderizar todos em um projeto de demonstracao. Na pratica: rode o exemplo (`exemplos/`) ou copie o componente para um projeto e veja ao vivo. O catalogo aponta o caminho exato de cada um.
