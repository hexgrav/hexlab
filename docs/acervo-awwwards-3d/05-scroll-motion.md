# 05 — Scroll & Motion: coreografia com Lenis + GSAP

> Acervo Awwwards 3D · `CRIADOR HEX E VETOR` · menocare-ui-kit
> Complemento obrigatório: [`GSAP-PLUGINS.md`](../GSAP-PLUGINS.md) (os 25 plugins) e o lab [`exemplos/gsap-plugins-lab/`](../../exemplos/gsap-plugins-lab/).

O scroll é a interação mais usada de qualquer página. Em sites premiados, ele não “passa a página”: ele **conduz cenas**.
Aqui está o modelo mental e as receitas que funcionam.

---

## 1. A regra dos três relógios

| Relógio | Quem manda | Exemplo |
|---|---|---|
| **Tempo** | Timeline GSAP (`duration`, `ease`, `stagger`) | Entrada do loader, revelação do título, hover |
| **Scroll** | `ScrollTrigger` com `scrub` | Câmera que aproxima, objeto que gira, barra de progresso |
| **Ponteiro** | Mola no `requestAnimationFrame` | Parallax sutil, brilho no card, pulso do shader |

Nunca misture dois relógios na mesma propriedade. Se a câmera é guiada por scroll, o ponteiro só pode somar um deslocamento pequeno; se o título entra por tempo, não o prenda ao scroll.

**Um motor de scroll suave só:** Lenis **ou** ScrollSmoother **ou** scroll nativo. Dois motores brigam pelo mesmo `scrollTop` e causam tremor.

---

## 2. Lenis + ScrollTrigger (receita canônica)

```js
import Lenis from './vendor/lenis.mjs'; // módulo ES! veja armadilha na seção 8

gsap.registerPlugin(ScrollTrigger, SplitText);

const lenis = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 0.95 });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// âncoras com easing
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const el = document.querySelector(a.getAttribute('href'));
    if (!el) return;
    e.preventDefault();
    lenis.scrollTo(el, { duration: 1.35, easing: (t) => 1 - Math.pow(1 - t, 4) });
  });
});
```

**Por que funciona:** o Lenis intercepta roda/touch, anima o scroll real da janela e emite eventos; o `ScrollTrigger.update` mantém os triggers sincronizados, e o `gsap.ticker` usa o mesmo loop de frames do GSAP (sem dois `requestAnimationFrame` competindo).

**Reduced motion:** não instancie o Lenis (`prefers-reduced-motion: reduce` → scroll nativo) e não crie os `ScrollTrigger` de coreografia.

```js
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const lenis = reduce ? null : new Lenis({ duration: 1.1 });
```

---

## 3. ScrollTrigger: as 8 opções que importam

```js
ScrollTrigger.create({
  trigger: '.hero',        // elemento que dispara
  start: 'top top',        // quando o topo do trigger encontra o topo do viewport
  end: 'bottom top',       // quando o fim do trigger encontra o topo do viewport
  scrub: 1,                // liga a animação ao scroll, com 1s de suavização
  pin: false,              // fixa o trigger durante o intervalo
  markers: false,          // true só em desenvolvimento
  once: true,              // para revelações de entrada (não volta ao rolar para cima)
  invalidateOnRefresh: true, // recalcula valores em funções (() => ...) no resize
});
```

| Conceito | Valor típico | Observação |
|---|---|---|
| `scrub: true` | sem suavização | Movimento “colado” ao dedo; use em barras de progresso |
| `scrub: 0.6–1.5` | suavização | Ideal para câmera/objetos: dá peso e evita saltos |
| `pin: true` | fixa o elemento | Cuidado: `pin` dentro de ancestral com `transform` quebra |
| `start/end` com `clamp()` | `'clamp(top 85%)'` | Evita que a animação já comece “atrasada” ao recarregar no meio da página |
| `fastScrollEnd: true` | — | Evita que animações de entrada fiquem pela metade em scroll rápido |
| `gsap.matchMedia()` | breakpoints | Cria/desfaz triggers por tamanho de tela e por reduced-motion |

### Timeline com scrub (câmera cinematográfica)

```js
const state = { camZ: 6.4, objX: 1.3, objY: 0.1, scrollRot: 0, scrollTilt: 0 };

gsap.timeline({
  scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 },
})
  .to(state, { camZ: () => state.baseZ + 2.4, objY: () => state.baseY + 1.35, objX: () => state.baseX - 1.9, ease: 'none' }, 0)
  .to(state, { scrollRot: 1.25, scrollTilt: 0.38, ease: 'none' }, 0);
```

O loop 3D só lê `state` — não existe animação de câmera espalhada pelo código. Para cenas mais longas, use um container de `400vh` e uma timeline com 4–5 trechos:

