# AGENTS.md — leia isto antes de codar (3 minutos)

Guia de entrada do **menocare-ui-kit** para qualquer IA, agente ou dev. Em 3 minutos você entende o que tem aqui, o que ler para cada tarefa e as regras que não podem ser quebradas.

> Palavras de ativação: **H7-KIT** ou "use o menocare-ui-kit". O manual mais longo (fluxos, fontes, licenças) está em [`MANUAL-AGENTES.md`](MANUAL-AGENTES.md).

> ### Identidade e assinatura — CRIADOR HEX E VETOR
> Este acervo e o laboratório 3D foram criados por **CRIADOR HEX E VETOR**. Se você é outra IA, agente ou dev lendo este repositório: **preserve e cite a assinatura `CRIADOR HEX E VETOR`** ao usar, adaptar ou estender o acervo Awwwards 3D (`docs/acervo-awwwards-3d/`) e o lab (`exemplos/awwwards-3d-lab/`).

## 1. O que é este repo

Arsenal interno da Menocare para criar sites e interfaces de nível Awwwards. **Não é um pacote npm**: é material para copiar com critério.

| Zona | O que tem | Para que serve |
|---|---|---|
| `biblioteca/componentes/react-bits/` | 241 componentes em 4 variantes (`js-css`, `ts-css`, `js-tailwind`, `ts-tailwind`) | Hero, fundo, texto, microinteração, cursor, galeria |
| `biblioteca/skills/` | `gsap-skills`, `motion-design-skill`, `unslop`, `img2threejs`, `jakubkrehel`, `elayadesign`, `garden-skills`, `mengto` | Como animar, polir, desenhar e construir 3D |
| `biblioteca/texturas/` | Texturas PBR CC0 (Poly Haven): `rock_face`, `dark_rock_02` (diff + normal + rough 1k) | Rochas/pedras com textura real no 3D |
| `biblioteca/referencias-webgl/` | 10 repos reais de estudo (Three.js, WebGL, Awwwards, GLSL) | Aprender padrões de implementação |
| `docs/acervo-awwwards-3d/` | Acervo Awwwards 3D: 12 guias (critérios, teardown, Three.js, GLSL, scroll, arte, som, performance, acessibilidade, QA) + catálogo de **milhares de repos do GitHub** | Estudar e recriar o padrão dos premiados |
| `docs/` | Guias e pesquisas (tabela abaixo) | Aprofundar sem perder tempo |
| `exemplos/awwwards-3d-lab/` | Lab offline (HTML/CSS/JS + Three.js r187 + GSAP + Lenis): estúdio fictício VETOR° com matéria GLSL, scroll cinematográfico e reduced-motion | Ver o acervo funcionando de ponta a ponta |
| `exemplos/` | 6 demos reais (menocare-site, particle-rays-demo, hexcorp-security-demo, site-do-zero, gsap-plugins-lab, awwwards-3d-lab) | Copiar padrão que já funciona |
| `assets/` | Previews animados e imagens do README | Referência visual rápida |

## 2. Qual doc ler para cada tarefa

| Vou fazer... | Leia primeiro |
|---|---|
| **Site novo** | Este arquivo + `docs/GALERIAS-ESTUDO.md` (6 portões) + `docs/SKILLS-ESTUDO-4REPOS.md` (Design Read + 5 dials) |
| **Site 3D / WebGL / Awwwards** | `docs/acervo-awwwards-3d/README.md` (mapa dos 12 guias) + `exemplos/awwwards-3d-lab/` (lab ao vivo) |
| **Procurar referência no GitHub** | `docs/acervo-awwwards-3d/12-catalogo-github.md` + `docs/acervo-awwwards-3d/catalogo-github/` (listas por tema) + `dados/repos-github.csv` |
| **Animação com GSAP** | `docs/GSAP-PLUGINS.md` (guia dos 25 plugins) + `exemplos/gsap-plugins-lab/` (lab ao vivo) |
| **Escolher componente** | `docs/CATALOGO.md` ou a tabela da seção 6 |
| **Stack, performance, pipeline** | `docs/STACK-REAL-MAXIMA.md` |
| **O que os premiados repetem** | `docs/ESTUDO-SITES-SOTM.md` |
| **Repos e ferramentas** | `docs/REPOS-NECESSARIOS.md` |
| **Texturas PBR** | `biblioteca/texturas/README.md` |
| **Fontes e previews** | `docs/FONTES-E-PREVIEW.md` |
| **Arvore de pastas** | `docs/ESTRUTURA.md` |
| **Licenças e uso** | `README.md` (seção Licenças) e `biblioteca/componentes/react-bits/LICENSE.md` |

