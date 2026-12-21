# GSAP Plugins Lab

Laboratório em HTML puro (sem build) com os plugins do **gsap 3.15.1** rodando de verdade. Os arquivos do GSAP ficam em `vendor/` (cópia local de `gsap/dist/*.min.js`), então funciona offline.

## Como abrir

```bash
# na raiz do menocare-ui-kit
python -m http.server 5199
# abra http://127.0.0.1:5199/exemplos/gsap-plugins-lab/
```

Também funciona abrindo `index.html` direto no navegador (todos os scripts são locais e clássicos, sem módulos).

## O que tem em cada seção

| Seção | Plugins demonstrados |
|---|---|
| Hero | `SplitText` (linhas com máscara, `autoSplit` + `onSplit`), `ScrollToPlugin` na navegação, `ScrollTrigger` na barra de progresso |
| 01 SVG | `DrawSVGPlugin`, `MorphSVGPlugin`, `MotionPathPlugin` |
| 02 UI | `Flip` (grade ↔ lista), `Draggable` + `InertiaPlugin`, `Observer` (roda, toque, arrasto) |
| 03 Texto | `ScrambleTextPlugin`, `TextPlugin`, `SplitText` por letras |
| 04 Eases | `CustomEase`, `CustomWiggle`, `CustomBounce` |
| 05 Física e extras | `Physics2DPlugin`, `ScrollTrigger` + `EasePack` (`rough`) |

## O que não está no lab (e por quê)

- `ScrollSmoother`: exige a estrutura `wrapper`/`content` na página inteira; documentado em `docs/GSAP-PLUGINS.md`.
- `GSDevTools`, `MotionPathHelper`: ferramentas de desenvolvimento; usar só em dev.
- `EaselPlugin`, `PixiPlugin`: dependem de EaselJS/PixiJS.
- `CSSRulePlugin`: descontinuado, substituído por variáveis CSS.
- `PhysicsPropsPlugin`: mesma ideia do Physics2D, mas em qualquer propriedade numérica.

Guia completo: [`docs/GSAP-PLUGINS.md`](../../docs/GSAP-PLUGINS.md).
