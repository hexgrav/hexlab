# -*- coding: utf-8 -*-
"""
Coleta repositórios do GitHub para o catálogo do acervo Awwwards 3D.

- Usa a GitHub Search API (`/search/repositories`) ordenada por estrelas.
- Deduplica por `full_name`, ignora forks e grava incrementalmente em
  `dados/repos-github.jsonl` (retomável: interrompeu, rodou de novo, continua).
- Autenticação: `gh auth login` (lê o token de `gh auth token` em memória, sem exibir)
  ou variável de ambiente `GITHUB_TOKEN`.

Uso:
    python dados/coletar-github.py                 # 2 páginas por consulta, orçamento de 1500 s
    python dados/coletar-github.py --pages 3 --budget 3600
    python dados/coletar-github.py --reset         # recomeça a base do zero

Depois de coletar, gere o catálogo:
    python dados/gerar-catalogo.py

Assinatura / autoria: CRIADOR HEX E VETOR · menocare-ui-kit
"""
import argparse
import json
import os
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

BASE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(BASE, "repos-github.jsonl")


def obter_token():
    token = os.environ.get("GITHUB_TOKEN", "").strip()
    if token:
        return token
    try:
        return subprocess.check_output(["gh", "auth", "token"], text=True, stderr=subprocess.DEVNULL).strip()
    except Exception:
        sys.exit("Sem token: rode `gh auth login` ou defina GITHUB_TOKEN.")


TOKEN = obter_token()


def gh(path, params):
    url = "https://api.github.com" + path + "?" + urllib.parse.urlencode(params)
    for attempt in range(6):
        req = urllib.request.Request(url, headers={
            "Authorization": "Bearer " + TOKEN,
            "Accept": "application/vnd.github+json",
            "User-Agent": "menocare-ui-kit-acervo",
            "X-GitHub-Api-Version": "2022-11-28",
        })
        try:
            with urllib.request.urlopen(req, timeout=40) as r:
                data = json.loads(r.read().decode("utf-8"))
                if not isinstance(data, dict) or "items" not in data:
                    print("  payload inesperado:", str(data)[:200], flush=True)
                    time.sleep(10)
                    continue
                return data["items"], r.headers
        except urllib.error.HTTPError as e:
            if e.code in (403, 429):
                reset = e.headers.get("X-RateLimit-Reset")
                wait = max(10, int(reset) - int(time.time()) + 3) if reset else 65
                wait = min(wait, 70)
                print(f"  rate limit, aguardando {wait}s", flush=True)
                time.sleep(wait)
            elif e.code == 422:
                print("  422 (consulta inválida, pulando)", flush=True)
                return [], {}
            else:
                print(f"  HTTP {e.code} tentativa {attempt}", flush=True)
                time.sleep(8 + attempt * 5)
        except Exception as ex:
            print(f"  erro {ex} tentativa {attempt}", flush=True)
            time.sleep(6 + attempt * 4)
    return [], {}


