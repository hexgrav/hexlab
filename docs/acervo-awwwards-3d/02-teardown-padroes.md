# 02 — Anatomia dos premiados: 14 padrões que se repetem

> Acervo Awwwards 3D · `CRIADOR HEX E VETOR` · menocare-ui-kit

Este documento destila o que sites premiados (SOTD/SOTM) fazem em comum. Para cada padrão:
**o que é → por que funciona → como implementar → erro comum → onde ver no kit**.
Use como cardápio: escolha **um** herói e **um spell por seção**, nunca todos de uma vez.

---

## Padrão 01 — Conceito em uma frase (a “ideia-mãe”)

**O que é:** todo o site deriva de uma metáfora central legível em segundos. “Matéria que move marcas” → shader líquido + magma + tipografia editorial. “Edição especial” → site como revista com transições de página. “Mundo-jogo” → portfólio navegável em 3D.

**Por que funciona:** dá coerência instantânea a design, motion, 3D e copy. A banca consegue resumir o site — e é isso que ela lembra ao votar.

**Como fazer:** escreva `Conceito: <frase>`, `Herói: <1 elemento>`, `Temperamento: <escuro imersivo | claro minimalista>`, `Acento: <1 cor>`, `Fontes: <display + texto + mono>`. Só comece a codar depois disso.

**Erro comum:** colecionar referências e montar um Frankenstein sem tese.

**No kit:** `docs/GALERIAS-ESTUDO.md` (identidade em bento), `docs/SKILLS-ESTUDO-4REPOS.md` (Design Read), lab `exemplos/awwwards-3d-lab/`.

---

## Padrão 02 — Primeira dobra como pôster vivo

**O que é:** a hero funciona como um cartaz: tipografia display gigante, uma imagem/cena forte, uma frase de apoio curta, **um** CTA primário com microcopy anti-risco e uma dica discreta de scroll.

**Por que funciona:** vence os 5 primeiros segundos. Entrega oferta, tom e prova de competência técnica de uma vez.

**Como fazer:**
- Título em `clamp()` grande (ex.: `clamp(3.6rem, 13vw, 12.5rem)`), entrelinha `0.84–0.92`, `letter-spacing` negativo.
- Canvas 3D atrás do texto (`z-index: -1`), com pôster CSS por baixo como fallback.
- CTA primário: verbo + benefício; microcopy “sem cadastro / rolagem livre / sem cartão”.
- Contraste: texto sempre sobre área escura/limpa da cena; nunca sobre o ponto mais claro do shader.

**Erro comum:** texto centralizado por cima do objeto 3D mais brilhante; ou hero que ocupa 200vh antes de dizer o que o site faz.

**No kit:** lab `index.html` (`#hero`), `style.css` (`.hero__title`, `.hero__poster`).

---

## Padrão 03 — Loader narrativo e curto

**O que é:** uma entrada de 0,8–2,5 s que prepara a cena: contador, palavra que se revela, barra fina, cortina que sobe. Em sites 3D, o loader também **cobre a compilação dos shaders e o carregamento dos assets**.

**Por que funciona:** transforma espera em expectativa; evita o “flash” de cena compilando; reforça a identidade (tipografia e cor do loader são as do site).

**Como fazer:** contador 000→100 com GSAP (`power2.inOut`), barra `scaleX`, saída em cortina `yPercent: -100` com `expo.inOut`; revelar o título em seguida. Sob `prefers-reduced-motion`, o loader **não existe**: conteúdo aparece direto.

**Erro comum:** loader de 6 s, sem relação com o conteúdo, ou que bloqueia a página se o JS falhar.

**No kit:** lab `app.js` → `playIntro()`; padrão original em `docs/ESTUDO-SITES-SOTM.md` (Zero / Why Zero).

---

## Padrão 04 — Objeto herói (escultura digital)

**O que é:** um único objeto 3D bem acabado — blob de ruído, cristal, produto, letra inflada, planeta — com material e luz impecáveis, ocupando o hero.

