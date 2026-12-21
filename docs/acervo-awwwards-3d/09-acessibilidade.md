# 09 — Acessibilidade para sites 3D (WCAG 2.2 na prática)

> Acervo Awwwards 3D · `CRIADOR HEX E VETOR` · menocare-ui-kit

Acessibilidade não é “versão sem graça”: é garantir que **a informação, os controles e o resultado não dependam de um único sentido, de um único dispositivo ou de um único caminho de renderização**.
Um canvas WebGL é pixels, não elementos — por isso tudo que importa precisa existir também em HTML.

---

## 1. As regras que mais impactam sites imersivos

| Regra | O que exigir | Como cumprir no 3D |
|---|---|---|
| **1.1.1 Conteúdo não textual** | Toda imagem/objeto com significado tem alternativa | Canvas decorativo → `aria-hidden="true"`; se o 3D comunica algo (produto, dado), descreva em texto visível ou `aria-label`/`<figcaption>` |
| **1.4.3 Contraste (mínimo)** | Texto normal ≥ 4,5:1; grande ≥ 3:1 | Texto sobre área calma da cena ou sobre superfície; teste com o objeto em movimento |
| **1.4.11 Contraste não textual** | Controles, foco, bordas ≥ 3:1 | `:focus-visible` com outline de acento 2px + offset; nunca remova foco sem substituto |
| **2.1.1 Teclado** | Tudo operável por teclado | Links/botões reais (`<a>`, `<button>`), não `<div onclick>`; skip link; ordem de foco lógica |
| **2.2.2 Pausar, parar, ocultar** | Movimento automático > 5 s pode ser pausado | Ofereça pausa para loops/auto-scroll; loops ambientes são lentos e discretos |
| **2.3.1 Três flashes** | Nada pisca > 3 vezes/s | Evite strobo/glitch rápido; transições suaves |
| **2.4.7 Foco visível** | Foco de teclado sempre visível | `:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }` |
| **2.4.11 Foco não obscurecido (AA, 2.2)** | Elemento focado não pode ficar escondido atrás de header fixo/overlay | `scroll-padding-top` no html + header que não cobre o foco; evite overlays fixos sobre conteúdo focado |
| **2.5.8 Tamanho do alvo (AA, 2.2)** | Alvo ≥ 24×24 CSS px (recomendado 44×44) | Botões/links com `min-height: 44px`; ícones com área clicável generosa |
| **2.5.7 Movimento por arrasto** | Alternativa para arrastar | Se há carrossel arrastável, tenha setas/botões |
| **3.3.2 Rótulos/instruções** | Formulários com label e erros claros | `<label for>`, `aria-describedby`, mensagem de erro específica |
| **4.1.2 Nome, função, valor** | Componentes com estado acessível | Menu `aria-expanded`, botão de som `aria-pressed`, diálogo com `role="dialog"` e foco preso |
| **2.3.3 Animação de interação (AAA, boa prática)** | Reduced motion respeitado | `prefers-reduced-motion` com alternativa desenhada (seção 2) |

Referência: WCAG 2.2 (W3C). No Brasil, alinhado à ABNT NBR 17225 e à Lei Brasileira de Inclusão (LBI).

---

## 2. `prefers-reduced-motion`: alternativa desenhada, não “site quebrado”

Quem ativa “reduzir movimento” no sistema (pessoas com transtornos vestibulares, enxaqueca, epilepsia fotossensível, TDAH, etc.) precisa de uma versão **estável e ainda bonita**.

| Movimento original | O que fazer com reduced-motion |
|---|---|
| Loader com cortina | Não exibir o loader; mostrar o conteúdo direto |
| Câmera guiada por scroll / parallax | Remover o scrub; renderizar **um quadro estático** bonito (o pôster) |
| Loop contínuo (objeto girando, partículas) | Renderizar 1 frame; sem loop de animação |
| Revelações com deslocamento | Conteúdo visível de imediato (sem `autoAlpha: 0`/`y`) |
| SplitText mascarado | Texto normal, sem máscara |
| Scroll suave (Lenis) | Não instanciar; scroll nativo |
| Auto-scroll / marquee | Pausar ou virar lista estática |
| Transição de página | Corte seco ou fade ≤ 200 ms |
| Som ambiente | Não iniciar automaticamente |