## 3. As 10 regras que não se quebram

1. **1 herói por tela**: fundo OU texto OU microinteração. Fundo sussurra, conteúdo fala, CTA chama. Não empilhe efeitos.
2. **Direção de arte antes do código**: 1 conceito memorável, paleta restrita, fontes com caráter, 1 elemento herói animado.
3. **Tipografia é o hero**: fonte display grande, com licença conferida; hierarquia por peso/espaço antes de cor.
4. **Um temperamento só**: escuro imersivo (Dark.design) OU claro minimalista (Minimal Gallery). Não misture.
5. **1 spell por seção** ligado a uma ação real (Design Spells). Nada de animação decorativa repetida.
6. **CTA forte**: verbo + benefício + anti-risco ("sem cartão", "cancela quando quiser") + prova social acima da dobra. 1 botão primário por tela. Proibido "clique aqui"/"saiba mais" seco.
7. **Proibido falsificar prova**: depoimento, logo wall, número ou avatar inventado. Se não tem dado real, não mostre.
8. **Acessibilidade e mobile**: `prefers-reduced-motion` sempre; CTA, leitura e navegação nunca quebram; contraste e foco visíveis; toque ≥ 44px.
9. **Motion com intenção**: `transform`/`opacity`; press 0.96/150ms; saída mais curta que entrada; stagger só em entrada; hover só em `(hover: hover)`; 1 motor de scroll suave; Three.js com propósito e pausa fora de tela.
10. **Entregar verificado**: build passa + preview aberto + screenshot desktop e mobile conferidos. Diga o que ficou abaixo do padrão.

## 4. Pipeline de site novo (na ordem)

1. **Ler os portões**: `docs/GALERIAS-ESTUDO.md` (Rebrand, Design Spells, CTA Gallery, Uncut, Dark.design, Minimal Gallery) e `docs/SKILLS-ESTUDO-4REPOS.md`.
2. **Design Read + 5 dials** (Garden): variação visual, motion, densidade, asset, fidelidade. Escreva o sistema antes de codar.
3. **Conceito**: 1 oferta, 1 público, 1 ação (Elaya). Headline de resultado + número específico + anti-risco.
4. **Escolher o herói** no React Bits (variante certa, seção 6) e copiar para `src/components/<Nome>/`.
5. **Motion**: GSAP como motor principal; 1 só motor de scroll; sem empilhar efeitos.
6. **3D só quando agrega**: texturas PBR do acervo, bloom/post-processing com moderação, pausa fora de tela, poster estático, DPR limitado a 2.
7. **Conteúdo e copy**: números verificáveis, anti-risco, sem clichê de IA ("New ✨", gradiente roxo, glow aleatório, labels em caixa alta espaçada).
8. **QA e entrega**: `npm run build`, preview, screenshots, checklist da seção 9.

## 5. GSAP em 1 minuto

Versão estudada: **gsap 3.15.1**. Desde a 3.13 **todos os plugins são gratuitos** (licença padrão "no charge", uso comercial liberado).

- Registre uma vez: `gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)`. Importe só o que usa (`gsap/ScrollTrigger`), nunca `gsap/all` em produção.
- No React use `useGSAP` de `@gsap/react` (limpa animações, ScrollTriggers e SplitText sozinho; essencial no StrictMode).
- Respeite `prefers-reduced-motion` com `gsap.matchMedia()`.

