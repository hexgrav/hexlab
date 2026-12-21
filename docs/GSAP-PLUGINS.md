# GSAP: estudo completo dos plugins

> Pesquisa feita em 20/12/2026 com o pacote **gsap@3.15.1** (instalado em `hexgrave-one-thread/node_modules/gsap`) e a documentação oficial em [gsap.com/docs/v3](https://gsap.com/docs/v3/).
> **Licença:** desde a versão 3.13 (GSAP passou a ser produto da Webflow) **todos os plugins são gratuitos**, inclusive os que antes eram exclusivos do clube pago. Licença padrão "no charge" (`gsap.com/standard-license`): uso comercial liberado, sem taxa. Basta não revender o GSAP em si.

## TL;DR

- O `gsap` já traz o **núcleo** (tween, timeline, CSS, atributos, snap, modifiers, utils, `matchMedia`, `context`) e **5 plugins internos** que não precisam de registro.
- Os outros **25 plugins** ficam em arquivos separados (`gsap/ScrollTrigger`, `gsap/SplitText`...) e precisam de `gsap.registerPlugin(...)` uma vez.
- Na prática, 8 plugins cobrem 90% de um site Awwwards: **ScrollTrigger, ScrollSmoother, SplitText, DrawSVGPlugin, Flip, Observer, CustomEase, Draggable + InertiaPlugin**.
- React: use `@gsap/react` (`useGSAP`) para limpar animações automaticamente.
- Em produção, importe só os plugins usados (tree-shaking). `gsap/all` carrega tudo e engorda o bundle.

## Como carregar

```bash
npm install gsap @gsap/react
```

```js
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)
```

- Registrar duas vezes não faz mal; esquecer de registrar causa erro ou o plugin é ignorado.
- CDN (para labs/HTML puro):

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js"></script>
<script>gsap.registerPlugin(ScrollTrigger)</script>
```

- `import { gsap } from 'gsap/all'` (ou `gsap/dist/*`) inclui todos os plugins. Use só em protótipos.
- Cada plugin também existe como `gsap/dist/Nome.min.js` (arquivo único, para `<script>` direto).

## Mapa rápido

| Plugin | Categoria | Em uma frase | Import |
|---|---|---|---|
| **CSSPlugin** | núcleo | Anima qualquer propriedade CSS (transform, cor, filtro, variável CSS) | embutido |
| **AttrPlugin** | núcleo | Anima atributos SVG/HTML (`attr: { cx, r, width }`) | embutido |
| **ModifiersPlugin** | núcleo | Intercepta o valor de cada tick (travar, enrolar, mapear) | embutido |
| **SnapPlugin** | núcleo | "Ímã" em cada tick para incremento ou lista (`snap: { x: 100 }`) | embutido |
| **EndArrayPlugin** | núcleo | Anima elementos de um array numérico | embutido |
| **ScrollTrigger** | scroll | Liga animações ao scroll: scrub, pin, snap, callbacks | `gsap/ScrollTrigger` |
| **ScrollSmoother** | scroll | Scroll suave nativo + `data-speed`/`data-lag` (exige ScrollTrigger) | `gsap/ScrollSmoother` |
| **ScrollToPlugin** | scroll | Anima `window.scrollTo` ou o scroll de um elemento | `gsap/ScrollToPlugin` |
| **SplitText** | texto | Divide texto em linhas, palavras e letras acessíveis | `gsap/SplitText` |
| **ScrambleTextPlugin** | texto | Efeito "decodificando" caracteres aleatórios até revelar o texto | `gsap/ScrambleTextPlugin` |
| **TextPlugin** | texto | Troca o texto caractere por caractere (typewriter) | `gsap/TextPlugin` |
| **DrawSVGPlugin** | SVG | Desenha/apaga o traço de um SVG progressivamente | `gsap/DrawSVGPlugin` |
| **MorphSVGPlugin** | SVG | Transforma um path em outro (mesmo com pontos diferentes) | `gsap/MorphSVGPlugin` |
| **MotionPathPlugin** | SVG | Move qualquer objeto ao longo de um path ou coordenadas | `gsap/MotionPathPlugin` |
| **MotionPathHelper** | SVG (dev) | Editor visual do motion path no navegador (exige MotionPathPlugin) | `gsap/MotionPathHelper` |
| **Flip** | UI | Anima entre dois estados de layout (grade ↔ lista, card ↔ modal) | `gsap/Flip` |
| **Draggable** | UI | Arrasta, gira e joga qualquer elemento (mouse/touch) | `gsap/Draggable` |
| **InertiaPlugin** | UI | Inércia/momento após soltar (exige Draggable ou `velocity`) | `gsap/InertiaPlugin` |
| **Observer** | UI | Unifica wheel, touch, pointer e scroll num só callback direcional | `gsap/Observer` |
| **Physics2DPlugin** | outros | Movimento com velocidade, ângulo, gravidade e atrito | `gsap/Physics2DPlugin` |
| **PhysicsPropsPlugin** | outros | Física (velocidade/aceleração/atrito) em qualquer número | `gsap/PhysicsPropsPlugin` |
| **GSDevTools** | outros (dev) | Painel de debug: timeline, câmera lenta, in/out, atalhos | `gsap/GSDevTools` |
| **EaselPlugin** | outros | Filtros de cor em objetos EaselJS/CreateJS | `gsap/EaselPlugin` |
| **PixiPlugin** | outros | Anima objetos PixiJS (posição, escala, filtros, cor) | `gsap/PixiPlugin` |
| **CSSRulePlugin** | outros | Anima regra de CSS (pseudo-elementos). **Descontinuado** | `gsap/CSSRulePlugin` |
| **CustomEase** | eases | Qualquer curva de easing via SVG path ou `cubic-bezier` | `gsap/CustomEase` |
| **CustomWiggle** | eases | Easing de oscilação (requer CustomEase) | `gsap/CustomWiggle` |
| **CustomBounce** | eases | Easing de quique + squash/stretch sincronizado (requer CustomEase) | `gsap/CustomBounce` |
| **EasePack** | eases | Eases extras: `rough`, `slow`, `expoScale` | `gsap/EasePack` |
| **useGSAP** | React | Hook que cria e limpa animações com `gsap.context()` | `@gsap/react` |

---

## Núcleo (já vem no `gsap`)

### CSSPlugin

Anima qualquer propriedade CSS animável e muitas que não são. Propriedades com hífen viram camelCase (`fontSize`, `backgroundColor`).

```js
gsap.to('.card', { x: 120, rotate: 8, scale: 1.05, opacity: 1, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out' })
// variáveis CSS: nativas, sem plugin
gsap.to('html', { '--accent': 100, duration: 2 })
```

- Atalhos de transform: `x`, `y`, `rotation`, `scale`, `skew`, `transformOrigin`.
- `xPercent`/`yPercent` são relativos ao próprio tamanho (ótimo para centralizar).
- `autoAlpha` = `opacity` + `visibility: hidden` quando chega a 0 (bom para acessibilidade/foco).

### AttrPlugin

Anima atributos numéricos de SVG/HTML (não use para propriedades CSS).

```js
gsap.to('rect', { attr: { x: 100, y: 40, width: 300, height: '50%' }, duration: 1 })
```

### ModifiersPlugin

Intercepta o valor que seria aplicado a cada tick e devolve outro valor. Útil para loop infinito, carrossel sem emenda, mapear um valor em outro.

```js
// carrossel infinito: quando x passa de 500, volta para 0
gsap.to('.item', { x: '+=500', duration: 4, repeat: -1, ease: 'none',
  modifiers: { x: (v) => `${gsap.utils.wrap(0, 500, parseFloat(v))}px` } })
```

### SnapPlugin

Faz o valor "pular" para o mais próximo de uma lista ou incremento **durante** o tween.

```js
gsap.to('.box', { x: 437, duration: 1.2, snap: { x: 100 } })        // múltiplos de 100
gsap.to('.box', { x: 437, duration: 1.2, snap: { x: [0, 200, 400] } }) // lista
```

### EndArrayPlugin

Anima os valores de um array numérico (útil para canvas/Three.js).

```js
const state = { values: [0, 0, 0] }
gsap.to(state.values, { endArray: [10, 20, 30], duration: 1, onUpdate: draw })
```

### Utilitários e recursos do núcleo que todo projeto usa

```js
gsap.utils.clamp(0, 100, v); gsap.utils.mapRange(0, 1, 0, 100, v); gsap.utils.interpolate(a, b, t)
gsap.utils.random(10, 50, true); gsap.utils.wrap(0, 360, angle); gsap.utils.toArray('.item')

// responsivo + acessibilidade no mesmo lugar
const mm = gsap.matchMedia()
mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
  gsap.to('.hero', { x: 200 })
  return () => {} // cleanup opcional
})
mm.add('(prefers-reduced-motion: reduce)', () => {
  gsap.set('.hero', { clearProps: 'all' })
})
```

- `gsap.context(fn, scope)` agrupa animações/ScrollTriggers e permite `ctx.revert()`.
- `gsap.ticker.add(fn)` roda junto com o render do GSAP (para Three.js/canvas).
- `gsap.delayedCall(1, fn)`, `gsap.quickTo(el, 'x', { duration: 0.4 })` (ótimo para seguir o mouse sem criar tweens novos).

---

## Scroll

### ScrollTrigger

Liga uma animação (ou callbacks) a posições de scroll. Sem "scroll-jacking".

```js
gsap.registerPlugin(ScrollTrigger)

gsap.to('.panel', {
  xPercent: -100, ease: 'none',
  scrollTrigger: {
    trigger: '.track', start: 'top top', end: '+=2000', pin: true, scrub: 1,
    snap: { snapTo: [0, 0.5, 1], duration: 0.4, ease: 'power2.inOut' },
    markers: true, // só em dev
  },
})
```

- **start/end**: `"top top"`, `"center center"`, `"bottom 80%"`, `"+=500"`, `"top+=100 bottom"`.
- **scrub**: `true` (gruda no scroll), `1` (persegue com 1s de atraso, mais orgânico).
- **pin: true**: fixa o elemento durante o trecho; `pinSpacing: false` evita o espaço extra.
- **toggleActions**: `"play pause resume reset"` para animações sem scrub.
- **once: true**, **anticipatePin: 1**, **invalidateOnRefresh: true** (recalcula valores em resize).
- **horizontal: true** ou `containerAnimation` para seções horizontais.
- Callbacks: `onEnter`, `onLeave`, `onEnterBack`, `onLeaveBack`, `onToggle`, `onUpdate`, `onScrubComplete`, `onRefresh`.
- ScrollTrigger também serve só para observar: `ScrollTrigger.create({ trigger, onEnter: () => ... })`.
- `ScrollTrigger.observe()` é o mesmo que `Observer.create()` (não precisa do arquivo do Observer).
- **Armadilhas**: não crie ScrollTrigger dentro de `requestAnimationFrame`; chame `ScrollTrigger.refresh()` depois de mudar o layout (imagens, fontes, accordion); com `pin` evite `transform` em ancestrais; não use `scroll-behavior: smooth` junto com scrub.

### ScrollSmoother

Scroll suave que usa o **scroll nativo** (sem scrollbar falsa), construído sobre o ScrollTrigger. Traz `data-speed` (parallax) e `data-lag` (atraso).

```html
<div id="smooth-wrapper"><div id="smooth-content"> ...site... </div></div>
```

```js
gsap.registerPlugin(ScrollTrigger, ScrollSmoother)

const smoother = ScrollSmoother.create({
  wrapper: '#smooth-wrapper', content: '#smooth-content',
  smooth: 1.2, effects: true, normalizeScroll: true,
})

smoother.effects('.parallax', { speed: 0.7, lag: 0.2 }) // ou data-speed / data-lag no HTML
smoother.paused(true) // trava o scroll (modal/menu)
smoother.scrollTo('.secao', true, 'top top') // com suporte a smooth
```

- `smoothTouch` vem desligado por padrão (deixe assim: no celular o scroll nativo é melhor).
- `effects` não deve ser aninhado (efeito dentro de efeito).
- `normalizeScroll: true` resolve a barra de endereço móvel que dança e jitter no iOS.
- Precisa de wrapper + content e de CSS `position: fixed` fora do content para elementos fixos (header, canvas de fundo).

### ScrollToPlugin

Anima o scroll da janela ou de um container (substitui `window.scrollTo` com controle de easing).

```js
gsap.registerPlugin(ScrollToPlugin)
gsap.to(window, { duration: 1, scrollTo: { y: '#capitulo-2', offsetY: 80, autoKill: true }, ease: 'power3.inOut' })
gsap.to('.lista', { duration: 0.6, scrollTo: { y: 'max' } })
```

- `autoKill: true` cancela se o usuário mexer na roda/scrollbar no meio.
- Não combine com `scroll-behavior: smooth` no CSS.

---

## Texto

### SplitText

Divide o texto em `lines`, `words` e `chars` (cada um em um elemento), com acessibilidade para leitor de tela, re-split responsivo e máscaras. Reescrito na v3.13 (menor e mais rápido).

```js
gsap.registerPlugin(SplitText)

const split = SplitText.create('.titulo', {
  type: 'lines,words', mask: 'lines', autoSplit: true, linesClass: 'linha',
  onSplit: (self) => gsap.from(self.lines, { yPercent: 110, stagger: 0.08, duration: 1, ease: 'expo.out' }),
})
```

- `type`: só o que você vai animar (`'chars'`, `'words,chars'`, `'lines'`...).
- `mask: 'lines' | 'words' | 'chars'`: envolve em um clip para efeito de cortina.
- `autoSplit: true` + `onSplit`: re-dividi quando a fonte carrega ou o container muda de largura; se você `return` a animação, o GSAP limpa e sincroniza sozinho.
- `aria: 'auto'` (padrão) põe `aria-label` no elemento e `aria-hidden` nos pedaços; use `aria: 'hidden'` + cópia sr-only se houver links dentro do texto.
- `deepSlice: true` para `<em>`, `<a>`, `<strong>` que atravessam linhas.
- `charsClass: 'char++'` numera automaticamente (`char1`, `char2`...); `propIndex: true` expõe `--char: n`.
- `split.revert()` restaura o HTML original; `split.kill()` só mata.

### ScrambleTextPlugin

Texto "decodificado": caracteres aleatórios que vão sendo revelados até o texto final.

```js
gsap.registerPlugin(ScrambleTextPlugin)
gsap.to('.codigo', {
  duration: 1.6,
  scrambleText: { text: 'ACESSO CONCEDIDO', chars: 'upperCase', speed: 0.4, revealDelay: 0.3, tweenLength: false },
})
```

- `chars`: `'upperCase'`, `'lowerCase'`, `'upperAndLowerCase'` ou string custom (`'01<>#'`).
- `revealDelay`: segura o texto embaralhado antes de revelar; `speed`: atualizações mais lentas; `delimiter: ' '` revela por palavra; `newClass`/`oldClass` estilizam.
- Ótimo em hovers de links, contadores e labels técnicos. Use com moderação (ruído visual).

### TextPlugin

Substitui o texto caractere a caractere (máquina de escrever) e reverte ao rebobinar.

```js
gsap.registerPlugin(TextPlugin)
gsap.to('.terminal', { duration: 2, text: { value: 'hexgrave@hexcorp:~$ scan --authorized', delimiter: '', speed: 0.6 } })
```

- `speed` calcula a duração sozinho (0.5 lento, 20 rápido); `type: 'diff'` anima só o que mudou; `padSpace: true` evita colapso de espaço; `newClass` estiliza o texto novo.

---

## SVG

### DrawSVGPlugin

Revela ou esconde o **traço** (stroke) de `path`, `line`, `polyline`, `polygon`, `rect`, `ellipse` controlando `stroke-dasharray/offset`.

```js
gsap.registerPlugin(DrawSVGPlugin)
gsap.from('.assinatura path', { drawSVG: 0, duration: 1.8, stagger: 0.1, ease: 'power2.inOut' })
gsap.to('.linha', { drawSVG: '20% 80%', duration: 1 })            // segmento visível
gsap.fromTo('.traco', { drawSVG: '0 5%' }, { drawSVG: '95% 100%' }) // dash correndo
```

- O valor descreve o **estado final** (de onde até onde o traço aparece), não o intervalo da animação.
- O elemento precisa ter `stroke` (via CSS ou atributo) e `fill: none` quando for só linha.
- `"live"` no valor recalcula o comprimento a cada tick (`'20% 70% live'`) para paths responsivos.
- Não anima `fill`. Em paths com vários `M`, prefira dividir em um path por segmento.

### MorphSVGPlugin

Transforma um `<path>` em outro animando o atributo `d`; adiciona pontos automaticamente quando as formas têm quantidades diferentes.

```js
gsap.registerPlugin(MorphSVGPlugin)
gsap.to('#diamante', { morphSVG: '#raio', duration: 1.2, ease: 'power2.inOut', yoyo: true, repeat: 1 })
gsap.to('#forma', { morphSVG: { shape: '#destino', type: 'rotational', origin: '50% 50%', map: 'size' } })
MorphSVGPlugin.convertToPath('circle, rect, polygon') // converte primitivas em path
```

- `shape`: path, seletor, dados crus (`"M490,280c..."`) ou primitiva (converte sozinho).
- Opções: `type: 'rotational' | 'linear'`, `origin`, `shapeIndex`, `map: 'size' | 'position' | 'complexity'`, `curveMode` (v3.14, suaviza torção), `smooth`.
- `MorphSVGPlugin.convertToPath()` transforma `circle/rect/ellipse/polygon/polyline/line` em path (o original some do DOM; guarde a referência).
- Para logos com contra-formas (furos), mantenha os subpaths na mesma ordem.

### MotionPathPlugin

Move qualquer objeto (DOM, SVG, Three.js) ao longo de um path SVG, array de pontos ou propriedades.

```js
gsap.registerPlugin(MotionPathPlugin)
gsap.to('.nave', {
  duration: 4, ease: 'none', repeat: -1,
  motionPath: { path: '#orbita', align: '#orbita', alignOrigin: [0.5, 0.5], autoRotate: true, start: 0, end: 1 },
})
// sem SVG: curva suave por coordenadas
gsap.to('.bola', { motionPath: { path: [{ x: 0, y: 0 }, { x: 200, y: -120 }, { x: 420, y: 0 }], curviness: 1.5 } })
```

- `autoRotate: true` (ou `'auto'`/número) gira o alvo na direção do path; `align: 'self'` move o path até o alvo.
- Utilitários: `MotionPathPlugin.convertToPath()`, `getRelativePosition()`, `getLength()`, `stringToRawPath()`, `rawPathToString()`, `convertCoordinates()`.
- Para órbitas circulares, um path SVG (`<ellipse>`) costuma ser mais previsível que seno/cosseno manual.

### MotionPathHelper (ferramenta de desenvolvimento)

Editor interativo do path no navegador: arraste âncoras, adicione/delete pontos (Alt+click adiciona, Alt+click na âncora alterna canto/suave, Delete remove) e clique em "COPY MOTION PATH".

```js
gsap.registerPlugin(MotionPathPlugin, MotionPathHelper)
const tween = gsap.to('.nave', { motionPath: { path: '#orbita', align: '#orbita', autoRotate: true }, duration: 4, repeat: -1 })
const helper = MotionPathHelper.create(tween) // ou MotionPathHelper.create('.nave')
helper.kill() // remove o editor do DOM
```

- **Não vai para produção**: use só em dev, dentro de `import.meta.env.DEV`.

---

## UI

### Flip

Anima a transição entre dois estados de layout (FLIP: First, Last, Invert, Play). Você tira uma "foto" do estado atual, muda o DOM/CSS como quiser e o Flip anima da posição antiga para a nova.

```js
gsap.registerPlugin(Flip)

const state = Flip.getState('.card')
container.classList.toggle('lista') // muda layout, classes, ordem...
Flip.from(state, { duration: 0.7, ease: 'power3.inOut', absolute: true, stagger: 0.04, nested: true })
```

- `Flip.getState(targets, { props: 'backgroundColor,color' })` captura posição/tamanho/rotação (e props extras se pedir).
- `Flip.from(state, vars)`: `absolute: true` evita pulos em grid/flex; `scale: true` anima por scale em vez de width/height; `fade: true` para elementos que entram/saem; `onEnter`/`onLeave` para `display:none`.
- `Flip.fit(alvo, destinoOuState, vars)` encaixa um elemento sobre outro; `Flip.batch('id')` agrupa flips independentes (React); `Flip.isFlipping()`; `Flip.killFlipsOf()`.
- Trocar um elemento por outro: dê o mesmo `data-flip-id` aos dois.
- Em React, chame `Flip.getState` antes do `setState` e `Flip.from` dentro de `useGSAP`/`useLayoutEffect` com o estado já aplicado.

### Draggable

Arrasta, gira e joga qualquer elemento com mouse/touch; integra com InertiaPlugin para momento.

```js
gsap.registerPlugin(Draggable, InertiaPlugin)
Draggable.create('.card', {
  type: 'x,y', bounds: '.stage', inertia: true, edgeResistance: 0.75,
  onDragStart() {}, onDragEnd() {},
})
```

- `type`: `'x,y'`, `'x'`, `'y'`, `'rotation'`, `'top,left'`.
- `bounds`: seletor, elemento, retângulo `{top,left,width,height}` ou `{minRotation,maxRotation}`.
- `inertia: true` (precisa do InertiaPlugin) para deslizar ao soltar; `inertia: { resistance: 2000 }` para ajustar.
- `lockAxis: true`, `trigger: '.handle'` (só uma alça arrasta), `dragClickables: true`, `minimumMovement: 3` (clique vs arrasto), `autoScroll: 1` (auto-scroll nas bordas), `cursor`, `activeCursor`.
- `Draggable.hitTest(alvo, mouseEventOuElemento, '20%')` detecta sobreposição; `Draggable.get(el)` pega a instância; `draggie.enable()/disable()/kill()`.
- Eventos: `onPress`, `onDragStart`, `onDrag`, `onDragEnd`, `onRelease`, `onClick`, `onLockAxis`.
- Cuidado com `touch-action` e com elementos clicáveis dentro (links/botões) — `dragClickables: true` resolve.

### InertiaPlugin

Continua o movimento com a velocidade atual e desacelera até parar, respeitando limites e ímãs.

```js
gsap.registerPlugin(InertiaPlugin)
gsap.to(obj, { inertia: { x: { velocity: 500, min: 0, max: 1024, end: [0, 200, 400] }, y: { velocity: -300 } } })
InertiaPlugin.track(el, 'x,y') // passa a medir a velocidade sozinho
gsap.to(el, { inertia: { x: 'auto', y: 'auto' } })
```

- `velocity` em unidades/segundo; `min`/`max` limitam o destino; `end` fixa valor, lista de ímãs ou função; `resistance` (padrão 100) e `duration` (mín/máx) opcionais.
- `InertiaPlugin.track(target, 'x,y,rotation')`, `getVelocity()`, `untrack()`.
- Com Draggable, normalmente nem é preciso chamar direto: `inertia: true`.

### Observer

Escuta wheel, touch, pointer e scroll de forma unificada e entrega direção, delta e velocidade. Perfeito para "scroll-like" em slides horizontais, menus e gestos.

```js
gsap.registerPlugin(Observer)
Observer.create({
  target: window, type: 'wheel,touch,pointer', wheelSpeed: -1, tolerance: 10, dragMinimum: 8,
  onUp: () => go(-1), onDown: () => go(1), onLeft: () => go(1), onRight: () => go(-1),
  onPress: () => {}, onDrag: (self) => {}, onRelease: () => {}, onStop: () => {},
})
```

- Callbacks: `onUp/Down/Left/Right`, `onDragStart/Drag/DragEnd`, `onPress/Release`, `onHover/HoverEnd`, `onToggleX/Y`, `onChangeX/Y/Change`, `onWheel`, `onStop`, `onLockAxis`.
- `lockAxis: true` trava no eixo dominante do arrasto; `ignore: '.area'` ignora elementos; `debounce: false` desliga o agrupamento por frame; `preventDefault` para bloquear o comportamento nativo.
- `Observer.getAll()`, `Observer.getById(id)`, `obs.kill()`.
- Use `type` só com os eventos que importam (`'wheel,touch'`).

---

## Outros

### Physics2DPlugin

Física simples para `x/y` (ou `left/top`): velocidade, ângulo, gravidade, aceleração e atrito. Não tem colisão.

```js
gsap.registerPlugin(Physics2DPlugin)
gsap.to('.particula', { duration: 2.2, physics2D: { velocity: 600, angle: -70, gravity: 900, friction: 0.04 } })
```

- Use para faíscas, confete e explosões de partículas; para colisão real use um motor de física (Matter.js, Rapier).
- Easing é ignorado nessas propriedades; tweens são reversíveis (`timeline.reverse()`).

### PhysicsPropsPlugin

Velocidade/aceleração/atrito em **qualquer** propriedade numérica, sem valor final definido.

```js
gsap.registerPlugin(PhysicsPropsPlugin)
gsap.to(obj, { duration: 1.5, physicsProps: { x: { velocity: 300, acceleration: -100, friction: 0.05 } } })
```

### GSDevTools (desenvolvimento)

Painel visual para navegar, raspar, isolar trechos e desacelerar animações. Aceita `animation` (tween/timeline/id) e atalhos de teclado (setas mudam a velocidade, `I`/`O` marcam in/out).

```js
gsap.registerPlugin(GSDevTools)
GSDevTools.create({ animation: master, minimal: false }) // só em dev
```

### EaselPlugin

Tween de filtros de cor em objetos EaselJS/CreateJS (`tint`, `brightness`, `exposure`, `saturation`, `hue`, `contrast`, `colorize`) e `frame` de MovieClip.

```js
gsap.registerPlugin(EaselPlugin)
gsap.to(bitmap, { duration: 1, easel: { brightness: 0.4, saturation: 1.6, tint: '#ff0000', tintAmount: 0.5 } })
```

### PixiPlugin

Anima objetos PixiJS sem decorar caminhos (`position.x`, `scale.y`, `rotation` em graus, filtros, cores CSS).

```js
gsap.registerPlugin(PixiPlugin)
PixiPlugin.registerPIXI(PIXI)
gsap.to(sprite, { duration: 1, pixi: { x: 200, rotation: 90, scale: 1.4, blur: 8, tint: '#ff3b2f', brightness: 0.7 } })
```

- Rotação em graus; sufixos `_cw`, `_ccw`, `_short` controlam o sentido; `colorMatrixFilter` para filtro custom.

### CSSRulePlugin (descontinuado)

Animava regras de CSS (útil para `::before`/`::after`). Foi **descontinuado** em favor de variáveis CSS.

```js
// em vez de CSSRulePlugin.getRule('.card:before')...
gsap.to('.card', { '--glow': 'rgba(255,59,47,0.8)', duration: 0.6 })
```

---

## Eases

- Embutidos: `none`, `power1`..`power4`, `sine`, `expo`, `circ`, `back`, `elastic`, `bounce`, `steps(n)`; variações `.in`, `.out`, `.inOut`. Padrão do GSAP: `power1.out`.
- **EasePack**: `rough`, `slow`, `expoScale` (precisa de `gsap.registerPlugin(EasePack)` ou importar `gsap/EasePack`).

```js
gsap.registerPlugin(CustomEase, CustomWiggle, CustomBounce, EasePack)

CustomEase.create('entrada', 'M0,0 C0.16,1 0.3,1 1,1')   // path SVG normalizado
CustomEase.create('snap', '0.2, 0.9, 0.3, 1')            // cubic-bezier
CustomWiggle.create('tremida', { wiggles: 6, type: 'easeOut' })
CustomBounce.create('quique', { strength: 0.7, squash: 2 })

gsap.to('.x', { x: 300, ease: 'entrada' })
gsap.to('.x', { rotation: 12, ease: 'tremida' })         // oscila em torno do destino
gsap.to('.bola', { y: 300, ease: 'quique' })             // quica no chão
gsap.to('.bola', { scaleX: 1.2, scaleY: 0.8, ease: 'quique-squash' }) // squash sincronizado
```

- Crie os eases uma vez (no boot) e reutilize pelo id; não use nome de ease padrão.
- `CustomEase.getSVGData('power2.out')` desenha a curva para visualização.

---

## React: `useGSAP`

Substitui `useEffect`/`useLayoutEffect` e limpa automaticamente animações, ScrollTriggers, Draggables e SplitText criados dentro dele (essencial no StrictMode, que roda efeitos duas vezes).

```jsx
import { useRef } from 'react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger)

export function Hero() {
  const root = useRef(null)
  useGSAP(() => {
    SplitText.create('.titulo', {
      type: 'lines', mask: 'lines', autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, { yPercent: 110, stagger: 0.08, duration: 1, ease: 'expo.out' }),
    })
    gsap.to('.selo', { scrollTrigger: { trigger: '.selo', start: 'top 80%' }, opacity: 1, y: 0 })
  }, { scope: root }) // tudo com seletor de texto fica restrito a root
  return <section ref={root}>...</section>
}
```

- `{ scope: root }` limita os seletores ao componente; `{ dependencies: [x] }` re-executa sem reverter; `{ revertOnUpdate: true }` reverte a cada mudança.
- Animações criadas em cliques/timeouts **não** entram no contexto automaticamente: use `const { contextSafe } = useGSAP(...)` e envolva o handler.
- Em Next.js (app router), o componente precisa de `'use client'`.

---

## Receitas para sites Awwwards

| Efeito | Combinação |
|---|---|
| Headline que sobe por máscara | `SplitText` (`mask: 'lines'`, `autoSplit`) + `gsap.from` com `yPercent` e `expo.out` |
| Seção "presa" com vídeo/3D | `ScrollTrigger` (`pin: true`, `scrub: 1`) + timeline própria |
| Scroll sedoso com parallax | `ScrollSmoother` (`smooth: 1.2`, `effects: true`) + `data-speed`/`data-lag` |
| Assinatura/linha desenhando | `DrawSVGPlugin` (`drawSVG: 0` → `'100%'`) |
| Logo que vira outro símbolo | `MorphSVGPlugin` + `CustomEase` |
| Objeto orbitando o hero | `MotionPathPlugin` (path SVG em elipse, `autoRotate`) ou Three.js |
| Menu que vira tela cheia | `Flip.getState` + `Flip.from({ absolute: true, nested: true })` |
| Galeria arrastável com inércia | `Draggable` (`inertia: true`, `bounds`) + `InertiaPlugin` |
| Slides que respondem a roda/swipe | `Observer` + `gsap.to` com `xPercent` |
| Contador/label "hacker" | `ScrambleTextPlugin` no hover/entrada |
| Card que expande em modal | `Flip` com `data-flip-id` + `fade: true` |
| Transição de página | `Flip` + `ScrollTrigger.refresh()` ao final |

### Performance e acessibilidade

- Anime `transform` e `opacity`; evite `top/left/width/height` em loops (use `x/y/scale`).
- `will-change` só enquanto anima; remova depois (`clearProps`).
- Respeite `prefers-reduced-motion` com `gsap.matchMedia()`: troque movimento por fade curto ou estado final.
- `autoAlpha` em vez de `opacity` quando o elemento precisa sair da árvore de foco.
- Em produção: registre só os plugins usados; deixe `markers`, `GSDevTools` e `MotionPathHelper` fora do bundle final.
- `ScrollTrigger.refresh()` após imagens/fontes/layout dinâmico; `invalidateOnRefresh: true` em tweens com valores calculados.
- Sempre limpe: `ctx.revert()`, `split.revert()`, `ScrollTrigger.kill()`, `Draggable.get(el)?.kill()`.

## Fontes

- Visão geral de plugins: https://gsap.com/docs/v3/Plugins/
- ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- ScrollSmoother: https://gsap.com/docs/v3/Plugins/ScrollSmoother/
- ScrollToPlugin: https://gsap.com/docs/v3/Plugins/ScrollToPlugin/
- SplitText: https://gsap.com/docs/v3/Plugins/SplitText/
- ScrambleTextPlugin: https://gsap.com/docs/v3/Plugins/ScrambleTextPlugin/
- TextPlugin: https://gsap.com/docs/v3/Plugins/TextPlugin/
- DrawSVGPlugin: https://gsap.com/docs/v3/Plugins/DrawSVGPlugin/
- MorphSVGPlugin: https://gsap.com/docs/v3/Plugins/MorphSVGPlugin/
- MotionPathPlugin: https://gsap.com/docs/v3/Plugins/MotionPathPlugin/
- MotionPathHelper: https://gsap.com/docs/v3/Plugins/MotionPathHelper/
- Flip: https://gsap.com/docs/v3/Plugins/Flip/
- Draggable: https://gsap.com/docs/v3/Plugins/Draggable/
- InertiaPlugin: https://gsap.com/docs/v3/Plugins/InertiaPlugin/
- Observer: https://gsap.com/docs/v3/Plugins/Observer/
- Physics2DPlugin: https://gsap.com/docs/v3/Plugins/Physics2DPlugin/
- PhysicsPropsPlugin: https://gsap.com/docs/v3/Plugins/PhysicsPropsPlugin/
- GSDevTools: https://gsap.com/docs/v3/Plugins/GSDevTools/
- EaselPlugin: https://gsap.com/docs/v3/Plugins/EaselPlugin/
- PixiPlugin: https://gsap.com/docs/v3/Plugins/PixiPlugin/
- CSSRulePlugin: https://gsap.com/docs/v3/Plugins/CSSRulePlugin/
- CustomEase: https://gsap.com/docs/v3/Eases/CustomEase/
- CustomWiggle: https://gsap.com/docs/v3/Eases/CustomWiggle/
- CustomBounce: https://gsap.com/docs/v3/Eases/CustomBounce/
- EasePack/Eases: https://gsap.com/docs/v3/Eases/
- React/useGSAP: https://gsap.com/resources/React
- Núcleo: https://gsap.com/docs/v3/GSAP/ (CSS, Attributes, Modifiers, Snap)
- Licença: https://gsap.com/standard-license