# (tipo, consulta)  tipo: topic | q
QUERIES = [
    ("topic", "threejs"), ("topic", "three-js"), ("topic", "webgl"), ("topic", "webgl2"),
    ("topic", "shader"), ("topic", "glsl"), ("topic", "shaders"), ("topic", "glsl-shaders"),
    ("topic", "fragment-shader"), ("topic", "webgl-shaders"), ("topic", "shadertoy"), ("topic", "webgpu"),
    ("topic", "wgsl"), ("topic", "react-three-fiber"), ("topic", "r3f"), ("topic", "threejs-example"),
    ("topic", "creative-coding"), ("topic", "creative-developer"), ("topic", "generative-art"), ("topic", "generative"),
    ("topic", "gsap"), ("topic", "scrolltrigger"), ("topic", "lenis"), ("topic", "smooth-scroll"),
    ("topic", "scrollytelling"), ("topic", "scroll-animation"), ("topic", "parallax"), ("topic", "locomotive-scroll"),
    ("topic", "awwwards"), ("topic", "awwwards-portfolio"), ("topic", "awwwards-clone"), ("topic", "awwwards-website"),
    ("topic", "portfolio-website"), ("topic", "creative-portfolio"), ("topic", "portfolio"), ("topic", "landing-page"),
    ("topic", "particles"), ("topic", "gpgpu"), ("topic", "compute-shaders"), ("topic", "procedural-generation"),
    ("topic", "procedural"), ("topic", "raymarching"), ("topic", "raytracing"), ("topic", "sdf"),
    ("topic", "noise"), ("topic", "perlin-noise"), ("topic", "simplex-noise"), ("topic", "postprocessing"),
    ("topic", "bloom"), ("topic", "ogl"), ("topic", "curtainsjs"), ("topic", "pixijs"),
    ("topic", "babylonjs"), ("topic", "playcanvas"), ("topic", "aframe"), ("topic", "webxr"),
    ("topic", "gltf"), ("topic", "gltf-transform"), ("topic", "draco"), ("topic", "ktx2"),
    ("topic", "blender"), ("topic", "pbr"), ("topic", "procedural-textures"), ("topic", "terrain"),
    ("topic", "water"), ("topic", "ocean"), ("topic", "fluid-simulation"), ("topic", "cloth"),
    ("topic", "physics"), ("topic", "rapier"), ("topic", "cannon"), ("topic", "page-transitions"),
    ("topic", "barba"), ("topic", "swup"), ("topic", "view-transitions"), ("topic", "framer-motion"),
    ("topic", "animejs"), ("topic", "animation"), ("topic", "micro-interactions"), ("topic", "cursor"),
    ("topic", "typography"), ("topic", "variable-fonts"), ("topic", "font"), ("topic", "type-design"),
    ("topic", "svg-animation"), ("topic", "lottie"), ("topic", "rive"), ("topic", "spline"),
    ("topic", "audio-visual"), ("topic", "webaudio"), ("topic", "web-audio"), ("topic", "music-visualizer"),
    ("topic", "3d"), ("topic", "web3d"), ("topic", "voxel"), ("topic", "marching-cubes"),
    ("topic", "planet"), ("topic", "galaxy"), ("topic", "space"), ("topic", "nebula"),
    ("topic", "glass"), ("topic", "mesh-gradient"), ("topic", "gradient"), ("topic", "halftone"),
    ("topic", "dithering"), ("topic", "pixel-art"), ("topic", "toon-shader"), ("topic", "outline"),
    ("topic", "accessibility"), ("topic", "a11y"), ("topic", "wcag"), ("topic", "prefers-reduced-motion"),
    ("topic", "performance"), ("topic", "web-vitals"), ("topic", "lighthouse"), ("topic", "optimization"),
    ("topic", "web-design"), ("topic", "webdev"), ("topic", "frontend"), ("topic", "design-system"),
    ("q", "three.js portfolio in:name,description,readme stars:>80"),
    ("q", "awwwards clone in:name,description,readme stars:>20"),
    ("q", "awwwards website in:name,description,readme stars:>20"),
    ("q", "webgl portfolio in:name,description,readme stars:>80"),
    ("q", "creative developer portfolio in:name,description,readme stars:>50"),
    ("q", "gsap scrolltrigger in:name,description,readme stars:>100"),
    ("q", "three.js shader tutorial in:name,description,readme stars:>50"),
    ("q", "webgl shader tutorial in:name,description,readme stars:>50"),
    ("q", "smooth scroll lenis in:name,description,readme stars:>50"),
    ("q", "page transition webgl in:name,description,readme stars:>50"),
    ("q", "react three fiber starter in:name,description,readme stars:>50"),
    ("q", "three.js journey in:name,description,readme stars:>50"),
    ("q", "glsl noise in:name,description,readme stars:>50"),
    ("q", "fluid simulation webgl in:name,description,readme stars:>50"),
    ("q", "raymarching shader in:name,description,readme stars:>50"),
    ("q", "gpgpu particles in:name,description,readme stars:>30"),
    ("q", "procedural terrain three in:name,description,readme stars:>30"),
    ("q", "ocean water shader three in:name,description,readme stars:>30"),
    ("q", "webgpu three.js in:name,description,readme stars:>50"),
    ("q", "text animation web in:name,description,readme stars:>50"),
    ("q", "image hover effect webgl in:name,description,readme stars:>30"),
    ("q", "3d product configurator three in:name,description,readme stars:>30"),
    ("q", "webgl image distortion in:name,description,readme stars:>20"),
    ("q", "three.js boilerplate vite in:name,description,readme stars:>50"),
    ("q", "creative coding examples in:name,description,readme stars:>100"),
    ("q", "shadertoy shaders collection in:name,description,readme stars:>50"),
    ("q", "glsl shaders collection in:name,description,readme stars:>100"),
    ("q", "threejs examples collection in:name,description,readme stars:>100"),
    ("q", "webgl experiments in:name,description,readme stars:>80"),
    ("q", "award winning website in:name,description,readme stars:>30"),
    ("q", "site of the day awwwards in:name,description,readme stars:>20"),
    ("q", "3d landing page in:name,description,readme stars:>30"),
    ("q", "immersive website in:name,description,readme stars:>30"),
    ("q", "scrollytelling in:name,description,readme stars:>80"),
    ("q", "web audio visualizer three in:name,description,readme stars:>30"),
    ("q", "gpu particles shader in:name,description,readme stars:>50"),
    ("q", "three.js model viewer in:name,description,readme stars:>80"),
    ("q", "webgl engine in:name,description,readme stars:>200"),
    ("q", "canvas animation library in:name,description,readme stars:>200"),
    ("q", "svg morph animation in:name,description,readme stars:>80"),
    ("q", "kinetic typography web in:name,description,readme stars:>30"),
    ("q", "variable font animation in:name,description,readme stars:>20"),
    ("q", "webgl accessibility in:name,description,readme stars:>10"),
    ("q", "webgl performance optimization in:name,description,readme stars:>30"),
    ("q", "blender procedural in:name,description,readme stars:>100"),
    ("q", "three.js postprocessing in:name,description,readme stars:>80"),
    ("q", "webgl map in:name,description,readme stars:>150"),
    ("q", "data visualization webgl in:name,description,readme stars:>100"),
]


