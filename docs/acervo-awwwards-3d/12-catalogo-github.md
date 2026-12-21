# 12 — Catálogo GitHub: milhares de repositórios para estudar Awwwards 3D

> Acervo Awwwards 3D · `CRIADOR HEX E VETOR` · menocare-ui-kit

Esta é a porta de entrada do catálogo. A base completa foi coletada na **GitHub Search API** e está disponível em três formatos (Markdown por tema, CSV e JSONL), com scripts reprodutíveis.

---

## 1. Números da base

| Métrica | Valor |
|---|---:|
| Repositórios únicos | **20.873** |
| Estrelas somadas | **34.597.624** |
| Atualizados em 2026 | **9.206** |
| Linguagens distintas | **174** |
| Categorias temáticas | **11** |
| Arquivo bruto | `dados/repos-github.jsonl` (15.4 MB) |

**Como foi coletado** (`dados/coletar-github.py`): consultas à GitHub Search API — tópicos (`topic:threejs`, `topic:glsl`, `topic:gsap`, `topic:awwwards`, `topic:webgpu`, `topic:lenis`, `topic:simplex-noise`, `topic:gltf`, `topic:pixijs`…) e buscas textuais ("three.js shader tutorial", "gsap scrolltrigger", "awwwards clone"…), ordenadas por estrelas, até 200 resultados por consulta, com deduplicação incremental por `full_name` (forks ignorados). O plano tem 168 consultas; esta coleta executou 127 delas até o orçamento de 25 minutos (250 chamadas à API). O script é **retomável**: rode de novo e ele continua das consultas que faltaram, sem duplicar nada.

> Os números mudam a cada coleta (estrelas e repositórios novos). Rode `python dados/coletar-github.py` (precisa de `gh auth login`) e depois `python dados/gerar-catalogo.py` para atualizar tudo.

---

## 2. Comece por estes (curadoria com leitura recomendada)

