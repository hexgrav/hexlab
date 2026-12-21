# 08 — Performance: 60 fps é parte do design

> Acervo Awwwards 3D · `CRIADOR HEX E VETOR` · menocare-ui-kit

Usabilidade vale 30% da nota — e performance é metade dela. Um site 3D premiado carrega rápido, roda liso e **para de gastar GPU quando ninguém está olhando**.

---

## 1. Orçamento de performance (metas Menocare)

| Métrica | Meta desktop | Meta mobile (4G) | Como medir |
|---|---|---|---|
| **LCP** | ≤ 1,8 s | ≤ 2,5 s | Lighthouse / PageSpeed / CrUX |
| **CLS** | ≤ 0,05 | ≤ 0,1 | Lighthouse |
| **INP** | ≤ 150 ms | ≤ 200 ms | DevTools Performance / CrUX |
| **FPS na cena** | 60 | ≥ 45 (ou 30 estável) | FPS meter, `renderer.info` |
| **JS inicial (gzip/br)** | ≤ 180 kB | ≤ 180 kB | Network / bundle analyzer |
| **JS da cena 3D (lazy)** | ≤ 900 kB (gzip/br) | idem, carregado após a 1ª dobra | Network |
| **Peso total da 1ª visita** | ≤ 1,5 MB | ≤ 1,2 MB | Network (transfer size) |
| **Fontes** | ≤ 3 arquivos woff2, ≤ 120 kB | idem | Network |
| **Imagens** | AVIF/WebP, `srcset`, `loading="lazy"` fora da 1ª dobra | idem | Network |
| **Draw calls por frame** | ≤ 80 | ≤ 50 | `renderer.info.render.calls` |
| **Triângulos por frame** | ≤ 300 k | ≤ 120 k | `renderer.info.render.triangles` |
| **Texturas na GPU** | ≤ 150 MB | ≤ 80 MB | `renderer.info.memory` + cálculo |

> Os números são um guia, não lei. O que importa: **medir**, não estimar.

---

## 2. Os 10 maiores ganhos (em ordem de impacto)

### 1. Limite o pixel ratio

```js
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75)); // desktop
// mobile: 1.5 ou até 1.25 em cenas densas
const isCoarse = window.matchMedia('(pointer: coarse)').matches;
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isCoarse ? 1.5 : 1.75));
```

Um canvas 1440×900 em DPR 3 renderiza 9× mais pixels que em DPR 1. É o ajuste mais barato que existe.

### 2. Pare o loop quando ninguém vê

```js
let heroVisible = true, pageVisible = !document.hidden, running = false;
function sync() {
  const should = heroVisible && pageVisible && !reduceMotion;
  if (should && !running) { running = true; rafId = requestAnimationFrame(frame); }
  else if (!should && running) { running = false; cancelAnimationFrame(rafId); }
}
new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; sync(); }, { threshold: 0.02 }).observe(hero);
document.addEventListener('visibilitychange', () => { pageVisible = !document.hidden; sync(); });
```

### 3. Carregue o 3D depois da primeira dobra (lazy + code-split)

```js
// Three.js (~700 kB) fora do bundle inicial; import dinâmico só quando o hero entra em vista
const inView = await new Promise((res) => {
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); res(true); } });
  io.observe(document.getElementById('hero'));
});
if (inView) {
  const { initGL } = await import('./gl.js');
  initGL();
}
```

O HTML, a tipografia e o CTA da primeira dobra não podem depender do JS do 3D. Se o WebGL falhar ou demorar, o visitante já lê e converte.

### 4. Reduza draw calls com InstancedMesh / BatchedMesh

- `InstancedMesh` para muitos objetos iguais; `BatchedMesh` para geometrias diferentes com o mesmo material.
- O case **KODE Immersive** (Awwwards, 2025) relata ter reduzido de 40–50 draw calls para **1** com `BatchedMesh` no hero e no footer.
- Junte materiais: cada material diferente = um draw call a mais. Reutilize materiais e texturas.

### 5. Comprima modelos glTF (GLB)

```bash
# inspecionar: draw calls, texturas, vértices, animações
npx @gltf-transform/cli inspect modelo.glb

# otimização em um comando (geometria Draco + texturas WebP)
npx @gltf-transform/cli optimize entrada.glb saida.glb --compress draco --texture-compress webp

# alternativas: Meshopt (decodifica mais rápido, bom para animações) e KTX2/Basis (texturas que ficam na GPU sem descompressão)
npx @gltf-transform/cli optimize entrada.glb saida.glb --compress meshopt --texture-compress ktx2
```

| Compressão | Melhor para | Observação |
|---|---|---|
| **Draco** | Geometria estática | Decodificador WASM (~100 kB) em `three/addons/libs/draco/` |
| **Meshopt** | Geometria + animações | Decodificador menor, mais rápido |
| **KTX2/Basis** | Texturas | Ficam comprimidas na GPU (VRAM menor), exigem `KTX2Loader` + transcoder em `three/addons/libs/basis/` |
| **WebP/AVIF** | Texturas sem KTX2 | Bom para poucos mapas; decodificam para VRAM cheia |

### 6. Texturas: pequenas em dimensão, não só em arquivo

Uma textura 4096² RGBA ocupa ~67 MB **na GPU** (e ~89 MB com mipmaps), independentemente de o JPEG ter 300 kB.

```text
memória ≈ largura × altura × 4 bytes × 1.33 (mipmaps)
2048² ≈ 22 MB | 1024² ≈ 5,6 MB | 512² ≈ 1,4 MB
```