```js
const tl = gsap.timeline({ scrollTrigger: { trigger: '.cine', start: 'top top', end: 'bottom bottom', scrub: 1 } });
tl.to(state, { camZ: 4.2, camX: 0, camY: 0.4, duration: 1, ease: 'power2.inOut' })   // shot 1: aproxima
  .to(state, { camX: 2.2, camY: -0.3, duration: 1.2, ease: 'power1.inOut' })          // shot 2: orbita
  .to(state, { objScale: 0.55, objX: -1.6, duration: 1, ease: 'power2.inOut' })        // shot 3: revela texto
  .to(state, { camZ: 8.5, objScale: 1, objX: 0, duration: 1, ease: 'power2.inOut' });  // shot 4: encerra
```

O HTML de cada “shot” fica em `<div class="cine__sticky">` com `position: sticky; top: 0; height: 100svh`, e as trocas de texto usam timelines próprias com `scrub` no mesmo container (ou `toggleClass` / `onUpdate` por progresso).

---

## 4. Revelações de entrada (o básico que todo site precisa)

```js
// blocos: sobem 36px e aparecem, uma única vez
gsap.utils.toArray('[data-reveal]').forEach((el) => {
  gsap.from(el, {
    y: 36, autoAlpha: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 88%', once: true },
  });
});

// títulos: máscara por linha com SplitText (autoSplit refaz o split no resize)
gsap.utils.toArray('[data-split]').forEach((el) => {
  SplitText.create(el, {
    type: 'lines', mask: 'lines', autoSplit: true,
    onSplit(self) {
      return gsap.from(self.lines, {
        yPercent: 115, duration: 1.15, stagger: 0.085, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 86%', once: true },
      });
    },
  });
});
```

- Espere `await document.fonts.ready` antes de dividir títulos (evita reflow e linhas erradas).
- `SplitText` mantém o texto acessível (o texto original continua no DOM para leitores de tela).
- Stagger só em entradas; nunca em loops contínuos.

---

## 5. Pin, sticky e progresso

| Técnica | Quando | Cuidado |
|---|---|---|
| `position: sticky` | Cabeçalho de seção que acompanha a lista (processo, passos) | Pai não pode ter `overflow: hidden`; funciona sem JS |
| `pin: true` | Cena que ocupa a tela enquanto o conteúdo passa | Não use dentro de ancestral com `transform`; some no mobile se mal dimensionado |
| Barra de progresso | `gsap.to(el, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.secao', scrub: 0.6, start: 'top 70%', end: 'bottom 75%' } })` | Anime `scaleX` (GPU), não `width` |
| Contador de seção | `onUpdate: (self) => setIndex(Math.round(self.progress * (n - 1)))` | Atualize texto só quando o índice mudar |

---

## 6. Transições de página

### 6.1 MPA com View Transitions API (mais simples, nativo)

```css
@view-transition { navigation: auto; }                 /* cross-document (Chromium 126+) */
::view-transition-old(root) { animation: fade-out 0.35s ease both; }
::view-transition-new(root) { animation: fade-in 0.45s ease both; }
```

```html
<!-- o mesmo nome nas duas páginas faz o elemento “voar” de uma para a outra -->
<article class="case"><img src="capa.jpg" style="view-transition-name: capa-caso-01" alt=""></article>
```

- Cross-document: só mesma origem, navegação MPA; navegadores sem suporte simplesmente navegam normalmente (fallback automático).
- Same-document (SPA): `document.startViewTransition(() => atualizarDOM())`.
- Respeite reduced motion: desligue as animações de `::view-transition-*`.

### 6.2 SPA/MPA com GSAP (cortina + conteúdo)

```js
async function navigate(url) {
  await gsap.to('.curtain', { scaleY: 1, transformOrigin: 'bottom', duration: 0.6, ease: 'expo.inOut' });
  const html = await (await fetch(url)).text();
  const doc = new DOMParser().parseFromString(html, 'text/html');
  document.querySelector('main').replaceWith(doc.querySelector('main'));
  history.pushState({}, '', url);
  window.scrollTo(0, 0);
  ScrollTrigger.refresh();
  await gsap.to('.curtain', { scaleY: 0, transformOrigin: 'top', duration: 0.8, ease: 'expo.inOut' });
}
```

- Para shared elements (título/imagem que viaja da grade para o detalhe), use `Flip.getState()` / `Flip.from()` — ver [`GSAP-PLUGINS.md`](../GSAP-PLUGINS.md).
- Bibliotecas consagradas: **Barba.js** (MPA + GSAP), **Swup** (MPA leve), **Framer Motion / Motion** (`AnimatePresence` em React).
- Sempre trate: botão voltar, links externos, âncoras, foco (mova o foco para o `<h1>` da nova página) e `ScrollTrigger.refresh()` depois da troca.

---

## 7. Ponteiro, mola e cursor