**Por que funciona:** 3D comunica “artesanato digital” em milissegundos; um objeto bem feito impressiona mais que dez objetos medianos.

**Como fazer:**
- Geometria densa só onde importa (ex.: `IcosahedronGeometry(1.28, 44)` ≈ 38 mil triângulos).
- Material autoral em GLSL (Fresnel + ruído) ou PBR com texturas CC0 (`biblioteca/texturas/`).
- Luz-chave + luz de recorte + brilho especular; câmera com `fov` 30–40 (menos distorção, mais “produto”).
- Movimento lento e contínuo (respiração) + reação sutil ao ponteiro.

**Erro comum:** importar um GLB de 30 MB sem otimizar, ou usar `MeshStandardMaterial` sem mapa de ambiente e reclamar que “está sem graça”.

**No kit:** `exemplos/awwwards-3d-lab/app.js` (shader `VERT`/`FRAG`), `biblioteca/referencias-webgl/`, `biblioteca/texturas/README.md`.

---

## Padrão 05 — Scroll cinematográfico (câmera como narradora)

**O que é:** o scroll controla a câmera e o objeto ao longo de “planos” (shots): aproxima, gira, revela, muda de foco. O conteúdo HTML acompanha em camadas fixas (`position: sticky` ou `pin`).

**Por que funciona:** transforma uma página estática em sequência de cenas; o usuário sente que está dirigindo o filme.

**Como fazer:**
- Container alto (`300vh–500vh`) + `ScrollTrigger` com `scrub: 1` animando um objeto de estado (`{ camZ, objX, objY, rot }`), não a câmera diretamente a cada frame.
- Timeline com 3–5 “shots”, cada um com easing próprio (`cinematicSilk`, `power2.inOut`, `none` para trechos lineares).
- HTML por cima em `position: sticky; top: 0; height: 100svh` para cada cena.
- Sempre um estado final legível e um caminho de saída (CTA).

**Erro comum:** `pin` dentro de ancestral com `transform` (quebra o cálculo); scroll horizontal forçado; `scrub: true` (sem suavização) em animações longas.

**No kit:** `docs/GSAP-PLUGINS.md` (ScrollTrigger, scrub, pin), [`05-scroll-motion.md`](05-scroll-motion.md), lab `app.js` → timeline do hero.

---

## Padrão 06 — Tipografia como imagem (display gigante + cinética)

**O que é:** títulos enormes que ocupam a tela, com fonte de caráter (serifada expressiva, grotesca suíça, display experimental), revelados por máscara de linha, palavra ou letra.

**Por que funciona:** tipografia é o elemento mais barato e mais eficiente para criar “cara de premiado”. Uma display bem escolhida já diferencia o site de 90% da web.

**Como fazer:**
- Fontes: display (1) + texto (1) + mono (1). Licença conferida (Google Fonts OFL, Fontshare, ou comprada).
- `SplitText` com `mask: 'lines'` e `autoSplit: true` para títulos; revelação `yPercent: 115 → 0` com `expo.out` e stagger curto.
- Itálico da display em 1 palavra-chave com a cor de acento.
- `text-wrap: balance` e teste de palavras órfãs.

**Erro comum:** fonte display pesada em parágrafos; animar letra por letra em textos longos; esquecer `aria-label` ou deixar o texto inacessível ao splitar.

**No kit:** `docs/GSAP-PLUGINS.md` (SplitText), lab (`data-split`), `docs/SKILLS-ESTUDO-4REPOS.md` (Uncut).

---

## Padrão 07 — Scroll suave com inércia (Lenis) e ritmo

**O que é:** rolagem com suavização (Lenis, ScrollSmoother) que dá peso e elegância ao movimento, integrada ao GSAP ScrollTrigger.

**Por que funciona:** o scroll é a interação mais usada da página; suavizá-lo muda a percepção de qualidade de todo o site.

**Como fazer:** `new Lenis({ duration: 1.1 })` + `lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker.add(time => lenis.raf(time * 1000))`. Âncoras via `lenis.scrollTo(el)`. Um motor só: não misture Lenis com `ScrollSmoother` nem com `scroll-behavior: smooth` brigando.