- Use 1k para objetos pequenos, 2k no máximo para heróis.
- Reaproveite a mesma textura em vários materiais; faça `dispose()` ao trocar de cena.
- Prefira mapas ORM empacotados (oclusão/rugosidade/metal) para reduzir downloads.

### 7. Shaders enxutos

- FBM com 2–3 oitavas no vertex shader; no fragment em tela cheia, 3–4 no máximo.
- Evite `pow`, `exp`, `sin` caros em loops; simplifique quando o resultado for imperceptível.
- Renderize fundos complexos em meia resolução (`WebGLRenderTarget` 0.5×) e faça upscale — a perda visual é mínima em gradientes/auroras.
- Prefira grão e vinheta em CSS/SVG por cima do canvas (custo zero na GPU).

### 8. Desligue o que não compensa no mobile

- Sem post-processing (bloom/DOF) em `(pointer: coarse)` ou largura < 768 px, ou reduza a força.
- `antialias: false` + FXAA se o custo de MSAA pesar em telas de alta densidade.
- Menos partículas (900 → 350), geometria com `detail` menor, sem segundo canvas.

### 9. OffscreenCanvas + Web Worker (o próximo nível)

Em cenas muito pesadas (física, milhares de instâncias, shaders caros), mova o render para um Worker:

```js
// main.js
const canvas = document.getElementById('gl');
const offscreen = canvas.transferControlToOffscreen();
const worker = new Worker('./gl-worker.js', { type: 'module' });
worker.postMessage({ type: 'init', canvas: offscreen, width: canvas.clientWidth, height: canvas.clientHeight }, [offscreen]);
```

O Worker cria o `WebGLRenderer` com `{ canvas: offscreen }` e roda o loop. A thread principal fica livre para scroll, texto e cliques. Suporte: Chromium e Firefox; em Safari, verifique ou mantenha o caminho normal como fallback. O **KODE Immersive** relata ter migrado os canvases mais pesados para OffscreenCanvas + Worker e obtido ganho significativo de fluidez.

### 10. Infraestrutura: compressão, cache, fontes e imagens

- **Brotli/Gzip** no servidor (Vercel, Netlify, Cloudflare fazem por padrão); HTTP/2 ou 3.
- **Cache imutável** para assets com hash (`Cache-Control: public, max-age=31536000, immutable`).
- **Fontes:** woff2 subset latin, `font-display: swap`, preload só das usadas acima da dobra; no máximo 3 famílias.
- **Imagens:** AVIF com fallback WebP/JPEG, `srcset/sizes`, `width`/`height` explícitos (evita CLS), `loading="lazy"` e `decoding="async"` fora da primeira dobra.
- **Vídeo:** se usar vídeo de fundo, `poster` + `preload="metadata"`, sem autoplay com som; ou troque por shader/sequência de imagens.

---

## 3. Medindo de verdade

```js
// no console, com a cena rodando
const info = renderer.info;
console.log({
  calls: info.render.calls,
  triangles: info.render.triangles,
  geometries: info.memory.geometries,
  textures: info.memory.textures,
  programs: info.programs?.length,
});
```

| O que medir | Ferramenta | Sinal de alerta |
|---|---|---|
| FPS e frame time | Chrome DevTools → Rendering → Frame Rendering Stats | frames > 16,7 ms frequentes; picos > 33 ms |
| Long tasks (> 50 ms) | DevTools Performance | tasks longos no load e no scroll |
| Peso por recurso | Network (transfer size, tipo) | JS > orçamento; texturas PNG grandes; fontes demais |
| LCP/CLS/INP | Lighthouse (mobile e desktop) | LCP > 2,5 s no mobile; CLS > 0,1 |
| Rede real | PageSpeed Insights / WebPageTest (Moto G, 4G lento) | Site “liso no PC” e travado no celular |
| GPU/WebGL | `chrome://gpu`, Spector.js | fallback para software rendering |
| Memória | DevTools Memory (heap snapshots) | texturas/geometrias acumulando em SPA |

**Teste de estresse:** abra o site em uma aba, role até o fim, deixe 2 minutos em segundo plano e volte. O FPS volta ao normal? A memória estabiliza? O loop parou enquanto estava fora da tela?

---

## 4. Checklist de performance para entrega

- [ ] DPR limitado (≤ 1.75 desktop, ≤ 1.5 mobile)
- [ ] Loop pausa fora da tela e em aba oculta; `reduceMotion` não roda loop
- [ ] Three.js/GLB carregados por `import()` dinâmico após a primeira dobra
- [ ] Draw calls ≤ 80 (desktop) / ≤ 50 (mobile); `InstancedMesh`/`BatchedMesh` onde houver repetição
- [ ] GLB com Draco/Meshopt e texturas KTX2/WebP; `gltf-transform inspect` sem alertas graves
- [ ] Texturas ≤ 2k; memória de texturas contabilizada; `dispose()` ao desmontar
- [ ] FBM ≤ 3 oitavas no vertex; sem post-processing pesado no mobile
- [ ] Fontes woff2 com preload das da primeira dobra; imagens AVIF/WebP com dimensões
- [ ] Bundle inicial ≤ 180 kB (gzip/br); cena 3D lazy ≤ 900 kB
- [ ] Lighthouse mobile ≥ 85 em Performance (com 3D) ou ≥ 90 (sem 3D) — ou justificativa medida
- [ ] Testado em um aparelho Android médio real, não só no emulador

---

*Próximo: [`09-acessibilidade.md`](09-acessibilidade.md).*
