# 04 — Shaders GLSL: do pipeline ao objeto herói

> Acervo Awwwards 3D · `CRIADOR HEX E VETOR` · menocare-ui-kit
> Código de referência funcionando: [`exemplos/awwwards-3d-lab/app.js`](../../exemplos/awwwards-3d-lab/app.js)

Shader é onde nasce o “como eles fizeram isso?”. Este guia explica o pipeline, os blocos que se repetem em 90% dos efeitos premiados e traz **shaders completos e comentados** para copiar e adaptar.

---

## 1. O pipeline gráfico em 30 segundos

```text
Vértices (BufferGeometry) → VERTEX SHADER (posição, normais, varyings) → Rasterização → FRAGMENT SHADER (cor de cada pixel) → Tela
```

- **Vertex shader** roda uma vez por vértice: decide **onde** cada vértice aparece. É onde se faz displacement (ondas, ruído, pulso), animação de partículas, distorção.
- **Fragment shader** roda uma vez por pixel (fragmento): decide **qual cor** cada pixel recebe. É onde se faz Fresnel, gradientes, ruído 2D, padrões (halftone, dithering), mistura de texturas.
- Entre os dois, **varyings** levam dados interpolados (`vNormal`, `vView`, `vUv`, `vNoise`).
- **Uniforms** são valores globais iguais para todos os vértices/fragmentos naquele frame (`uTime`, cores, intensidade, ponteiro). Atualize por frame via `uniforms.uTime.value = t`.

### Tipos e funções que você mais vai usar

| Tipo | Uso |
|---|---|
| `float`, `vec2`, `vec3`, `vec4` | Escalar, par, trio (posição/cor RGB), quarteto (RGBA) |
| `mat2/3/4` | Rotação 2D (`mat2(c, -s, s, c)`), normais (`normalMatrix`) |
| `sampler2D` | Textura (`texture2D(tex, uv)` em GLSL1; `texture()` em GLSL3) |
| `uniform`, `varying`, `attribute` (só no vertex) | Entradas/saídas |
| `mix(a, b, t)` | Interpolação linear — o “if” suave do shader |
| `smoothstep(e0, e1, x)` | Transição suave entre dois limiares |
| `step(e, x)` | Degrau duro (0 ou 1) |
| `fract(x)`, `floor(x)`, `mod(x, y)` | Repetição, células, padrões |
| `dot`, `cross`, `normalize`, `length`, `distance`, `reflect`, `refract` | Vetores |
| `pow`, `exp`, `sin`, `cos`, `atan(y, x)` | Curvas, pulso, ângulos |
| `clamp`, `abs`, `min`, `max`, `sign` | Limites |

### Built-ins do Three.js em `ShaderMaterial`

| No vertex | No fragment |
|---|---|
| `position`, `normal`, `uv` (atributos) | — |
| `modelMatrix`, `viewMatrix`, `projectionMatrix`, `modelViewMatrix`, `normalMatrix` | — |
| `gl_Position` (saída obrigatória) | `gl_FragColor` (saída) ou `out vec4` em GLSL3 |

Em `ShaderMaterial`, o Three injeta `precision`, câmera e matrizes; para converter a cor final para o espaço sRGB do renderer, termine o fragment com `#include <colorspace_fragment>` (r152+).

---

## 2. O shader do objeto herói do lab (simplex + FBM + Fresnel)

A “matéria viva” do [`awwwards-3d-lab`](../../exemplos/awwwards-3d-lab/app.js) é um `IcosahedronGeometry(1.28, 44)` deslocado por ruído. Três ideias:

1. **Respiração:** ruído simplex 3D em 3 oitavas (FBM) desloca cada vértice ao longo da normal; o tempo entra como deslocamento no domínio do ruído.
2. **Energia:** a velocidade do ponteiro aumenta a amplitude (`uAmp`); tocar dispara um pulso gaussiano (`uPulse`) que atravessa a matéria.
3. **Luz:** a normal é **recalculada** com dois vizinhos (tangente e bitangente) para a iluminação acompanhar o relevo; o Fresnel (`(1 - N·V)^2.6`) acende a borda.

### Vertex shader (trecho essencial)