| Repositório | ⭐ | Licença | Por que estudar |
|---|---:|---|---|
| [mrdoob/three.js](https://github.com/mrdoob/three.js) | 121.836 | MIT | Motor WebGL/WebGPU mais usado do mundo; exemplos oficiais de shader, GPGPU e post-processing. |
| [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) | 34.532 | MIT | Three.js declarativo em React; base do stack R3F + drei. |
| [pmndrs/drei](https://github.com/pmndrs/drei) | 10.303 | MIT | Helpers R3F: Environment, Float, View, ScrollControls, MeshTransmissionMaterial. |
| [pmndrs/postprocessing](https://github.com/pmndrs/postprocessing) | 3.121 | Zlib | Passe de efeitos (bloom, DOF, SMAA) para R3F com bom desempenho. |
| [greensock/GSAP](https://github.com/greensock/GSAP) | 32.636 | — | Timelines, ScrollTrigger, SplitText, Flip — o motor de motion do kit (3.15.1). |
| [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) | 17.925 | MIT | Scroll suave usado no lab VETOR°; importe como módulo ES (ver armadilha UMD + GSAP). |
| [barbajs/barba](https://github.com/barbajs/barba) | 13.023 | MIT | Transições de página em MPA com GSAP; alternativa ao View Transitions nativo. |
| [swup/swup](https://github.com/swup/swup) | 5.270 | MIT | Transições de página leves e progressivas. |
| [oframe/ogl](https://github.com/oframe/ogl) | 4.797 | — | WebGL minimalista (~30 kB) para fundos e shaders em tela cheia. |
| [ashima/webgl-noise](https://github.com/ashima/webgl-noise) | 3.025 | MIT | Ruído simplex/cellular em GLSL (MIT) — a base do `snoise` do lab; clone no kit. |
| [mrdoob/glsl-sandbox](https://github.com/mrdoob/glsl-sandbox) | 1.691 | MIT | Editor e galeria de fragment shaders; clone no kit. |
| [stackgl/shader-school](https://github.com/stackgl/shader-school) | 4.412 | NOASSERTION | Workshopper para aprender GLSL escrevendo shaders. |
| [vaneenige/phenomenon](https://github.com/vaneenige/phenomenon) | 1.847 | MIT | API WebGL de ~2 kB para efeitos leves; clone no kit. |
| [donmccurdy/glTF-Transform](https://github.com/donmccurdy/glTF-Transform) | 2.201 | MIT | CLI/API para otimizar GLB: Draco, Meshopt, KTX2, WebP. |
| [google/model-viewer](https://github.com/google/model-viewer) | 8.443 | Apache-2.0 | Visualizador glTF pronto (web component) com AR e acessibilidade. |
| [KhronosGroup/glTF-Sample-Assets](https://github.com/KhronosGroup/glTF-Sample-Assets) | 1.215 | — | Modelos oficiais para testar loaders e compressão. |
| [theatre-js/theatre](https://github.com/theatre-js/theatre) | 13.365 | Apache-2.0 | Editor de animação/keyframes para cenas Three.js. |
| [vasturiano/globe.gl](https://github.com/vasturiano/globe.gl) | 3.273 | MIT | Globo 3D interativo com Three.js; bom estudo de dados + WebGL. |
| [pixijs/pixijs](https://github.com/pixijs/pixijs) | 49.208 | MIT | Renderização 2D acelerada por GPU (filtros, sprites, jogos 2D). |
| [BabylonJS/Babylon.js](https://github.com/BabylonJS/Babylon.js) | 26.733 | Apache-2.0 | Engine 3D completa, forte em WebXR e jogos. |
| [playcanvas/engine](https://github.com/playcanvas/engine) | 17.547 | MIT | Engine 3D com editor colaborativo no navegador. |
| [locomotivemtl/locomotive-scroll](https://github.com/locomotivemtl/locomotive-scroll) | 8.913 | MIT | Alternativa de scroll suave com parallax por atributos. |
| [luruke/awesome-casestudy](https://github.com/luruke/awesome-casestudy) | 2.625 | — | Lista curada de case studies técnicos de WebGL e creative dev; clone no kit. |
| [terkelg/awesome-creative-coding](https://github.com/terkelg/awesome-creative-coding) | 15.755 | — | Lista de arte generativa, visualização e creative coding. |
| [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | 20.226 | MIT | Skills oficiais do GSAP para agentes de IA (MIT). |
| [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) | 5.468 | MIT | Skills de Three.js para agentes de IA (MIT). |

> Vários destes já estão clonados (sem `.git`) em [`biblioteca/referencias-webgl/`](../../biblioteca/referencias-webgl/README.md): `webgl-noise`, `glsl-sandbox`, `phenomenon`, `awesome-casestudy` e mais 6 snapshots de sites/projetos premiados.

---

## 3. Navegue por categoria

| # | Categoria | Repos | Estrelas | Lista |
|---:|---|---:|---:|---|
| 0 | Top 300 geral (relevância + estrelas) | 20.873 | 34.597.624 | [`catalogo-github/00-top-300-geral.md`](catalogo-github/00-top-300-geral.md) |
| 1 | Three.js, React Three Fiber e cenas 3D | 1.129 | 633.452 | [`catalogo-github/01-threejs-r3f.md`](catalogo-github/01-threejs-r3f.md) |
| 2 | Shaders, GLSL, WebGPU e TSL | 2.545 | 1.299.250 | [`catalogo-github/02-shaders-glsl-webgpu.md`](catalogo-github/02-shaders-glsl-webgpu.md) |
| 3 | GSAP, scroll, Lenis e motion | 2.500 | 3.002.771 | [`catalogo-github/03-gsap-scroll-motion.md`](catalogo-github/03-gsap-scroll-motion.md) |
| 4 | Awwwards, portfólios e landing pages premiadas | 780 | 470.877 | [`catalogo-github/04-awwwards-portfolios.md`](catalogo-github/04-awwwards-portfolios.md) |
| 5 | Partículas, procedural, natureza e física | 3.730 | 3.039.268 | [`catalogo-github/05-particulas-procedural-fisica.md`](catalogo-github/05-particulas-procedural-fisica.md) |
| 6 | glTF, modelos 3D, Blender e compressão | 757 | 455.390 | [`catalogo-github/06-gltf-modelos-blender.md`](catalogo-github/06-gltf-modelos-blender.md) |
| 7 | Tipografia, SVG, Lottie, Spline e som | 1.566 | 2.067.234 | [`catalogo-github/07-tipografia-svg-som.md`](catalogo-github/07-tipografia-svg-som.md) |
| 8 | Engines e bibliotecas gráficas (Pixi, Babylon, OGL, Three alternativas) | 1.508 | 1.781.471 | [`catalogo-github/08-engines-2d-3d.md`](catalogo-github/08-engines-2d-3d.md) |
| 9 | Performance, acessibilidade e qualidade | 1.051 | 4.620.935 | [`catalogo-github/09-performance-acessibilidade.md`](catalogo-github/09-performance-acessibilidade.md) |
| 10 | Design, UI, CSS e frontend | 3.251 | 9.623.153 | [`catalogo-github/10-design-ui-frontend.md`](catalogo-github/10-design-ui-frontend.md) |
| 11 | Outros (diversos) | 2.056 | 7.603.823 | [`catalogo-github/11-outros.md`](catalogo-github/11-outros.md) |
| — | Estatísticas completas (linguagens, tópicos, licenças, ativos em 2026) | — | — | [`catalogo-github/estatisticas.md`](catalogo-github/estatisticas.md) |

Cada lista temática mostra os **120 mais bem pontuados** (estrelas com leve impulso para repositórios atualizados em 2025+ e com licença declarada). A base completa — todos os milhares — está no CSV/JSONL.

---

## 4. Os 40 mais bem pontuados da base

| # | Repositório | ⭐ | Linguagem | Licença | Atualizado | Descrição |
|---:|---|---:|---|---|---|---|
| 1 | [public-apis/public-apis](https://github.com/public-apis/public-apis) `outros` | 505.684 | Python | MIT | 2026-12-20 | A collective list of free APIs |
| 2 | [donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer) `design-ui-frontend` | 380.903 | Python | NOASSERTION | 2026-09-15 | Learn how to design large-scale systems. Prep for the system design interview.  Includes Anki flashcards. |
| 3 | [awesome-selfhosted/awesome-selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted) `outros` | 348.228 | — | NOASSERTION | 2026-12-20 | A list of Free Software network services and web applications which can be hosted on your own servers |
| 4 | [affaan-m/ECC](https://github.com/affaan-m/ECC) `performance-acessibilidade` | 325.810 | JavaScript | MIT | 2026-12-20 | The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencod… |
| 5 | [react/react](https://github.com/react/react) `design-ui-frontend` | 251.533 | JavaScript | MIT | 2026-12-19 | The library for web and native user interfaces. |
| 6 | [vuejs/vue](https://github.com/vuejs/vue) `design-ui-frontend` | 210.604 | TypeScript | MIT | 2024-10-10 | This is the repo for Vue 2. For Vue 3, go to https://github.com/vuejs/core |
| 7 | [msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) `design-ui-frontend` | 177.086 | Shell | MIT | 2026-12-20 | A complete AI agency at your fingertips - From frontend wizards to Reddit community ninjas, from whimsy injectors to reality checkers. Each agent is a… |
| 8 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) `design-ui-frontend` | 166.097 | Python | MIT | 2026-12-20 | An AI skill that provides design intelligence for building professional UI/UX across multiple platforms. |
| 9 | [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) `outros` | 163.259 | Python | Apache-2.0 | 2026-12-20 | Turn any codebase, with its docs, SQL schemas, configs, and PDFs, into a queryable knowledge graph. A /graphify skill for Claude Code, Cursor, Codex, … |
| 10 | [x1xhlol/system-prompts-and-models-of-ai-tools](https://github.com/x1xhlol/system-prompts-and-models-of-ai-tools) `outros` | 145.247 | — | GPL-3.0 | 2026-10-12 | FULL Augment Code, Claude Code, Cluely, CodeBuddy, Comet, Cursor, Devin AI, Junie, Kiro, Leap.new, Lovable, Manus, NotionAI, Orchids.app, Perplexity, … |
| 11 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) `design-ui-frontend` | 143.366 | — | MIT | 2026-12-11 | A collection of DESIGN.md files analysis by popular brand design systems. Drop one into your project and let coding agents generate a matching UI. |
| 12 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) `design-ui-frontend` | 131.725 | JavaScript | MIT | 2026-12-21 | Agent skills that give coding agents taste: art direction, reference images and a browser check instead of generic AI pages |
| 13 | [shadcn-ui/ui](https://github.com/shadcn-ui/ui) `design-ui-frontend` | 131.140 | TypeScript | MIT | 2026-12-19 | Composable, accessible components with thoughtful defaults. Build your own component library with code you can customize, extend, and make your own. |
| 14 | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) `outros` | 125.946 | JavaScript | MIT | 2026-12-19 | Production-grade engineering skills for AI coding agents. |
| 15 | [microsoft/generative-ai-for-beginners](https://github.com/microsoft/generative-ai-for-beginners) `design-ui-frontend` | 125.727 | Jupyter Notebook | MIT | 2026-12-20 | 21 Lessons, Get Started Building with Generative AI |
| 16 | [immich-app/immich](https://github.com/immich-app/immich) `design-ui-frontend` | 123.046 | TypeScript | AGPL-3.0 | 2026-12-21 | High performance self-hosted photo and video management solution. |
| 17 | [godotengine/godot](https://github.com/godotengine/godot) `engines-2d-3d` | 122.568 | C++ | MIT | 2026-12-18 | Godot Engine – Multi-platform 2D and 3D game engine |
| 18 | [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) `outros` | 122.507 | Python | MIT | 2026-12-12 | Give your AI agent eyes to see the entire internet. Read & search Twitter, Reddit, YouTube, GitHub, Bilibili, XiaoHongShu — one CLI, zero API fees. |
| 19 | [mrdoob/three.js](https://github.com/mrdoob/three.js) `engines-2d-3d` | 121.836 | JavaScript | MIT | 2026-12-20 | JavaScript 3D Library. |
| 20 | [jaywcjlove/awesome-mac](https://github.com/jaywcjlove/awesome-mac) `outros` | 121.392 | Swift | CC0-1.0 | 2026-12-21 |  This project is dedicated to collecting high-quality macOS software and organizing them systematically by different categories for easy search and u… |
| 21 | [tauri-apps/tauri](https://github.com/tauri-apps/tauri) `design-ui-frontend` | 113.918 | Rust | Apache-2.0 | 2026-12-20 | Build smaller, faster, and more secure desktop and mobile applications with a web frontend. |
| 22 | [tt-a1i/archify](https://github.com/tt-a1i/archify) `outros` | 112.767 | JavaScript | Apache-2.0 | 2026-12-21 | Turn any idea, plan, or codebase into an interactive diagram or one-page answer: 10 diagram types, Architecture Diagnosis, Story video and PR walkthro… |
| 23 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) `gsap-scroll-motion` | 111.094 | TypeScript | Apache-2.0 | 2026-12-21 | Open-source AI video editor: edit your own footage, or create and remake any video with Claude Code, Codex or the free Studio app. Write HTML, render … |
| 24 | [fastapi/fastapi](https://github.com/fastapi/fastapi) `performance-acessibilidade` | 105.598 | Python | MIT | 2026-12-19 | FastAPI framework, high performance, easy to learn, fast to code, ready for production |
| 25 | [mui/material-ui](https://github.com/mui/material-ui) `design-ui-frontend` | 99.516 | JavaScript | MIT | 2026-12-21 | Material UI: Comprehensive React component library that implements Google's Material Design. Free forever. |
| 26 | [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) `outros` | 99.416 | — | MIT | 2026-12-16 | A collection of MCP servers. |
| 27 | [3b1b/manim](https://github.com/3b1b/manim) `gsap-scroll-motion` | 97.970 | Python | MIT | 2026-09-09 | Animation engine for explanatory math videos |
| 28 | [KnowifyLab/Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) `outros` | 97.195 | TypeScript | MIT | 2026-12-20 | Graphs that teach > graphs that impress. Turn any code into an interactive knowledge graph you can explore, search, and ask questions about. Works wit… |
| 29 | [cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute) `outros` | 95.296 | TypeScript | MIT | 2026-12-21 | ~11.8B free tokens a month. 540 providers, 78 with free access. 311 free models. One OpenAI-compatible endpoint. Smart routing, quota-aware fallback, … |
| 30 | [zed-industries/zed](https://github.com/zed-industries/zed) `performance-acessibilidade` | 97.324 | Rust | NOASSERTION | 2026-12-21 | Code at the speed of thought – Zed is a high-performance, multiplayer code editor from the creators of Atom and Tree-sitter. |
| 31 | [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage) `gsap-scroll-motion` | 90.044 | Python | AGPL-3.0 | 2026-12-18 | Create and edit videos with AI agents. OpenMontage is an open-source video production system that turns plain-language prompts into complete videos, f… |
| 32 | [gin-gonic/gin](https://github.com/gin-gonic/gin) `performance-acessibilidade` | 89.764 | Go | MIT | 2026-12-19 | Gin is a high-performance HTTP web framework written in Go. It provides a Martini-like API but with significantly better performance—up to 40 times fa… |
| 33 | [ByteByteGoHq/system-design-101](https://github.com/ByteByteGoHq/system-design-101) `design-ui-frontend` | 91.846 | — | NOASSERTION | 2025-04-04 | Explain complex systems using visuals and simple terms. Help you prepare for system design interviews. |
| 34 | [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) `outros` | 86.213 | Python | MIT | 2026-12-20 | The #1 agentic social search engine. AI agent skill that researches any topic across Reddit, X, YouTube, TikTok, HN, Polymarket & 15+ sources. |
| 35 | [hugohe3/ppt-master](https://github.com/hugohe3/ppt-master) `gsap-scroll-motion` | 85.854 | Python | MIT | 2026-12-20 | AI turns documents or topics into real, native PowerPoint decks—with native shapes, transitions and animations, data-backed charts and tables on deman… |
| 36 | [vitejs/vite](https://github.com/vitejs/vite) `design-ui-frontend` | 84.591 | TypeScript | MIT | 2026-12-21 | Next generation frontend tooling. It's fast! |
| 37 | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) `tipografia-svg-som` | 83.246 | HTML | MIT | 2026-12-19 | Editorial diagram design for Claude Code, Codex, GitHub Copilot, Cursor, Factory Droid, Qoder, and Pi. 54 diagram types. Self-contained HTML + SVG. No… |
| 38 | [blader/humanizer](https://github.com/blader/humanizer) `outros` | 82.929 | Python | MIT | 2026-12-19 | Agent skill that removes signs of AI-generated writing from text |
| 39 | [headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom) `outros` | 82.396 | Python | Apache-2.0 | 2026-12-20 | Compress tool outputs, logs, files, and RAG chunks before they reach the LLM. 20% fewer tokens for coding agents, 60-95% fewer tokens for JSON, same a… |
| 40 | [tonsky/FiraCode](https://github.com/tonsky/FiraCode) `tipografia-svg-som` | 82.248 | Clojure | OFL-1.1 | 2026-11-30 | Free monospaced font with programming ligatures |

---

## 5. Como consultar a base completa

### Arquivos

| Arquivo | Formato | Melhor para |
|---|---|---|
| [`dados/repos-github.csv`](dados/repos-github.csv) | CSV (UTF-8 com BOM, `;` dentro de `topics`) | Abrir no Excel/Google Sheets, filtrar por `categoria`, `language`, `license`, `stars` |
| [`dados/repos-github.jsonl`](dados/repos-github.jsonl) | 1 JSON por linha (bruto da coleta) | Processar com Python/jq/Node sem carregar tudo na memória |
| [`dados/repos-github.json`](dados/repos-github.json) | Array JSON com `categoria` | Carregar em apps, dashboards ou buscas |
| `dados/coletar-github.py` | Script Python (urllib + `gh auth token`) | Recoletar/expandir a base |
| `dados/gerar-catalogo.py` | Script Python | Reclassificar e regerar catálogo, CSV, JSON e estatísticas |

### Receitas rápidas

```python
# Top 20 repositórios de shaders atualizados em 2026 com licença MIT
import json
repos = json.load(open('dados/repos-github.json', encoding='utf-8'))
filtro = [r for r in repos if r['categoria'] == 'shaders-glsl-webgpu'
          and r['pushed_at'] >= '2026-01-01' and r.get('license') == 'MIT']
for r in sorted(filtro, key=lambda r: -r['stars'])[:20]:
    print(r['stars'], r['full_name'], '-', r['description'])
```

```bash
# Buscar por palavra-chave na base (precisa de jq)
jq -r 'select(.description != null and (.description | test("scroll"; "i"))) | "\(.stars)\t\(.full_name)\t\(.description)"' dados/repos-github.jsonl | sort -rn | head -30
```

### Pesquisa direta no GitHub (para ir além da base)

```text
topic:threejs stars:>500 pushed:>2025-01-01
"gsap" "scrolltrigger" language:JavaScript stars:>200
topic:glsl topic:webgl stars:>100
"awwwards" portfolio language:TypeScript
```

---

## 6. Como usar um repositório sem violar licença ou virar cópia

1. **Confira a licença** na coluna `license` (e no arquivo `LICENSE` do repo). Sem licença = sem permissão de reutilização; estude a ideia, não copie o código.
2. **Extraia o padrão, não o projeto**: qual problema o repo resolve? qual técnica? o que se aplica ao seu conceito?
3. **Recrie com código próprio** dentro do seu projeto (o acervo inteiro foi escrito assim).
4. **Dependência direta** só quando a licença permitir e fizer sentido (ex.: Three.js MIT, Lenis MIT, GSAP sob licença própria gratuita).
5. **Nunca** copie marca, texto, imagens ou layout de sites de referência.

### Distribuição por licença (top 10)

| Licença | Repos |
|---|---:|
| MIT | 8.494 |
| sem licença | 6.354 |
| NOASSERTION | 1.769 |
| Apache-2.0 | 1.619 |
| GPL-3.0 | 1.021 |
| AGPL-3.0 | 281 |
| BSD-3-Clause | 260 |
| CC0-1.0 | 184 |
| GPL-2.0 | 144 |
| OFL-1.1 | 137 |

### Linguagens (top 10)

| Linguagem | Repos |
|---|---:|
| JavaScript | 4.552 |
| TypeScript | 3.164 |
| Python | 2.466 |
| C++ | 1.500 |
| — | 1.342 |
| HTML | 1.266 |
| C# | 852 |
| Rust | 708 |
| C | 492 |
| CSS | 468 |

---

## 7. Outros catálogos do kit

- [`11-catalogo-links.md`](11-catalogo-links.md) — galerias, estúdios, documentação, ferramentas e assets (fora do GitHub).
- [`docs/REPOS-NECESSARIOS.md`](../REPOS-NECESSARIOS.md) — lista curta e opinativa de ferramentas do stack.
- [`biblioteca/referencias-webgl/`](../../biblioteca/referencias-webgl/README.md) — snapshots clonados para estudo.

---

*Assinatura / autoria: `CRIADOR HEX E VETOR`. Ao usar ou estender este catálogo, cite a autoria e respeite a licença de cada repositório.*