def main():
    ap = argparse.ArgumentParser(description="Coleta repositórios do GitHub para o acervo Awwwards 3D.")
    ap.add_argument("--pages", type=int, default=2, help="páginas de 100 por consulta (padrão 2)")
    ap.add_argument("--budget", type=int, default=1500, help="orçamento de tempo em segundos (padrão 1500)")
    ap.add_argument("--sleep", type=float, default=2.3, help="pausa entre chamadas (padrão 2.3 s; limite ~30/min)")
    ap.add_argument("--reset", action="store_true", help="apaga a base atual e recomeça")
    ap.add_argument("--queries", default="", help="filtra consultas por substring (ex.: topic:gsap)")
    args = ap.parse_args()

    if args.reset and os.path.exists(OUT):
        os.remove(OUT)

    state_path = os.path.join(BASE, "repos-github.state.json")
    if args.reset and os.path.exists(state_path):
        os.remove(state_path)

    seen = {}
    if os.path.exists(OUT):
        with open(OUT, "r", encoding="utf-8") as f:
            for line in f:
                try:
                    r = json.loads(line)
                    seen[r["full_name"].lower()] = r
                except Exception:
                    pass
    print("já tenho", len(seen), flush=True)

    queries = [(k, q) for k, q in QUERIES if not args.queries or args.queries in f"{k}:{q}"]
    # retomada: pula consultas já concluídas em execuções anteriores (state.json)
    inicio = 0
    if os.path.exists(state_path) and not args.queries:
        try:
            inicio = int(json.load(open(state_path, encoding="utf-8")).get("next", 0))
        except Exception:
            inicio = 0
    if inicio:
        print(f"retomando da consulta {inicio + 1}/{len(queries)}", flush=True)
    start = time.time()
    calls = 0
    for qi in range(inicio, len(queries)):
        kind, query = queries[qi]
        for page in range(1, args.pages + 1):
            items, headers = gh("/search/repositories", {
                "q": query, "sort": "stars", "order": "desc", "per_page": 100, "page": page,
            })
            calls += 1
            new = 0
            for it in items:
                key = it["full_name"].lower()
                if key in seen or it.get("fork"):
                    continue
                seen[key] = {
                    "full_name": it["full_name"],
                    "url": it["html_url"],
                    "description": (it.get("description") or "").replace("\n", " ").strip(),
                    "stars": it.get("stargazers_count", 0),
                    "forks": it.get("forks_count", 0),
                    "language": it.get("language") or "",
                    "topics": it.get("topics") or [],
                    "pushed_at": (it.get("pushed_at") or "")[:10],
                    "created_at": (it.get("created_at") or "")[:10],
                    "size_kb": it.get("size", 0),
                    "license": (it.get("license") or {}).get("spdx_id") or "",
                    "archived": bool(it.get("archived")),
                    "homepage": it.get("homepage") or "",
                    "fork": False,
                    "query": query,
                }
                new += 1
            # regrava o arquivo inteiro a cada lote (incremental e retomável)
            tmp = OUT + ".tmp"
            with open(tmp, "w", encoding="utf-8", newline="\n") as f:
                for r in seen.values():
                    f.write(json.dumps(r, ensure_ascii=False) + "\n")
            os.replace(tmp, OUT)
            print(f"[{qi + 1}/{len(queries)}] {kind}:{query} p{page} -> +{new} (total {len(seen)})", flush=True)
            if len(items) < 100:
                break
            rem = headers.get("X-RateLimit-Remaining") if headers else None
            time.sleep(args.sleep if (rem is None or int(rem) > 2) else 20)
        # consulta concluída: grava o ponto de retomada
        with open(state_path, "w", encoding="utf-8") as f:
            json.dump({"next": qi + 1, "total": len(queries), "updated_at": time.strftime("%Y-%m-%d")}, f)
        if time.time() - start > args.budget:
            print("orçamento de tempo atingido — rode de novo para continuar de onde parou", flush=True)
            break
    print("FIM total", len(seen), "chamadas", calls, flush=True)


if __name__ == "__main__":
    main()