```glsl
uniform float uTime;
uniform float uAmp;
uniform float uPulse;
varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;

// snoise(vec3) — Simplex noise 3D de Ian McEwan / Stefan Gustavson (Ashima Arts, MIT)
// Código completo em exemplos/awwwards-3d-lab/app.js (const VERT)

float fbm(vec3 p) {
  return snoise(p) * 0.62 + snoise(p * 2.07 + 7.1) * 0.27 + snoise(p * 4.13 - 3.3) * 0.11;
}

float displace(vec3 p) {
  float breathe = fbm(p * 1.15 + vec3(0.0, uTime * 0.24, uTime * 0.06));
  float pulse = uPulse * 0.28 * exp(-dot(p, p) * 0.75);   // gaussiana: centro forte, borda fraca
  return breathe * (0.25 + uAmp * 0.16) + pulse;
}

void main() {
  vec3 n = normalize(normal);
  vec3 t = normalize(cross(n, abs(n.y) < 0.98 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
  vec3 b = normalize(cross(n, t));
  float e = 0.075;

  vec3 q0 = position + n * displace(position);
  vec3 q1 = position + t * e + n * displace(position + t * e);
  vec3 q2 = position + b * e + n * displace(position + b * e);

  vec3 nNew = normalize(cross(q1 - q0, q2 - q0));  // normal recalculada
  if (dot(nNew, n) < 0.0) nNew = -nNew;

  vec4 mv = modelViewMatrix * vec4(q0, 1.0);
  vNormal = normalize(normalMatrix * nNew);
  vView = -mv.xyz;
  vNoise = displace(position);
  gl_Position = projectionMatrix * mv;
}
```

### Fragment shader (trecho essencial)

```glsl
uniform vec3 uAccent;   // laranja fusão
uniform vec3 uBone;     // osso (luz)
uniform vec3 uInk;      // tinta (sombra)
varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(vView);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = pow(1.0 - ndv, 2.6);

  vec3 L1 = normalize(vec3(0.55, 0.85, 0.65));   // luz-chave
  vec3 L2 = normalize(vec3(-0.8, -0.35, 0.35));  // luz de recorte
  float d1 = max(dot(N, L1), 0.0);
  float d2 = max(dot(N, L2), 0.0);
  vec3 H = normalize(L1 + V);
  float spec = pow(max(dot(N, H), 0.0), 56.0);

  // veios de magma: tinta escura -> acento onde o ruído sobe
  vec3 base = mix(uInk * 0.5, uAccent, smoothstep(0.02, 0.46, vNoise));
  vec3 col = base * (0.22 + d1 * 0.95) + uAccent * d2 * 0.34;
  col += uBone * spec * 0.5;

  col = mix(col, uAccent, fres * 0.8);        // borda incandescente
  col += uBone * pow(fres, 4.0) * 0.4;         // brilho ósseo no limite

  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
```

### Por que funciona (e como ajustar)

| Parâmetro | Efeito | Ajuste |
|---|---|---|
| `smoothstep(0.02, 0.46, vNoise)` | Quanto de laranja vs. tinta | Limiares menores = mais laranja; maiores = mais escuro com veios |
| `fres * 0.8` | Intensidade da borda | 0.4–1.0; acima de 1.0 estoura |
| `pow(1 - ndv, 2.6)` | Espessura da borda | Expoente maior = borda mais fina |
| 3 oitavas de FBM | Nível de detalhe | 2 no mobile, 3–4 no desktop; cada oitava custa |
| `detail` da geometria (44) | Suavidade do relevo | 32–48; acima de 64 o custo sobe sem ganho visível |
| `uAmp` | “Energia” pelo ponteiro | Some ao `uTime` e à amplitude; decai quando o ponteiro para |

---

## 3. Fresnel: o efeito “borda de vidro/energia”

```glsl
float fresnel(vec3 N, vec3 V, float power) {
  return pow(1.0 - clamp(dot(N, V), 0.0, 1.0), power);
}
// uso: vec3 col = mix(baseColor, rimColor, fresnel(N, V, 3.0) * strength);
```

Funciona em qualquer material: em `MeshStandardMaterial` use `onBeforeCompile` ou um `MeshPhysicalMaterial` com `iridescence`/`clearcoat`; em `ShaderMaterial`, direto. É o efeito mais barato para dar “acabamento caro” a qualquer silhueta.

---

## 4. Gradiente mesh / aurora (fundo de hero em tela cheia)

Plano em tela cheia + ruído FBM colorido com paleta restrita. Custo baixo, resultado premium.