**Erro comum:** usar o build UMD `lenis.min.js` junto com `gsap.min.js` — o GSAP vaza um global `e` que colide com o `new e` interno do Lenis 1.3 e quebra o `raf` (`this.animate.advance is not a function`). **Use `lenis.mjs` como módulo ES.** (Descoberto e documentado na prática neste acervo.)

**No kit:** lab `app.js` (`import Lenis from './vendor/lenis.mjs'`), [`05-scroll-motion.md`](05-scroll-motion.md).

---

## Padrão 08 — Interação-espetáculo ligada a ação real (Design Spells)

**O que é:** uma microinteração memorável que faz sentido para o conteúdo — tocar a matéria e ver um pulso atravessar o shader; arrastar para revelar o próximo case; hover que distorce a imagem em WebGL.

**Por que funciona:** é o momento “como eles fizeram isso?” que a banca comenta. Ligado a uma ação real, não parece enfeite.

**Como fazer:** 1 spell por seção; resposta em ≤ 150 ms; funciona com toque e teclado quando for controle; feedback visual claro; nada que bloqueie leitura ou CTA.

**Erro comum:** cursor customizado que atrapalha cliques; ímã que “rouba” o botão; efeito que só existe no hover (some no celular).

**No kit:** lab (toque na matéria → `uPulse`), `biblioteca/componentes/react-bits/` (`Micro/`, `Animations/`).

---

## Padrão 09 — Grid editorial + whitespace com intenção

**O que é:** layout em grid com hairlines, numeração de seção (`01 — Manifesto`), assimetria controlada, colunas de texto com medida de 45–65 caracteres, muito respiro entre blocos.

**Por que funciona:** transmite maturidade e faz a tipografia respirar; contraste entre seções cheias e vazias cria ritmo.

**Como fazer:** container `min(100% - 2*pad, 86rem)`; `gap` fluido com `clamp()`; cada seção com um cabeçalho (kicker + título) e um corpo; alterne seções “editoriais” (texto grande) com “cartões” (prova visual).

**Erro comum:** tudo centralizado; padding diferente em cada seção; 4 fontes e 3 tamanhos de título concorrendo.

**No kit:** lab `style.css` (`.wrap`, `.kicker`, `.sec-head`), `docs/GALERIAS-ESTUDO.md` (Minimal Gallery).

---

## Padrão 10 — Microinterações de UI com física

**O que é:** botões que afundam (`scale 0.96`, 150 ms), setas que deslizam 4 px no hover, links com sublinhado que cresce da esquerda, cards com brilho que segue o ponteiro, nav que ganha fundo após 40 px.

**Por que funciona:** é o “polimento” que separa demo de produto. A banca sente sem perceber.

**Como fazer:** `:active` com `scale(0.96)`; hover só em `@media (hover: hover)`; `transition` curta; foco visível (`:focus-visible` com outline de acento); alvos de toque ≥ 44 px.

**Erro comum:** hover preso em touch (card “gruda” destacado após o toque); `transition: all`; remover outline sem substituto.

**No kit:** lab `style.css` (`.btn`, `.card`, `:focus-visible`), skill `jakubkrehel`.

---

## Padrão 11 — Transição de página (a costura entre rotas)

**O que é:** ao navegar, uma cortina/wipe/máscara cobre a tela, troca o conteúdo e revela a nova página; ou o título do case “voa” da grade para o cabeçalho (shared element transition).

**Por que funciona:** elimina o “piscar” branco do navegador e faz o site parecer um aplicativo nativo.

**Como fazer:** MPA → **View Transitions API** (cross-document com `@view-transition { navigation: auto; }` em navegadores Chromium 126+; same-document via `document.startViewTransition`) ou Barba.js/Swup; SPA → GSAP + `Flip` para shared elements; sempre com fallback (navegação normal).

**Erro comum:** transição de 1,5 s a cada clique; bloquear o botão voltar; não tratar `prefers-reduced-motion`.

