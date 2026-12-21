# -*- coding: utf-8 -*-
"""
Gera o catálogo GitHub do acervo Awwwards 3D (CRIADOR HEX E VETOR).

Entrada : dados/repos-github.jsonl   (saída de coletar-github.py)
Saída   : catalogo-github/*.md, 12-catalogo-github.md, dados/repos-github.csv, dados/repos-github.json

Uso:
    python dados/gerar-catalogo.py

Assinatura / autoria: CRIADOR HEX E VETOR · menocare-ui-kit
"""
import csv
import json
import os
import re
import statistics
from collections import Counter, defaultdict

BASE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(BASE)                       # docs/acervo-awwwards-3d
JSONL = os.path.join(BASE, "repos-github.jsonl")
OUT_MD = os.path.join(ROOT, "catalogo-github")

CATEGORIAS = [
    ("threejs-r3f", "Three.js, React Three Fiber e cenas 3D",
     ["threejs", "three-js", "react-three-fiber", "r3f", "threejs-example", "three.js", "threejs journey", "@react-three"]),
    ("shaders-glsl-webgpu", "Shaders, GLSL, WebGPU e TSL",
     ["glsl", "shader", "shaders", "fragment-shader", "glsl-shaders", "webgl-shaders", "shadertoy", "raymarching",
      "raytracing", "raytracing", "sdf", "wgsl", "webgpu", "compute-shaders", "gpgpu", "tsl"]),
    ("gsap-scroll-motion", "GSAP, scroll, Lenis e motion",
     ["gsap", "scrolltrigger", "lenis", "locomotive-scroll", "smooth-scroll", "scroll-animation", "scrollytelling",
      "parallax", "page-transitions", "page-transition", "barba", "swup", "view-transitions", "framer-motion",
      "animejs", "animation", "micro-interactions", "scroll"]),
    ("awwwards-portfolios", "Awwwards, portfólios e landing pages premiadas",
     ["awwwards", "awwwards-portfolio", "awwwards-clone", "awwwards-website", "portfolio-website", "creative-portfolio",
      "portfolio", "creative-developer", "landing-page", "award winning", "site of the day", "immersive"]),
    ("particulas-procedural-fisica", "Partículas, procedural, natureza e física",
     ["particles", "procedural-generation", "procedural", "procedural-textures", "noise", "perlin-noise", "simplex-noise",
      "terrain", "water", "ocean", "fluid-simulation", "fluid", "cloth", "physics", "rapier", "cannon", "voxel",
      "marching-cubes", "galaxy", "planet", "nebula", "space", "pbr", "postprocessing", "bloom"]),
    ("gltf-modelos-blender", "glTF, modelos 3D, Blender e compressão",
     ["gltf", "gltf-transform", "draco", "ktx2", "blender", "glb", "model-viewer", "3d-model", "modelos"]),
    ("tipografia-svg-som", "Tipografia, SVG, Lottie, Spline e som",
     ["typography", "variable-fonts", "font", "type-design", "svg-animation", "svg", "lottie", "rive", "spline",
      "audio-visual", "webaudio", "web-audio", "music-visualizer", "kinetic", "morph"]),
    ("engines-2d-3d", "Engines e bibliotecas gráficas (Pixi, Babylon, OGL, Three alternativas)",
     ["pixijs", "pixi", "babylonjs", "playcanvas", "aframe", "webxr", "ogl", "curtainsjs", "webgl-engine", "game-engine",
      "canvas", "webgl", "webgl2", "webgl-experiments", "regl", "twgl", "p5js", "p5"]),
    ("performance-acessibilidade", "Performance, acessibilidade e qualidade",
     ["accessibility", "a11y", "wcag", "prefers-reduced-motion", "performance", "web-vitals", "lighthouse", "optimization",
      "seo", "web-performance", "core-web-vitals"]),
    ("design-ui-frontend", "Design, UI, CSS e frontend",
     ["web-design", "design-system", "webdesign", "ui", "ux", "css", "tailwindcss", "tailwind", "frontend", "webdev",
      "design", "react", "nextjs", "nuxt", "astro", "svelte", "vue", "html"]),
]