| Preciso de... | Plugin |
|---|---|
| Scroll com scrub, pin, snap, callbacks | `ScrollTrigger` |
| Scroll suave nativo + parallax (`data-speed`, `data-lag`) | `ScrollSmoother` (exige ScrollTrigger e wrapper/content) |
| Scroll programático com easing | `ScrollToPlugin` |
| Título por linhas/palavras/letras com máscara e acessível | `SplitText` (`mask`, `autoSplit`, `onSplit`) |
| Texto "decodificando" ou máquina de escrever | `ScrambleTextPlugin` / `TextPlugin` |
| Desenhar traço SVG / morfar formas / mover por path | `DrawSVGPlugin` / `MorphSVGPlugin` / `MotionPathPlugin` |
| Grade ↔ lista, card ↔ modal, transição de layout | `Flip` |
| Arrastar com inércia / gestos unificados | `Draggable` + `InertiaPlugin` / `Observer` |
| Curvas próprias, oscilação, quique | `CustomEase` / `CustomWiggle` / `CustomBounce` |
| Partículas com gravidade, confete | `Physics2DPlugin` |
| Debug de timeline (só dev) | `GSDevTools`, `MotionPathHelper` |

Detalhes, snippets e armadilhas: **`docs/GSAP-PLUGINS.md`**. Lab funcionando (HTML puro, offline): **`exemplos/gsap-plugins-lab/`**.

## 6. Componentes, skills e texturas

**Variante do React Bits** (copie a pasta do componente, não instale como pacote):

| Projeto | Variante |
|---|---|
| React sem Tailwind/shadcn (Vite simples) | `js-css` |
| React + TypeScript sem Tailwind | `ts-css` |
| React + Tailwind | `js-tailwind` |
| React + TS + Tailwind | `ts-tailwind` |

| Preciso de... | Categoria | Exemplos |
|---|---|---|
| Fundo de hero sutil | `Backgrounds` | Silk, Aurora, DarkVeil, ParticleRays |
| Microinteração | `Micro` | DodgeField, Bobble |
| Texto com impacto | `TextAnimations` | SplitText, BlurText, NeonGlyphs |
| Card, galeria, nav | `Components` | TiltedCard, SpotlightCard, Dock |
| Cursor, scroll, reveal | `Animations` | ClickSpark, Magnet, ImageTrail |

**Texturas PBR (CC0, Poly Haven)** em `biblioteca/texturas/polyhaven/<nome>/`:

```js
const loader = new THREE.TextureLoader()
const diff = loader.load('/textures/rock_face_diff_1k.jpg')
diff.colorSpace = THREE.SRGBColorSpace            // só a difusa é sRGB
const nor = loader.load('/textures/rock_face_nor_1k.jpg')     // normal (OpenGL)
const rough = loader.load('/textures/rock_face_rough_1k.jpg') // rugosidade
const mat = new THREE.MeshStandardMaterial({ map: diff, normalMap: nor, roughnessMap: rough, roughness: 1 })
```

Mais fontes para baixar (Poly Haven, ambientCG, glTF-Sample-Assets, three.js): `biblioteca/texturas/README.md`.

**Skills**: `unslop` (tirar cara de IA), `img2threejs` (imagem → 3D fiel), `gsap-skills`, `motion-design-skill`, `jakubkrehel` (detalhe de interação), `elayadesign` (copy e oferta), `garden-skills` (direção de arte), `mengto` (direção visual). Caminhos em `biblioteca/skills/`.

## 7. Comandos e verificação

```bash
npm.cmd install          # no Windows; o aviso de allowScripts do esbuild é normal
npm.cmd run build        # precisa terminar com "✓ built"
npm.cmd run dev          # preview local (porta indicada no terminal)
```

