# Awwwards 3D Lab — VETOR°

> **Demo técnica offline** do acervo [`docs/acervo-awwwards-3d/`](../../docs/acervo-awwwards-3d/README.md).
> Assinatura / autoria: **CRIADOR HEX E VETOR**.

Um estúdio fictício de direção de arte (**VETOR° — “Matéria que move marcas.”**) criado para demonstrar, em uma única página e **sem build nem internet**, o que o acervo ensina:

| Camada | O que a demo faz | Onde ver |
|---|---|---|
| **Conceito** | 1 ideia (matéria viva), 1 temperamento (escuro imersivo), 1 acento (`#ff5a1f`) | `index.html`, `style.css` |
| **Herói 3D autoral** | Icosaedro GLSL com simplex noise + FBM (respiração), Fresnel (borda de energia), especular e pulso gaussiano ao tocar | `app.js` → `VERT` / `FRAG` |
| **Poeira orbital** | 900 pontos em `THREE.Points` ao redor da matéria | `app.js` → `initGL()` |
| **Loader narrativo** | Contador 000→100 em mono + cortina que sobe e revela o título | `app.js` → `playIntro()` |
| **Scroll cinematográfico** | Lenis (módulo ES) + ScrollTrigger; a câmera se afasta e a matéria gira/sobe guiada pelo scroll | `app.js` → timeline de `#hero` |
| **Tipografia como hero** | Instrument Serif a ~190 px no desktop, revelação por linhas com SplitText (`mask: 'lines'`) | `style.css` → `.hero__title` |
| **1 spell por seção** | Toque na matéria → pulso no shader; cards com brilho que segue o ponteiro; processo com barra de progresso | `app.js` → `uPulse`, `.card`, `#meter` |
| **Acessibilidade** | Skip link, landmarks, foco visível, alvos ≥ 44 px, canvas `aria-hidden`, HUD de modo, `prefers-reduced-motion` com **um quadro estático** | `style.css`, `app.js` |
| **Fallback** | Sem WebGL (ou `webglcontextlost`): pôster CSS + HUD `PÔSTER · CSS`; sem JS o conteúdo continua no HTML | `app.js` → `initGL()` |

---

## Como abrir

O lab é 100% estático e offline (Three.js, GSAP, Lenis e fontes estão em `vendor/`). Precisa de um servidor local por causa dos módulos ES:

```powershell
# na raiz do menocare-ui-kit
python -m http.server 5197 --bind 127.0.0.1 --directory exemplos/awwwards-3d-lab
# abra http://127.0.0.1:5197/
```

Ou use a porta 5197 do preview que já está no ar durante o desenvolvimento.

> Não abra por `file://`: `import` de módulos ES e fontes falham fora de HTTP.

---

## Estrutura

```text
awwwards-3d-lab/
├── index.html                 marcação semântica (hero, manifesto, frentes, processo, convite)
├── style.css                  direção de arte, grid, superfícies, reduced-motion, mobile
├── app.js                     cena Three.js + shader GLSL, GSAP/ScrollTrigger/SplitText, Lenis
├── vendor/
│   ├── three.module.js        Three.js r187 (+ three.core.js)
│   ├── gsap.min.js            GSAP 3.15.1
│   ├── ScrollTrigger.min.js   GSAP ScrollTrigger
│   ├── SplitText.min.js       GSAP SplitText
│   ├── lenis.mjs              Lenis (módulo ES — ver armadilha abaixo)
│   └── fonts/                 Instrument Serif, Space Grotesk, JetBrains Mono (woff2, OFL 1.1)
└── README.md                  este arquivo
```

### Parâmetros de qualidade (QA)

`window.__VETOR__ = { gl, reduceMotion, hasGSAP }` é exposto para inspeção via console/CDP.

| Modo | O que foi verificado (Edge headless / CDP, SwiftShader) |
|---|---|
| Desktop 1440×900 | `glReady: true`, canvas 1440×900, loader some, título 190 px em Instrument Serif, CTA 51 px de altura, Lenis ativo, `scrollWidth === innerWidth`, nav ganha fundo após rolar, pulso registrado (`pulse > 0.6`), câmera muda de `camZ 6.4 → 8.8` no scroll, HUD `GLSL · ATIVO` |
| `prefers-reduced-motion: reduce` | `glReady: true` com **um único render** (sem loop, sem Lenis, sem scrub), loader ausente, título visível, HUD `GLSL · QUADRO FIXO`, dica “Movimento reduzido: cena estática” |
| Mobile 390×844 | canvas 390×844, sem overflow horizontal, título 68 px, CTA 51 px, links de nav ocultos, matéria sobe e centraliza |
| Console | 0 erros e 0 avisos |

---

## Decisões técnicas que valem copiar

1. **Estado único da cena.** O loop 3D só lê `state = { camZ, objX, objY, scrollRot, scrollTilt, amp, pulse, … }`; o GSAP anima o estado, nunca a câmera diretamente. Ponteiro e scroll não brigam.
2. **Shader barato e bonito.** 3 oitavas de simplex no **vertex** (poucos vértices), normal recalculada com dois vizinhos, Fresnel no fragment. **Zero post-processing** — grão e vinheta são CSS.
3. **Pausa de verdade.** `IntersectionObserver` no hero + `visibilitychange` param o `requestAnimationFrame`; DPR limitado a 1.75 (1.5 em ponteiro coarse).
4. **Reduced motion é um modo, não um remendo.** É decidido antes de criar Lenis/ScrollTrigger/SplitText; a cena renderiza um quadro estático e o HUD diz isso ao usuário.
5. **HUD honesto.** `GLSL · ATIVO`, `GLSL · QUADRO FIXO` ou `PÔSTER · CSS` — a pessoa sempre sabe o que está vendo.
6. **Loader só com JS.** O CSS nunca esconde o conteúdo; se o JS falhar, a página aparece inteira.

### Armadilha real: Lenis UMD + GSAP global

Carregar `lenis.min.js` (UMD) como script clássico **depois** de `gsap.min.js` quebra o loop com `TypeError: this.animate.advance is not a function`: o GSAP vaza um identificador global `e` e o Lenis 1.3 o usa internamente em `animate = new e`. A solução adotada aqui é importar o **módulo ES**:

```js
import Lenis from './vendor/lenis.mjs';
```

Detalhes em [`docs/acervo-awwwards-3d/05-scroll-motion.md`](../../docs/acervo-awwwards-3d/05-scroll-motion.md) §8.

---

## O que esta demo NÃO é

- Não é um site de cliente: **VETOR° é um estúdio fictício** e não há depoimentos, logos, prêmios, números ou avatares inventados.
- Não tem som (escopo offline e silencioso); a receita de som opcional está em [`07-som-loaders-transicoes.md`](../../docs/acervo-awwwards-3d/07-som-loaders-transicoes.md).
- Não usa modelos, imagens ou código de sites de referência — só técnicas estudadas e recriadas.

## Licenças dos vendors

| Arquivo | Licença |
|---|---|
| Three.js r187 | MIT |
| GSAP 3.15.1 + ScrollTrigger + SplitText | Licença padrão GSAP (“no charge”, uso comercial liberado desde a 3.13) |
| Lenis | MIT |
| Instrument Serif, Space Grotesk, JetBrains Mono | SIL Open Font License 1.1 |

Código próprio do lab (`index.html`, `style.css`, `app.js`): livre para reutilizar nos projetos Menocare. Autoria: **CRIADOR HEX E VETOR**.