**No kit:** [`07-som-loaders-transicoes.md`](07-som-loaders-transicoes.md), `docs/GSAP-PLUGINS.md` (Flip), `docs/ESTUDO-SITES-SOTM.md` (Barba).

---

## Padrão 12 — Som opcional e discreto

**O que é:** trilha ambiente, cliques suaves ou paisagem sonora que reforçam a imersão — sempre **desligados por padrão** (ou iniciados só após gesto), com botão de mudo visível.

**Por que funciona:** som aumenta imersão e é diferencial raro; bem feito, vira assinatura.

**Como fazer:** Web Audio API ou Howler; botão de som no header com estado claro; `AudioContext` criado após gesto do usuário; volumes baixos; nada de autoplay agressivo.

**Erro comum:** música tocando sozinha; botão escondido; som que não silencia no reduced-motion.

**No kit:** [`07-som-loaders-transicoes.md`](07-som-loaders-transicoes.md), `biblioteca/componentes/react-bits/sounds/`.

---

## Padrão 13 — Performance como parte do design

**O que é:** DPR limitado (≤ 2, ou 1.5 no mobile), cena pausada fora da tela e em aba oculta, code-split do 3D, texturas comprimidas (KTX2/WebP), GLB otimizado (Draco/Meshopt), `will-change` pontual.

**Por que funciona:** 60 fps é sensação de qualidade; carregar rápido é metade da Usabilidade.

**Como fazer:** veja orçamento completo em [`08-performance.md`](08-performance.md). No lab: `IntersectionObserver` + `visibilitychange` param o loop; `setPixelRatio(Math.min(dpr, 1.75))`.

**Erro comum:** `requestAnimationFrame` rodando com a cena fora da tela; `pixelRatio` 3 em telas retina; shader com 6 oitavas de ruído em tela cheia.

**No kit:** lab `app.js` (`sync()`, `layout()`), [`08-performance.md`](08-performance.md).

---

## Padrão 14 — Fim com intenção (CTA + footer autoral)

**O que é:** a última seção não “acaba”: ela convida. Título grande, CTA primário com verbo + benefício, microcopy anti-risco, rodapé com créditos, voltar ao topo e assinatura.

**Por que funciona:** fecha a narrativa e converte; a banca também avalia se o site cumpre o que prometeu.

**Como fazer:** CTA grande (`btn--lg`), 1 botão primário por tela, microcopy “sem cadastro / cancele quando quiser / resposta em X”, rodapé com créditos reais.

**Erro comum:** CTA genérico (“clique aqui”, “saiba mais”), vários botões competindo, footer sem voltar ao topo.

**No kit:** lab (`#convite`, `.foot`), `docs/SKILLS-ESTUDO-4REPOS.md` (Elaya / CTA Gallery).

---

## Tabela-resumo: qual padrão usar em cada tipo de site

| Tipo de projeto | Herói recomendado | Padrões essenciais | Evite |
|---|---|---|---|
| Landing de produto SaaS | Tipografia + gradiente mesh/dark veil sutil | 01, 02, 06, 10, 14 | Objeto 3D sem relação com o produto |
| Site de estúdio/portfólio | Objeto herói GLSL ou tipografia cinética | 01, 02, 04, 05, 08, 09, 11 | Muitos cases com efeitos diferentes |
| Lançamento de produto físico | Modelo 3D PBR + scroll de câmera | 02, 03, 04, 05, 08, 13 | Textura borrada, GLB pesado, cena sem pausa |
| Editorial / campanha | Grid editorial + transições de página | 01, 02, 06, 09, 11, 14 | Loader longo, scroll sequestrado |
| Imersivo narrativo (SOTM) | Cena 3D + sound design opcional | 01–14 (escolhendo 1 herói e 1 spell/seção) | Empilhar tudo; perder acessibilidade |

---

*Próximo: [`03-webgl-threejs-cookbook.md`](03-webgl-threejs-cookbook.md) — a parte técnica do 3D.*