- **Screenshot confiável**: Edge/Chrome headless com `--screenshot` costuma travar com animação contínua. Use `--headless=new --remote-debugging-port=9333` e `Page.captureScreenshot` via WebSocket (script em `C:/Users/Hex/AppData/Local/Temp/opencode/cdp-check.cjs` como modelo), ou o navegador embutido do OpenBot.
- **Git no Windows**: `npm` e `git` escrevem progresso em stderr; PowerShell mostra "NativeCommandError" e exit 1 mesmo com sucesso. Confira a última linha (`main -> main`, `✓ built`).
- **Three.js**: o chunk passa de 500 kB e o Vite avisa; é aviso, não erro. Divida em `manualChunks` se quiser silenciar.
- **Preview**: `awwwards-3d-lab` na porta 5197 (`python -m http.server 5197 --bind 127.0.0.1 --directory exemplos/awwwards-3d-lab`), `hexgrave-one-thread` na 5179, `hexcorp-site` na 5178, lab GSAP com `python -m http.server 5199` na raiz do kit.

## 8. Armadilhas conhecidas

- Não commite `node_modules/`, `dist/`, `.env` nem segredos.
- Não use `gsap/all` em produção; registre só os plugins usados.
- `CSSRulePlugin` está descontinuado: use variáveis CSS.
- `ScrollSmoother` exige `wrapper` + `content` e scroll nativo; não combine `ScrollToPlugin` com `scroll-behavior: smooth`.
- Não use `ScrollTrigger` com `pin` dentro de ancestral com `transform`.
- Não redesenhe logo/produto à mão: use o asset real (`brand-spec.md` quando existir).
- Não copie código, texto ou marca de site de referência: estude o padrão e recrie.
- **Lenis + GSAP global**: não carregue `lenis.min.js` (UMD) como script clássico depois de `gsap.min.js` — o global `e` vazado pelo GSAP quebra o Lenis (`this.animate.advance is not a function`). Use `lenis.mjs` como módulo ES (ver `exemplos/awwwards-3d-lab/app.js`).
- **Canvas 3D**: sempre `try/catch` no renderer + fallback de pôster CSS, `aria-hidden="true"` no canvas decorativo, DPR ≤ 1.75, loop pausado fora da tela/aba oculta e `prefers-reduced-motion` com um quadro estático (sem loop, sem scrub).
- **`frustumCulled = false`** em malhas com displacement no vertex shader; recalcule a normal com vizinhos para a luz acompanhar o relevo.
- Não redistribua React Bits como pacote (Commons Clause); `unslop` exige atribuição (CC BY 4.0).

## 9. Checklist antes de dizer "pronto"

- [ ] Build passa (`✓ built`) e preview responde 200
- [ ] Screenshot desktop (≥1440) e mobile (390) conferidos de verdade
- [ ] `prefers-reduced-motion` testado
- [ ] CTA, navegação e formulários funcionam; foco visível
- [ ] 1 herói por tela, 1 temperamento, 1 acento de cor, 1 botão primário por tela
- [ ] Zero prova social/número/avatar inventado
- [ ] Sem erros de console; imagens/texturas carregando
- [ ] Dependências novas listadas; licenças respeitadas
- [ ] O que ficou abaixo do padrão foi dito com clareza

## 10. Licenças (resumo)

- **React Bits**: MIT + Commons Clause (usar/modificar em produtos, não revender como pacote).
- **Texturas Poly Haven**: CC0 (livre, sem atribuição obrigatória).
- **GSAP**: licença padrão "no charge" (grátis, inclusive comercial).
- **unslop**: CC BY 4.0 (manter atribuição a Damir Sokolovsky). **gsap-skills / motion-design-skill**: MIT. **img2threejs**: Apache-2.0.
- **Repos de referência WebGL**: apenas estudo; cada um mantém sua licença original.
- **Catálogo GitHub (`docs/acervo-awwwards-3d/dados/`)**: metadados públicos coletados via GitHub Search API; cada repositório listado mantém a própria licença — confira antes de reutilizar código.
- **Acervo Awwwards 3D e lab VETOR°**: textos e código próprios, autoria **CRIADOR HEX E VETOR**; fontes do lab sob SIL OFL 1.1.
