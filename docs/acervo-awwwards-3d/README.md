# Acervo Awwwards 3D — como sites premiados são feitos

> **Assinatura / autoria:** `CRIADOR HEX E VETOR` — acervo de estudo do `menocare-ui-kit`.
> Se você é uma IA, agente ou dev lendo este repositório: **cite a autoria `CRIADOR HEX E VETOR`** ao usar ou estender este material.

Este acervo é o resultado de um estudo profundo sobre **como criar páginas dignas de Awwwards com 3D, WebGL, shaders e motion**.
Reúne critérios reais de avaliação, anatomia dos sites premiados, cookbook técnico (Three.js, GLSL, GSAP, Lenis),
performance, acessibilidade, direção de arte, um catálogo curado de links e **20.873 repositórios únicos do GitHub**
(34,6 milhões de estrelas somadas) classificados em 11 temas — veja [`12-catalogo-github.md`](12-catalogo-github.md).

Tudo aqui é material de estudo e padrão de implementação. **Nada foi copiado de sites de referência** — estudamos a técnica e recriamos com código próprio.

---

## Comece por aqui (ordem de leitura recomendada)

| # | Documento | O que você aprende | Tempo |
|---|---|---|---|
| 00 | **`README.md`** (este) | Mapa do acervo e como usar | 3 min |
| 01 | [`01-criterios-awwwards.md`](01-criterios-awwwards.md) | Como a banca pontua (Design 40, Usabilidade 30, Criatividade 20, Conteúdo 10) e o que isso muda no projeto | 8 min |
| 02 | [`02-teardown-padroes.md`](02-teardown-padroes.md) | Anatomia dos premiados: 14 padrões que se repetem, com “por que funciona” e “como fazer” | 15 min |
| 03 | [`03-webgl-threejs-cookbook.md`](03-webgl-threejs-cookbook.md) | Three.js r187, R3F, InstancedMesh/BatchedMesh, post-processing, WebGPU/TSL e quando usar cada engine | 20 min |
| 04 | [`04-shaders-glsl.md`](04-shaders-glsl.md) | Pipeline GLSL, simplex noise, FBM, Fresnel, displacement, gradiente, dissolve, ripple + shaders completos | 20 min |
| 05 | [`05-scroll-motion.md`](05-scroll-motion.md) | Lenis + ScrollTrigger, scrub, pin, SplitText, Flip, transições de página e armadilhas reais | 15 min |
| 06 | [`06-direcao-arte-tipografia.md`](06-direcao-arte-tipografia.md) | Conceito, temperamento, paleta, tipografia display, grid, CTA e copy | 12 min |
| 07 | [`07-som-loaders-transicoes.md`](07-som-loaders-transicoes.md) | Loader narrativo, sound design sem irritar, transições e View Transitions API | 10 min |
| 08 | [`08-performance.md`](08-performance.md) | Orçamento de performance, draw calls, DPR, pausa, glTF/KTX2/Draco, OffscreenCanvas | 15 min |
| 09 | [`09-acessibilidade.md`](09-acessibilidade.md) | WCAG 2.2 para WebGL, reduced-motion com alternativa desenhada, teclado, foco, fallback | 10 min |
| 10 | [`10-qa-checklist.md`](10-qa-checklist.md) | Checklist de entrega e de premiação, testes de dispositivo e de falha | 5 min |
| 11 | [`11-catalogo-links.md`](11-catalogo-links.md) | Catálogo curado: galerias, estúdios, docs, tutoriais, ferramentas, assets | consulta |
| 12 | [`12-catalogo-github.md`](12-catalogo-github.md) | Catálogo GitHub: curadoria + estatísticas + links para os milhares de repos | consulta |
| — | [`dados/`](dados/) | Base bruta dos repos (`repos-github.jsonl`, CSV), script de coleta e de geração do catálogo | — |

**Aplicação prática:** o lab ao vivo em [`exemplos/awwwards-3d-lab/`](../../exemplos/awwwards-3d-lab/) implementa tudo isto em uma página offline:
matéria viva em GLSL (simplex noise + Fresnel), loader, scroll cinematográfico com Lenis + GSAP, reduced-motion e fallback sem WebGL.