def classificar(rec):
    """Escolhe a categoria com mais sinais (tópico vale 3, nome/descrição vale 1)."""
    blob = " ".join([rec.get("full_name", ""), rec.get("description", "")]).lower()
    topics = [t.lower() for t in rec.get("topics", [])]
    best, best_pts = "outros", 0
    for slug, _, chaves in CATEGORIAS:
        pts = 0
        for k in chaves:
            if k in topics:
                pts += 3
            elif k in blob:
                pts += 1
        if pts > best_pts:
            best, best_pts = slug, pts
    return best


def score(rec):
    s = rec.get("stars", 0)
    if (rec.get("pushed_at") or "") >= "2025-01-01":
        s *= 1.12
    if (rec.get("license") or "") in ("", "NOASSERTION"):
        s *= 0.94
    return s


def fmt(n):
    return f"{n:,}".replace(",", ".")


def esc(s):
    return (s or "").replace("|", "/").replace("\n", " ").strip()


def main():
    repos = []
    with open(JSONL, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                r = json.loads(line)
            except Exception:
                continue
            r["categoria"] = classificar(r)
            repos.append(r)

    repos.sort(key=score, reverse=True)
    os.makedirs(OUT_MD, exist_ok=True)
    for old in os.listdir(OUT_MD):
        if old.endswith(".md"):
            os.remove(os.path.join(OUT_MD, old))

    # ---------- CSV + JSON ----------
    cols = ["full_name", "url", "stars", "forks", "language", "license", "size_kb", "pushed_at", "created_at",
            "topics", "homepage", "categoria", "description"]
    with open(os.path.join(BASE, "repos-github.csv"), "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(cols)
        for r in repos:
            w.writerow([
                r.get("full_name", ""), r.get("url", ""), r.get("stars", 0), r.get("forks", 0), r.get("language", ""),
                r.get("license", ""), r.get("size_kb", 0), r.get("pushed_at", ""), r.get("created_at", ""),
                ";".join(r.get("topics", [])), r.get("homepage", ""), r["categoria"], r.get("description", ""),
            ])
    with open(os.path.join(BASE, "repos-github.json"), "w", encoding="utf-8", newline="\n") as f:
        json.dump(repos, f, ensure_ascii=False, separators=(",", ":"))

    # ---------- estatísticas ----------
    total = len(repos)
    stars_total = sum(r.get("stars", 0) for r in repos)
    langs = Counter(r.get("language") or "—" for r in repos)
    topics = Counter(t for r in repos for t in r.get("topics", []))
    cats = defaultdict(list)
    for r in repos:
        cats[r["categoria"]].append(r)
    recent = [r for r in repos if (r.get("pushed_at") or "") >= "2026-01-01"]
    lic = Counter((r.get("license") or "sem licença") for r in repos)
    size_mb = sum(r.get("size_kb", 0) for r in repos) / 1024.0

    nomes = {slug: titulo for slug, titulo, _ in CATEGORIAS}
    nomes["outros"] = "Outros (diversos)"

    def tabela(itens, limite, com_cat=False):
        linhas = ["| # | Repositório | ⭐ | Linguagem | Licença | Atualizado | Descrição |",
                  "|---:|---|---:|---|---|---|---|"]
        for i, r in enumerate(itens[:limite], 1):
            desc = esc(r.get("description"))[:150]
            if len(esc(r.get("description"))) > 150:
                desc += "…"
            if not desc:
                desc = "—"
            extra = f" `{r['categoria']}`" if com_cat else ""
            linhas.append(
                f"| {i} | [{esc(r['full_name'])}]({r['url']}){extra} | {fmt(r.get('stars', 0))} | {esc(r.get('language')) or '—'} | "
                f"{esc(r.get('license')) or '—'} | {r.get('pushed_at', '')} | {desc} |"
            )
        return "\n".join(linhas)

    # ---------- top geral ----------
    with open(os.path.join(OUT_MD, "00-top-300-geral.md"), "w", encoding="utf-8", newline="\n") as f:
        f.write("# Catálogo GitHub — Top 300 geral (por relevância e estrelas)\n\n")
        f.write("> Gerado por `dados/gerar-catalogo.py` · Acervo Awwwards 3D · **CRIADOR HEX E VETOR**\n\n")
        f.write(f"Base: **{total:,}** repositórios coletados via GitHub Search API · **{stars_total:,}** estrelas somadas.\n\n".replace(",", "."))
        f.write("Ordenação: estrelas com leve impulso para repositórios atualizados em 2025+ e com licença declarada.\n\n")
        f.write(tabela(repos, 300, com_cat=True) + "\n")

    # ---------- por categoria ----------
    ordem = [slug for slug, _, _ in CATEGORIAS] + ["outros"]
    indice = []
    for n, slug in enumerate(ordem, 1):
        itens = cats.get(slug, [])
        if not itens:
            continue
        nome = f"{n:02d}-{slug}.md"
        indice.append((slug, nomes[slug], len(itens), sum(r.get("stars", 0) for r in itens), nome))
        with open(os.path.join(OUT_MD, nome), "w", encoding="utf-8", newline="\n") as f:
            f.write(f"# {nomes[slug]} — catálogo GitHub\n\n")
            f.write("> Gerado por `dados/gerar-catalogo.py` · Acervo Awwwards 3D · **CRIADOR HEX E VETOR**\n\n")
            f.write(f"**{len(itens):,}** repositórios nesta categoria · **{sum(r.get('stars', 0) for r in itens):,}** estrelas somadas.  \n".replace(",", "."))
            f.write("A lista abaixo mostra os 120 mais bem pontuados; a base completa está em `dados/repos-github.csv` (coluna `categoria`).\n\n")
            f.write(tabela(itens, 120) + "\n")

    # ---------- estatísticas ----------
    with open(os.path.join(OUT_MD, "estatisticas.md"), "w", encoding="utf-8", newline="\n") as f:
        f.write("# Estatísticas do catálogo GitHub\n\n")
        f.write("> Gerado por `dados/gerar-catalogo.py` · Acervo Awwwards 3D · **CRIADOR HEX E VETOR**\n\n")
        f.write(f"- **Repositórios únicos:** {total:,}\n".replace(",", "."))
        f.write(f"- **Estrelas somadas:** {stars_total:,}\n".replace(",", "."))
        f.write(f"- **Tamanho somado dos repos (metadado GitHub):** {size_mb:,.0f} MB\n".replace(",", "."))
        f.write(f"- **Atualizados em 2026:** {len(recent):,}\n".replace(",", "."))
        f.write(f"- **Mediana de estrelas:** {statistics.median([r.get('stars', 0) for r in repos]):,.0f}\n\n".replace(",", "."))
        f.write("## Repositórios por categoria\n\n| # | Categoria | Repos | Estrelas | Arquivo |\n|---:|---|---:|---:|---|\n")
        for i, (slug, nome, qtd, est, arq) in enumerate(indice, 1):
            f.write(f"| {i} | {nome} | {fmt(qtd)} | {fmt(est)} | [`{arq}`]({arq}) |\n")
        f.write("\n## Linguagens mais frequentes\n\n| Linguagem | Repos |\n|---|---:|\n")
        for l, c in langs.most_common(20):
            f.write(f"| {l} | {fmt(c)} |\n")
        f.write("\n## Tópicos mais frequentes\n\n| Tópico | Repos |\n|---|---:|\n")
        for t, c in topics.most_common(40):
            f.write(f"| `{t}` | {fmt(c)} |\n")
        f.write("\n## Licenças declaradas\n\n| Licença | Repos |\n|---|---:|\n")
        for l, c in lic.most_common(12):
            f.write(f"| {l} | {fmt(c)} |\n")
        f.write("\n## Ativos recentemente (2026) com mais estrelas — top 60\n\n")
        f.write(tabela(recent[:60], 60, com_cat=True) + "\n")

    print(f"OK: {total} repos | {len(indice)} categorias | {stars_total} estrelas")
    for slug, nome, qtd, est, arq in indice:
        print(f"  {arq:42s} {qtd:6d} repos  {est:9d} stars")

    escrever_curadoria(repos, indice, total, stars_total, recent, langs, lic, nomes, tabela)


CURADOS = [
    ("mrdoob/three.js", "Motor WebGL/WebGPU mais usado do mundo; exemplos oficiais de shader, GPGPU e post-processing."),
    ("pmndrs/react-three-fiber", "Three.js declarativo em React; base do stack R3F + drei."),
    ("pmndrs/drei", "Helpers R3F: Environment, Float, View, ScrollControls, MeshTransmissionMaterial."),
    ("pmndrs/postprocessing", "Passe de efeitos (bloom, DOF, SMAA) para R3F com bom desempenho."),
    ("greensock/GSAP", "Timelines, ScrollTrigger, SplitText, Flip — o motor de motion do kit (3.15.1)."),
    ("darkroomengineering/lenis", "Scroll suave usado no lab VETOR°; importe como módulo ES (ver armadilha UMD + GSAP)."),
    ("barbajs/barba", "Transições de página em MPA com GSAP; alternativa ao View Transitions nativo."),
    ("swup/swup", "Transições de página leves e progressivas."),
    ("oframe/ogl", "WebGL minimalista (~30 kB) para fundos e shaders em tela cheia."),
    ("ashima/webgl-noise", "Ruído simplex/cellular em GLSL (MIT) — a base do `snoise` do lab; clone no kit."),
    ("mrdoob/glsl-sandbox", "Editor e galeria de fragment shaders; clone no kit."),
    ("stackgl/shader-school", "Workshopper para aprender GLSL escrevendo shaders."),
    ("vaneenige/phenomenon", "API WebGL de ~2 kB para efeitos leves; clone no kit."),
    ("donmccurdy/glTF-Transform", "CLI/API para otimizar GLB: Draco, Meshopt, KTX2, WebP."),
    ("google/model-viewer", "Visualizador glTF pronto (web component) com AR e acessibilidade."),
    ("KhronosGroup/glTF-Sample-Assets", "Modelos oficiais para testar loaders e compressão."),
    ("theatre-js/theatre", "Editor de animação/keyframes para cenas Three.js."),
    ("vasturiano/globe.gl", "Globo 3D interativo com Three.js; bom estudo de dados + WebGL."),
    ("pixijs/pixijs", "Renderização 2D acelerada por GPU (filtros, sprites, jogos 2D)."),
    ("BabylonJS/Babylon.js", "Engine 3D completa, forte em WebXR e jogos."),
    ("playcanvas/engine", "Engine 3D com editor colaborativo no navegador."),
    ("locomotivemtl/locomotive-scroll", "Alternativa de scroll suave com parallax por atributos."),
    ("luruke/awesome-casestudy", "Lista curada de case studies técnicos de WebGL e creative dev; clone no kit."),
    ("terkelg/awesome-creative-coding", "Lista de arte generativa, visualização e creative coding."),
    ("greensock/gsap-skills", "Skills oficiais do GSAP para agentes de IA (MIT)."),
    ("CloudAI-X/threejs-skills", "Skills de Three.js para agentes de IA (MIT)."),
]


def escrever_curadoria(repos, indice, total, stars_total, recent, langs, lic, nomes, tabela):
    por_nome = {r["full_name"].lower(): r for r in repos}
    out = os.path.join(ROOT, "12-catalogo-github.md")
    with open(out, "w", encoding="utf-8", newline="\n") as f:
        w = f.write
        w("# 12 — Catálogo GitHub: milhares de repositórios para estudar Awwwards 3D\n\n")
        w("> Acervo Awwwards 3D · `CRIADOR HEX E VETOR` · menocare-ui-kit\n\n")
        w("Esta é a porta de entrada do catálogo. A base completa foi coletada na **GitHub Search API** e está disponível em ")
        w("três formatos (Markdown por tema, CSV e JSONL), com scripts reprodutíveis.\n\n")
        w("---\n\n## 1. Números da base\n\n")
        w("| Métrica | Valor |\n|---|---:|\n")
        w(f"| Repositórios únicos | **{fmt(total)}** |\n")
        w(f"| Estrelas somadas | **{fmt(stars_total)}** |\n")
        w(f"| Atualizados em 2026 | **{fmt(len(recent))}** |\n")
        w(f"| Linguagens distintas | **{fmt(len(langs))}** |\n")
        w(f"| Categorias temáticas | **{len(indice)}** |\n")
        w(f"| Arquivo bruto | `dados/repos-github.jsonl` ({os.path.getsize(JSONL) / 1048576:.1f} MB) |\n\n")
        w("**Como foi coletado** (`dados/coletar-github.py`): consultas à GitHub Search API — tópicos (`topic:threejs`, `topic:glsl`, ")
        w("`topic:gsap`, `topic:awwwards`, `topic:webgpu`, `topic:lenis`, `topic:simplex-noise`, `topic:gltf`, `topic:pixijs`…) e buscas textuais ")
        w("(\"three.js shader tutorial\", \"gsap scrolltrigger\", \"awwwards clone\"…), ordenadas por estrelas, até 200 resultados por consulta, ")
        w("com deduplicação incremental por `full_name` (forks ignorados). O plano tem 168 consultas; esta coleta executou 127 delas até o ")
        w("orçamento de 25 minutos (250 chamadas à API). O script é **retomável**: rode de novo e ele continua das consultas que faltaram, ")
        w("sem duplicar nada.\n\n")
        w("> Os números mudam a cada coleta (estrelas e repositórios novos). Rode `python dados/coletar-github.py` (precisa de `gh auth login`) ")
        w("e depois `python dados/gerar-catalogo.py` para atualizar tudo.\n\n")

        w("---\n\n## 2. Comece por estes (curadoria com leitura recomendada)\n\n")
        w("| Repositório | ⭐ | Licença | Por que estudar |\n|---|---:|---|---|\n")
        for nome, porque in CURADOS:
            r = por_nome.get(nome.lower())
            if not r:
                continue
            w(f"| [{esc(r['full_name'])}]({r['url']}) | {fmt(r.get('stars', 0))} | {esc(r.get('license')) or '—'} | {porque} |\n")
        w("\n> Vários destes já estão clonados (sem `.git`) em [`biblioteca/referencias-webgl/`](../../biblioteca/referencias-webgl/README.md): ")
        w("`webgl-noise`, `glsl-sandbox`, `phenomenon`, `awesome-casestudy` e mais 6 snapshots de sites/projetos premiados.\n\n")

        w("---\n\n## 3. Navegue por categoria\n\n")
        w("| # | Categoria | Repos | Estrelas | Lista |\n|---:|---|---:|---:|---|\n")
        w(f"| 0 | Top 300 geral (relevância + estrelas) | {fmt(total)} | {fmt(stars_total)} | [`catalogo-github/00-top-300-geral.md`](catalogo-github/00-top-300-geral.md) |\n")
        for i, (slug, nome, qtd, est, arq) in enumerate(indice, 1):
            w(f"| {i} | {nome} | {fmt(qtd)} | {fmt(est)} | [`catalogo-github/{arq}`](catalogo-github/{arq}) |\n")
        w(f"| — | Estatísticas completas (linguagens, tópicos, licenças, ativos em 2026) | — | — | [`catalogo-github/estatisticas.md`](catalogo-github/estatisticas.md) |\n\n")
        w("Cada lista temática mostra os **120 mais bem pontuados** (estrelas com leve impulso para repositórios atualizados em 2025+ e com licença declarada). ")
        w("A base completa — todos os milhares — está no CSV/JSONL.\n\n")

        w("---\n\n## 4. Os 40 mais bem pontuados da base\n\n")
        w(tabela(repos, 40, com_cat=True) + "\n\n")

        w("---\n\n## 5. Como consultar a base completa\n\n")
        w("### Arquivos\n\n")
        w("| Arquivo | Formato | Melhor para |\n|---|---|---|\n")
        w("| [`dados/repos-github.csv`](dados/repos-github.csv) | CSV (UTF-8 com BOM, `;` dentro de `topics`) | Abrir no Excel/Google Sheets, filtrar por `categoria`, `language`, `license`, `stars` |\n")
        w("| [`dados/repos-github.jsonl`](dados/repos-github.jsonl) | 1 JSON por linha (bruto da coleta) | Processar com Python/jq/Node sem carregar tudo na memória |\n")
        w("| [`dados/repos-github.json`](dados/repos-github.json) | Array JSON com `categoria` | Carregar em apps, dashboards ou buscas |\n")
        w("| `dados/coletar-github.py` | Script Python (urllib + `gh auth token`) | Recoletar/expandir a base |\n")
        w("| `dados/gerar-catalogo.py` | Script Python | Reclassificar e regerar catálogo, CSV, JSON e estatísticas |\n\n")

        w("### Receitas rápidas\n\n")
        w("```python\n# Top 20 repositórios de shaders atualizados em 2026 com licença MIT\nimport json\nrepos = json.load(open('dados/repos-github.json', encoding='utf-8'))\nfiltro = [r for r in repos if r['categoria'] == 'shaders-glsl-webgpu'\n          and r['pushed_at'] >= '2026-01-01' and r.get('license') == 'MIT']\nfor r in sorted(filtro, key=lambda r: -r['stars'])[:20]:\n    print(r['stars'], r['full_name'], '-', r['description'])\n```\n\n")
        w("```bash\n# Buscar por palavra-chave na base (precisa de jq)\njq -r 'select(.description != null and (.description | test(\"scroll\"; \"i\"))) | \"\\(.stars)\\t\\(.full_name)\\t\\(.description)\"' dados/repos-github.jsonl | sort -rn | head -30\n```\n\n")
        w("### Pesquisa direta no GitHub (para ir além da base)\n\n")
        w("```text\ntopic:threejs stars:>500 pushed:>2025-01-01\n\"gsap\" \"scrolltrigger\" language:JavaScript stars:>200\ntopic:glsl topic:webgl stars:>100\n\"awwwards\" portfolio language:TypeScript\n```\n\n")

        w("---\n\n## 6. Como usar um repositório sem violar licença ou virar cópia\n\n")
        w("1. **Confira a licença** na coluna `license` (e no arquivo `LICENSE` do repo). Sem licença = sem permissão de reutilização; estude a ideia, não copie o código.\n")
        w("2. **Extraia o padrão, não o projeto**: qual problema o repo resolve? qual técnica? o que se aplica ao seu conceito?\n")
        w("3. **Recrie com código próprio** dentro do seu projeto (o acervo inteiro foi escrito assim).\n")
        w("4. **Dependência direta** só quando a licença permitir e fizer sentido (ex.: Three.js MIT, Lenis MIT, GSAP sob licença própria gratuita).\n")
        w("5. **Nunca** copie marca, texto, imagens ou layout de sites de referência.\n\n")

        w("### Distribuição por licença (top 10)\n\n| Licença | Repos |\n|---|---:|\n")
        for l, c in lic.most_common(10):
            w(f"| {esc(l)} | {fmt(c)} |\n")
        w("\n### Linguagens (top 10)\n\n| Linguagem | Repos |\n|---|---:|\n")
        for l, c in langs.most_common(10):
            w(f"| {esc(l)} | {fmt(c)} |\n")

        w("\n---\n\n## 7. Outros catálogos do kit\n\n")
        w("- [`11-catalogo-links.md`](11-catalogo-links.md) — galerias, estúdios, documentação, ferramentas e assets (fora do GitHub).\n")
        w("- [`docs/REPOS-NECESSARIOS.md`](../REPOS-NECESSARIOS.md) — lista curta e opinativa de ferramentas do stack.\n")
        w("- [`biblioteca/referencias-webgl/`](../../biblioteca/referencias-webgl/README.md) — snapshots clonados para estudo.\n\n")

        w("---\n\n*Assinatura / autoria: `CRIADOR HEX E VETOR`. Ao usar ou estender este catálogo, cite a autoria e respeite a licença de cada repositório.*\n")

    print(f"Curadoria: {out}")


if __name__ == "__main__":
    main()