### CSS base

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
  }
  .loader { display: none; }
}
```

### JS (o padrão do lab)

```js
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduceMotion) {
  // 3D: um único render, sem loop, sem ponteiro, sem scrub
  state.time = 0.9;
  uniforms.uTime.value = state.time;
  matter.position.set(state.baseX, state.baseY, 0);
  renderer.render(scene, camera);
}
// motion: retorna antes de criar Lenis, ScrollTriggers de coreografia e SplitText
```

**Importante:** estados iniciais “escondidos” (`opacity: 0`, `yPercent: 118`) devem ser aplicados **só via JS** e **nunca** quando `reduceMotion` for true. No CSS, não deixe `[data-reveal] { opacity: 0 }` — se o JS falhar, o conteúdo some.

### Controle em página (bônus)

Para experiências com muito movimento, ofereça também um botão “Pausar animações” no header (`aria-pressed`), que congela o loop e o scroll suave mesmo sem a preferência do sistema. É o que há de mais inclusivo.

---

## 3. Fallback sem WebGL (e quando o JS falha)

| Camada | O que garantir |
|---|---|
| **HTML primeiro** | Conteúdo, títulos, CTA e navegação existem no HTML, sem depender de JS |
| **Pôster CSS** | Gradientes/ruído que reproduzem a “cor” da cena atrás do canvas (`.hero__poster`) |
| **`try/catch` + `getContext`** | Se `new THREE.WebGLRenderer()` lançar erro ou não houver contexto, adicione `no-webgl` e mostre o pôster |
| **`webglcontextlost`** | Troque para o pôster, pare o loop, informe em texto se necessário |
| **HUD honesto** | O lab mostra `GLSL · ATIVO`, `GLSL · QUADRO FIXO` ou `PÔSTER · CSS` |
| **Sem JS** | O loader não pode ser um overlay fixo em CSS puro; ele só aparece se o JS adicionar uma classe/elemento (ou `<noscript><style>.loader{display:none}</style></noscript>`) |
| **Imagem/objeto com significado** | Descreva o que o objeto representa em texto próximo ou `aria-label` |

---

## 4. Teclado, foco e leitores de tela

- **Skip link** como primeiro elemento focável: `<a class="skip" href="#manifesto">Pular para o conteúdo</a>`.
- **Um `<h1>` por página**; hierarquia `h1 → h2 → h3` sem pular níveis.
- **Landmarks:** `<header>`, `<nav aria-label="Seções">`, `<main>`, `<section aria-labelledby>`, `<footer>`.
- **Links com destino claro:** “Ver as três frentes”, não “clique aqui”; links externos com `rel="noopener"` e aviso se abrem nova aba.
- **Foco após navegação SPA/transição:** `main.querySelector('h1').focus()` com `tabindex="-1"` e `outline: none` apenas para foco programático (use `:focus-visible` para manter o anel em teclado).
- **Menu mobile:** botão com `aria-expanded`, `aria-controls`, fechar com `Esc`, foco preso enquanto aberto.
- **Canvas:** `aria-hidden="true"` quando decorativo; se houver controles 3D reais (girar, zoom), forneça botões equivalentes.
- **Textos animados:** SplitText mantém o conteúdo acessível; se usar `aria-label` no título, garanta que o texto visual corresponda.
- **Formulários:** `<label>`, `autocomplete`, `inputmode`, mensagens de erro com `role="alert"` ou `aria-live="polite"`.
- **`prefers-contrast: more` / `forced-colors`:** teste com modo de alto contraste do Windows; não dependa só de cor para estados.

---

## 5. Movimento e conforto

- **Sem parallax agressivo** em elementos de texto (dificulta leitura).
- **Scroll suave moderado:** Lenis com `duration` ≤ 1,2 e sem `lerp` muito baixo (sensação de “flutuar” prolongada).
- **Nada de scroll horizontal forçado** sem alternativa; se usar, ofereça botões e teclado.
- **Sem autoplay de vídeo com som**; vídeos ambientes mudos com `playsinline` e pausa.
- **Transições de câmera:** evite FOV muito aberto + movimento rápido (sensação de vertigem); prefira movimentos lentos e previsíveis.
- **Flashes:** nenhum elemento pisca mais de 3 vezes por segundo; cuidado com shaders de glitch/strobo.

---

## 6. Teste de acessibilidade em 15 minutos

1. **Teclado:** desligue o mouse/touchpad e percorra a página com `Tab`/`Shift+Tab`/`Enter`/`Esc`. Tudo funciona? O foco é sempre visível? O foco nunca fica atrás do header?
2. **Leitor de tela:** ative NVDA (Windows) ou VoiceOver (macOS/iOS); navegue por títulos e landmarks; o canvas é ignorado? O CTA é anunciado?
3. **Reduced motion:** ative “Efeitos de animação: desativados” no Windows (ou emule `prefers-reduced-motion: reduce` no DevTools → Rendering). A página aparece completa e estática?
4. **Sem WebGL:** bloqueie WebGL (extensão ou `about:config`/flag) ou force `initGL` a falhar. O pôster aparece? O conteúdo e o CTA funcionam?
5. **Zoom 200%** e largura 320 px: sem overflow horizontal, sem texto cortado.
6. **Contraste:** DevTools → Rendering → “Emulate vision deficiencies” (protanopia, deuteranopia, tritanopia) e conferência de contraste nos textos sobre imagem.
7. **Áudio:** se houver som, começa mudo? O botão funciona por teclado? O estado é anunciado?
8. **Formulários:** erros são descritos em texto? O foco vai para o primeiro campo com erro?

---

## 7. Checklist de acessibilidade do lab VETOR° (referência)

- [x] Skip link e landmarks semânticos
- [x] Canvas `aria-hidden="true"` + pôster CSS por baixo
- [x] HUD textual indicando o modo (`GLSL · ATIVO`, `GLSL · QUADRO FIXO`, `PÔSTER · CSS`)
- [x] `prefers-reduced-motion`: sem loader, sem Lenis, sem scrub, sem loop, um quadro estático
- [x] `try/catch` no renderer + `webglcontextlost`
- [x] Foco visível (`:focus-visible` com acento) e alvos ≥ 44 px
- [x] Hover somente em `@media (hover: hover)`
- [x] Loop pausa fora da tela e em aba oculta
- [x] Contraste: texto principal osso sobre tinta; microcopy em cinza claro sobre tinta (conferir ≥ 4,5:1 em textos pequenos)

---

*Próximo: [`10-qa-checklist.md`](10-qa-checklist.md).*