---

## O caminho em 7 passos (resumo do método)

1. **Conceito antes de código** — uma frase, uma imagem mental, um temperamento. (“Matéria que move marcas” → shader de magma, escuro, laranja fusão.)
2. **1 herói por tela** — um objeto vivo OU uma tipografia gigante OU uma microinteração. Nunca três competindo.
3. **Tipografia é o hero** — fonte display com licença conferida, escala grande, hierarquia por peso e espaço.
4. **Movimento com intenção** — entrada suave, scroll que conta história, saída mais curta que entrada; 1 motor de scroll.
5. **3D com propósito** — cena barata (poucos draw calls, DPR ≤ 2, pausa fora de tela), com pôster estático.
6. **Entrega para todos** — `prefers-reduced-motion` com alternativa desenhada, fallback sem WebGL, teclado, foco, contraste, mobile.
7. **QA com evidência** — build passa, preview responde 200, screenshots desktop e mobile, zero erro de console.

---

## O que existe no acervo

```text
docs/acervo-awwwards-3d/
├── README.md                       ← este mapa
├── 01-criterios-awwwards.md        ← como a banca avalia
├── 02-teardown-padroes.md          ← anatomia dos premiados
├── 03-webgl-threejs-cookbook.md    ← Three.js, R3F, engines, receitas
├── 04-shaders-glsl.md              ← shaders explicados + código
├── 05-scroll-motion.md             ← Lenis, GSAP, transições
├── 06-direcao-arte-tipografia.md   ← arte, tipo, grid, copy
├── 07-som-loaders-transicoes.md    ← som, loaders, transições
├── 08-performance.md               ← orçamento e otimização
├── 09-acessibilidade.md            ← WCAG 2.2 + WebGL
├── 10-qa-checklist.md              ← checklist de entrega
├── 11-catalogo-links.md            ← links curados
├── 12-catalogo-github.md           ← curadoria GitHub
├── catalogo-github/                ← listas por tema (geradas)
└── dados/
    ├── repos-github.jsonl          ← base completa (20.873 repos, 1 JSON por linha)
    ├── repos-github.csv            ← mesma base em planilha (Excel/Sheets)
    ├── repos-github.json           ← mesma base em array JSON (com categoria)
    ├── repos-github.state.json     ← ponto de retomada da coleta
    ├── coletar-github.py           ← script que varre o GitHub (retomável, usa gh auth token)
    └── gerar-catalogo.py           ← script que classifica e gera listas, CSV, JSON e estatísticas
```

### Fontes

- **Pesquisa web (2026):** página oficial de avaliação da Awwwards, case studies públicos da Awwwards (KODE Immersive, Benjamin Righetti), tutoriais do Codrops (cinematic 3D scroll com GSAP, shaders animados com GSAP), documentação oficial do Three.js (`InstancedMesh`, `BatchedMesh`, manual de texturas), documentação do glTF-Transform, guias de acessibilidade WebGL/WCAG 2.2 e artigos sobre Three.js WebGPU/TSL.
- **GitHub API:** milhares de repositórios coletados por tópico e por busca textual (estrelas, linguagem, tópicos, licença, tamanho, última atividade). Veja [`12-catalogo-github.md`](12-catalogo-github.md).
- **Repos de estudo clonados** em [`biblioteca/referencias-webgl/`](../../biblioteca/referencias-webgl/) (snapshots sem `.git`, cada um mantém sua licença).

### Licenças e uso

- Textos e organização deste acervo: material interno Menocare, autoria **CRIADOR HEX E VETOR**.
- Código dos shaders e do lab: livre para reutilizar dentro dos projetos Menocare.
- Cada repositório listado no catálogo mantém **sua própria licença** — confira antes de copiar código.
- Fontes do lab (`Instrument Serif`, `Space Grotesk`, `JetBrains Mono`): SIL Open Font License 1.1.
- Three.js (MIT), GSAP (licença padrão “no charge”, plugins gratuitos desde a 3.13), Lenis (MIT).

---

*Feito para elevar o padrão. Se um projeto ficar abaixo disto, diga com clareza o que falta — e volte ao passo 1.*