```glsl
// vertex
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); } // já em clip space

// fragment
precision highp float;
uniform float uTime;
uniform vec3 uA; // tinta
uniform vec3 uB; // acento 1
uniform vec3 uC; // acento 2 (análogo)
varying vec2 vUv;

// Use snoise(vec3) do lab ou uma versão 2D mais barata:
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = rot * p * 2.02; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = vUv;
  float t = uTime * 0.06;
  float n = fbm(uv * 2.6 + vec2(t, -t * 0.6) + fbm(uv * 1.8 - t) * 0.9);
  float band = smoothstep(0.25, 0.85, n);
  vec3 col = mix(uA, uB, smoothstep(0.2, 0.7, band));
  col = mix(col, uC, smoothstep(0.6, 0.95, n) * 0.7);
  // vinheta para o texto respirar
  float vig = smoothstep(1.25, 0.25, length(uv - 0.5));
  col *= 0.35 + 0.65 * vig;
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
```

**Dica de direção de arte:** paleta restrita (tinta + 1 acento + 1 vizinho do acento), vinheta para o texto respirar, e **nunca** roxo-azul genérico de template. No `mesh`, use `depthTest: false, depthWrite: false` e coloque o plano como primeiro filho da cena (ou renderize em uma cena separada de fundo).

---

## 5. Dissolve / revelação por ruído (transição de imagem ou objeto)

```glsl
// fragment de um MeshBasicMaterial estendido (ou ShaderMaterial com textura)
uniform sampler2D uMap;
uniform float uProgress; // 0 = visível, 1 = dissolvido
varying vec2 vUv;
// + noise(vec2) da seção 4

void main() {
  vec4 tex = texture2D(uMap, vUv);
  float n = noise(vUv * 9.0) * 0.65 + noise(vUv * 23.0) * 0.35;
  float edge = smoothstep(uProgress - 0.08, uProgress, n);      // máscara
  vec3 glow = vec3(1.0, 0.45, 0.15) * smoothstep(uProgress - 0.14, uProgress - 0.04, n) * (1.0 - edge);
  gl_FragColor = vec4(tex.rgb + glow * 1.6, tex.a * (1.0 - edge));
  #include <colorspace_fragment>
}
```

Anime `uProgress` de 0 → 1 com GSAP/ScrollTrigger. O mesmo truque serve para revelar textos, trocar imagens em hover ou “desmaterializar” um objeto ao sair de cena.

---

## 6. Distorção de imagem no hover (plano com textura)

```glsl
// vertex
uniform float uHover;   // 0..1 (mola no JS)
uniform vec2 uMouse;    // 0..1 dentro do plano
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 p = position;
  float d = distance(uv, uMouse);
  p.z += uHover * 0.35 * smoothstep(0.55, 0.0, d); // “levanta” perto do ponteiro
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}

// fragment
uniform sampler2D uMap;
uniform float uHover;
uniform vec2 uMouse;
varying vec2 vUv;
void main() {
  vec2 dir = vUv - uMouse;
  float d = length(dir);
  vec2 uv = vUv + dir * uHover * 0.06 * smoothstep(0.6, 0.0, d); // lente de aumento
  uv += vec2(sin(uv.y * 28.0), cos(uv.x * 24.0)) * 0.004 * uHover; // ondulação sutil
  vec4 tex = texture2D(uMap, uv);
  // fallback de borda para o deslocamento não puxar preto
  vec4 base = texture2D(uMap, vUv);
  float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
  gl_FragColor = mix(base, tex, inside);
  #include <colorspace_fragment>
}
```

No JS, anime `uHover` com mola (`state.h += (target - state.h) * 0.1`) para dar peso; `uMouse` em coordenadas 0..1 do plano. Para galerias, um único canvas + `Raycaster` ou um plano por item (instancing) funcionam; para 6–12 imagens, planos separados são mais simples.

---

## 7. Halftone / dithering (textura gráfica)