```js
// mola simples e robusta para parallax/reação
const target = { x: 0, y: 0 };
const current = { x: 0, y: 0 };
hero.addEventListener('pointermove', (e) => {
  const r = hero.getBoundingClientRect();
  target.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  target.y = ((e.clientY - r.top) / r.height) * 2 - 1;
}, { passive: true });

function tick() {
  current.x += (target.x - current.x) * 0.06;   // 0.04–0.1: mais lento = mais peso
  current.y += (target.y - current.y) * 0.06;
  requestAnimationFrame(tick);
}
```

- **Cursor customizado:** só em `(hover: hover) and (pointer: fine)`; nunca esconda o cursor nativo em campos de formulário; mantenha o alvo clicável ≥ 44px; `aria-hidden="true"` no elemento visual.
- **Ímã magnético em botões:** desloque no máximo 6–10 px e volte a zero no `pointerleave`; não impeça o clique.
- **Energia do ponteiro:** guarde o timestamp do último movimento; se o ponteiro parar por > 140 ms, a energia (`amp`) decai para 0. É o que faz o objeto “acalmar” sozinho.

---

## 8. Armadilhas reais (aprendidas construindo o lab)

1. **Lenis UMD + GSAP global quebram juntos.** O build `lenis.min.js` (UMD/IIFE) usa `animate = new e` e depende de um identificador `e` de escopo superior; `gsap.min.js` como script clássico vaza `window.e`, e o Lenis passa a instanciar o objeto errado → `TypeError: this.animate.advance is not a function` a cada frame. **Solução:** importar `lenis.mjs` como módulo ES (`import Lenis from './vendor/lenis.mjs'`). Se precisar do build global, carregue o Lenis antes do GSAP e teste; o módulo é o caminho seguro.
2. **`scroll-behavior: smooth` + Lenis/ScrollToPlugin:** brigam. Com Lenis, remova o `scroll-behavior: smooth` do CSS (o próprio Lenis adiciona a classe `.lenis.lenis-smooth` e neutraliza).
3. **`pin` dentro de `transform`:** ScrollTrigger não consegue fixar direito; mova o pin para fora do ancestral transformado.
4. **`gsap.from` com `ScrollTrigger` e fontes carregando:** as posições mudam depois do carregamento da fonte; chame `ScrollTrigger.refresh()` após `document.fonts.ready`.
5. **Revelações que “já começaram” ao recarregar no meio da página:** use `start: 'clamp(top 88%)'`.
6. **Animar `top/left/width/height`:** causa layout a cada frame. Anime `transform`, `opacity`, `clip-path` (com moderação) e `scaleX` para barras.
7. **`will-change` em tudo:** gasta memória de GPU; aplique só em elementos que realmente animam e remova depois.
8. **Timeline infinita de CSS + GSAP no mesmo elemento:** um sobrescreve o outro; escolha um dono para cada propriedade.
9. **Eventos de scroll sem `passive: true`:** travam o scroll; listeners de `pointermove`/`scroll` devem ser passivos quando não chamam `preventDefault`.
10. **Lenis no reduced-motion:** não instancie; o CSS `@media (prefers-reduced-motion: reduce)` deve desligar animações e `scroll-behavior: auto`.

---

## 9. Easing: o temperamento do movimento

| Curva | Onde usar | Sensação |
|---|---|---|
| `power3.out` / `power4.out` | Entradas de blocos e textos | Desacelera com firmeza |
| `expo.out` | Títulos mascarados, cortinas | Chegada rápida e longa cauda |
| `power2.inOut` / `expo.inOut` | Loader, transições, câmera entre shots | Suave nas pontas |
| `none` (linear) | Trechos de scroll contínuo (rotação, câmera) | Previsível, “colado” ao scroll |
| `back.out(1.4)` | Microinterações (ícones, badges) | Leve overshoot, usar com parcimônia |
| `elastic` / `bounce` | Quase nunca em site premium | Parece brinquedo |

**Duração por tamanho:** microinterações 150–300 ms; blocos 0,6–1,0 s; títulos 1,0–1,4 s; cortinas 0,6–0,9 s. **Saída sempre mais curta que entrada.**

---

## 10. Receita de ouro (resumo)

1. `prefers-reduced-motion` decide o modo antes de qualquer animação.
2. Lenis (módulo ES) + `ScrollTrigger.update` + `gsap.ticker`; um motor só.
3. Estado único para câmera/objeto; GSAP anima o estado; o loop 3D lê o estado.
4. Entradas com `[data-reveal]` e `[data-split]` (`once: true`, `expo.out`).
5. Um pin/scrub por página, no máximo dois.
6. Transições de página com View Transitions API (ou cortina GSAP + Flip).
7. `ScrollTrigger.refresh()` depois de fontes e imagens.
8. Testar com mouse, touch, teclado, reduced-motion e sem WebGL.

---

*Próximo: [`06-direcao-arte-tipografia.md`](06-direcao-arte-tipografia.md).*