```glsl
// halftone de luminância: pontos maiores onde a imagem é clara
uniform sampler2D uMap;
uniform float uScale;   // ex.: 90.0
varying vec2 vUv;
void main() {
  vec3 c = texture2D(uMap, vUv).rgb;
  float lum = dot(c, vec3(0.299, 0.587, 0.114));
  vec2 grid = vUv * uScale;
  vec2 cell = fract(grid) - 0.5;
  float r = mix(0.5, 0.05, smoothstep(0.0, 1.0, lum)); // claro = ponto grande
  float dotMask = 1.0 - smoothstep(r - 0.06, r, length(cell));
  vec3 col = mix(vec3(0.03, 0.03, 0.04), vec3(0.94, 0.92, 0.88), dotMask);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
```

Variações: aplicar a textura como tela (`screen`) sobre a imagem original; usar `uTime` para pulsar `r`; trocar o grid por Bayer 4×4 para dithering clássico.

---

## 8. Noise: qual usar

| Ruído | Dimensão | Quando | Observação |
|---|---|---|---|
| **Simplex 3D** (Ashima) | 3D | Displacement de malha, câmera orgânica, terreno | `snoise(vec3)` — o mais usado; ~60 linhas de GLSL |
| **Value/gradient 2D** (hash) | 2D | Fundos, dissolves, padrões em tela cheia | Mais barato; ótimo com FBM de 3–4 oitavas |
| **Curl noise** | 3D | Fluxos, fumaça, partículas | Derivadas do potencial; direção sem divergência |
| **Worley/cellular** | 2D/3D | Pedras, água, células, crateras | Distância ao ponto mais próximo da célula |
| **FBM** | qualquer | Soma de oitavas (detalhe em várias escalas) | 3–4 oitavas é o ponto doce; 6+ só em telas pequenas |

**Regra de ouro:** ruído é caro por pixel. Use FBM no **vertex shader** (poucos vértices) ou em resolução reduzida; no fragment em tela cheia, limite a 3–4 oitavas e considere renderizar o fundo em um render target de meia resolução.

---

## 9. Performance e depuração de shaders

| Sintoma | Causa provável | Solução |
|---|---|---|
| Tela preta e erro no console | Erro de compilação (tipo, `;`, nome) | Leia o log do Three (`THREE.WebGLProgram: Shader Error`), compare com o shader de referência |
| Objeto some ao sair do centro | Frustum culling com displacement | `mesh.frustumCulled = false` |
| Luz “errada” após displacement | Normal antiga | Recalcule com vizinhos (seção 2) |
| Cores lavadas / escuras | Color space | `#include <colorspace_fragment>` no fim; texturas de cor em sRGB |
| FPS baixo no celular | FBM em tela cheia, DPR alto, MSAA + post | Reduza oitavas, DPR 1.5, desligue post no mobile, renderize fundo em meia resolução |
| Compilação longa (freeze no 1º frame) | Muitas variantes de material | `renderer.compile(scene, camera)` antes de revelar; loader cobre a compilação |
| Shader funciona em WebGL2 e não em WebGL1 | `texture()`/`out` (GLSL3) | Em `ShaderMaterial` padrão use GLSL1 (`texture2D`, `gl_FragColor`) |
| Borda “serrilhada” | Sem antialias / DPR baixo | Ligue `antialias` ou use FXAA/SMAA; não desligue os dois |

### Debug rápido

- Substitua o retorno por `vec3(normalize(vNormal))` ou `vec3(vNoise)` para visualizar dados.
- `gl_FragColor = vec4(vec3(fres), 1.0)` para calibrar o Fresnel.
- `renderer.info.render` (calls, triangles) e `renderer.info.memory` (geometries, textures) no console.
- No Chrome DevTools → Rendering → FPS meter + Paint flashing; no Safari use o Web Inspector.

---

## 10. Fontes para estudar shaders

- **The Book of Shaders** (Patricio Gonzalez Vivo & Jen Lowe) — livro gratuito, base matemática e receitas.
- **Shadertoy** — milhares de shaders com código; estude a estrutura, não copie cegamente.
- **Ashima Arts / Stefan Gustavson** — implementações de simplex noise (MIT), usadas no lab.
- **Codrops** — tutoriais de shaders animados com GSAP (ripples, reveals, blur dinâmico).
- **Three.js examples** (`webgl_shader`, `webgl_shader_lava`, `webgl_gpgpu_*`) — referência oficial.
- **Repos com tópico `glsl`, `shaders`, `fragment-shader`** no catálogo GitHub deste acervo.

---

*Próximo: [`05-scroll-motion.md`](05-scroll-motion.md) — a coreografia entre scroll, câmera e DOM.*
