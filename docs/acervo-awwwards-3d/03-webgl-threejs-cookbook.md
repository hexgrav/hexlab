# 03 — Cookbook WebGL & Three.js (do zero ao herói)

> Acervo Awwwards 3D · `CRIADOR HEX E VETOR` · menocare-ui-kit
> Versão estudada: **Three.js r187** (build `three.module.js` + `three.core.js`), React 19, R3F 9, drei 10.

Este cookbook cobre o caminho mais usado pelos premiados: **Three.js puro** (ou R3F) para um objeto herói,
com shader próprio, leve o suficiente para rodar bem no celular. Todas as receitas são autocontidas.

---

## 1. Qual engine usar?

| Engine | Quando escolher | Prós | Contras |
|---|---|---|---|
| **Three.js puro** | 1–3 objetos, shader autoral, controle total | Leve, sem magia, fácil de otimizar, importmap sem bundler | Você monta loop, resize, dispose |
| **React Three Fiber (R3F) + drei** | Projeto React com várias cenas/estados | Declarativo, ecossistema drei, `useFrame`, `View`, `ScrollControls` | Bundle maior; exige entender reconciliação e `useMemo` |
| **OGL** | Fundos 2D/shader em tela cheia, mínimo de bytes | ~30 kB, sintaxe enxuta | Menos recursos prontos (sem loader glTF embutido) |
| **Curtains.js** | Distorção de imagens/DOM em WebGL | Integra com HTML existente | Não é engine 3D completa |
| **PixiJS** | 2D rico, filtros, sprites, jogos 2D | Performance 2D excelente | Não é 3D |
| **Babylon.js** | Jogos, cenas grandes, editor visual | Completo, forte em WebXR/física | Curva e bundle maiores |
| **PlayCanvas** | Projetos colaborativos/jogos | Editor no navegador | Overhead para landing page |
| **Spline** | Protótipo 3D sem código / cena exportada | Rápido para designers | Runtime próprio, menos controle de shader, peso |
| **CSS 3D + SVG** | “3D” leve, tipografia, cartões | Zero WebGL, acessível, barato | Sem iluminação/reflexo real |

**Regra Menocare:** use 3D quando ele **conta a história** (produto, matéria, metáfora do conceito). Se um vídeo, SVG animado ou CSS resolver com 90% do impacto e 10% do peso, use o mais leve.

---

## 2. Setup mínimo (Three.js puro, sem bundler)

`index.html`:

```html
<script type="importmap">
  { "imports": { "three": "./vendor/three.module.js" } }
</script>
<script type="module" src="./app.js"></script>
```

> O `three.module.js` importa `./three.core.js` por caminho relativo — copie os dois arquivos juntos para `vendor/`.

`app.js`:

```js
import * as THREE from 'three';

const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75)); // nunca DPR 3 em tela cheia
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
camera.position.set(0, 0, 6);

// ... cena ...

function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(canvas);
resize();

renderer.setAnimationLoop(() => renderer.render(scene, camera)); // ou rAF próprio com pausa
```

### Opções do renderer que importam

| Opção | Efeito | Dica |
|---|---|---|
| `antialias: true` | MSAA | Desligue se usar post-processing com FXAA/SMAA ou em mobile fraco |
| `alpha: true` | Fundo transparente | Deixe o fundo da página aparecer atrás da cena |
| `powerPreference: 'high-performance'` | Pede GPU dedicada | Útil em notebooks com duas GPUs |
| `preserveDrawingBuffer` | Mantém o buffer para `toDataURL` | Só ligue se precisar de screenshot via canvas |
| `renderer.toneMapping = THREE.ACESFilmicToneMapping` | Mapeamento de tons cinematográfico | Combine com `toneMappingExposure` 0.8–1.2 |

**Cores:** desde o r152 a gestão de cor é automática. Texturas de cor (`map`, `emissiveMap`) precisam de `texture.colorSpace = THREE.SRGBColorSpace`; mapas de dados (normal, roughness, metalness, AO) ficam no padrão linear.

---

## 3. Câmera e composição

- **FOV 30–40** para “produto/escultura”: menos distorção de perspectiva, ar de cinema. FOV 60–75 para sensação de imersão/velocidade.
- **Regra dos terços no hero:** o objeto ocupa ~40–55% da largura e fica deslocado para o lado oposto ao texto. No mobile, sobe e centraliza (`layout()` no lab).
- **Órbita por estado:** nunca altere `camera.position` direto em vários lugares; guarde um objeto `state = { camZ, objX, objY }`, anime o estado com GSAP e aplique no loop (`camera.position.z = state.camZ`). Isso evita brigas entre pointer, scroll e resize.
- **Look-at barato:** para objetos centrados, `camera.lookAt(0, 0, 0)` a cada frame é suficiente.

```js
const state = { camZ: 6.4, objX: 1.3, objY: 0.1, tx: 0, ty: 0, amp: 0, pulse: 0 };

function frame(dt) {
  // mola do ponteiro
  state.tx += (state.px - state.tx) * 0.06;
  state.ty += (state.py - state.ty) * 0.06;
  matter.position.set(state.objX + state.tx * 0.14, state.objY - state.ty * 0.1, 0);
  world.rotation.y += dt * 0.11 + state.tx * 0.002;
  camera.position.z = state.camZ;
  camera.lookAt(0, 0, 0);
}
```

---

## 4. Materiais: qual usar quando

| Material | Aparência | Custo | Quando |
|---|---|---|---|
| `MeshBasicMaterial` | Cor chapada, sem luz | Mínimo | Partículas, fundos, placeholders |
| `MeshStandardMaterial` (PBR) | Metal/rugosidade fisicamente corretos | Médio | Produto com texturas PBR + environment map |
| `MeshPhysicalMaterial` | Vidro, clearcoat, transmissão, sheen, iridescência | Alto | Joias, vidro, carros, plásticos premium |
| `MeshNormalMaterial` | Normais coloridas | Baixo | Debug e efeitos gráficos |
| `MeshToonMaterial` | Faixas de luz (cartoon) | Baixo | Ilustração/estilizado |
| `ShaderMaterial` | 100% autoral (GLSL) | Depende do shader | Objeto herói, efeitos únicos, distorções |
| `PointsMaterial` / `Points` + shader | Poeira, estrelas, pixels | Baixo | Profundidade de campo barata |
| `Line2`/`LineMaterial` (addons) | Linhas grossas | Baixo | Wireframes, órbitas, desenhos |

### PBR com textura real (CC0 do kit)

```js
import * as THREE from 'three';

const loader = new THREE.TextureLoader();
const map = loader.load('/textures/rock_face_diff_1k.jpg');
map.colorSpace = THREE.SRGBColorSpace;
const normalMap = loader.load('/textures/rock_face_nor_1k.jpg');
const roughnessMap = loader.load('/textures/rock_face_rough_1k.jpg');

const rock = new THREE.Mesh(
  new THREE.IcosahedronGeometry(1.3, 24),
  new THREE.MeshStandardMaterial({ map, normalMap, roughnessMap, roughness: 1, metalness: 0.05 })
);
```

> Texturas prontas em [`biblioteca/texturas/`](../../biblioteca/texturas/README.md) (Poly Haven, CC0). Para PBR convincente, **environment map** importa mais que a luz pontual: use `RoomEnvironment` + `PMREMGenerator` ou um HDRI.

```js
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
```

---

## 5. Instancing: milhares de objetos em 1 draw call

`InstancedMesh` desenha **a mesma geometria + mesmo material** N vezes com matrizes diferentes. `BatchedMesh` (r160+) permite **geometrias diferentes** no mesmo material, também em 1 draw call — foi o que o case *KODE Immersive* usou para reduzir 40–50 draw calls para 1.

```js
// InstancedMesh: 2.000 cristais
const COUNT = 2000;
const mesh = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.08, 0), material, COUNT);
const dummy = new THREE.Object3D();
for (let i = 0; i < COUNT; i++) {
  dummy.position.set(Math.random() * 20 - 10, Math.random() * 8 - 4, Math.random() * 20 - 10);
  dummy.rotation.set(Math.random() * 6.28, Math.random() * 6.28, 0);
  dummy.scale.setScalar(0.4 + Math.random());
  dummy.updateMatrix();
  mesh.setMatrixAt(i, dummy.matrix);
}
mesh.instanceMatrix.needsUpdate = true;
scene.add(mesh);
```

```js
// BatchedMesh: geometrias diferentes, mesmo material (three/addons não precisa; é core)
const batched = new THREE.BatchedMesh(10, 5000, 10000, material);
const boxId = batched.addGeometry(new THREE.BoxGeometry(1, 1, 1));
const sphereId = batched.addGeometry(new THREE.SphereGeometry(1, 12, 12));
const i1 = batched.addInstance(boxId);
const i2 = batched.addInstance(sphereId);
batched.setMatrixAt(i1, boxMatrix);
batched.setMatrixAt(i2, sphereMatrix);
scene.add(batched);
```

**Quando usar:**
- Muitos objetos iguais (partículas grandes, blocos, árvores, poeira, tipografia 3D) → `InstancedMesh`.
- Muitos objetos diferentes com o mesmo material (cenário modular, cidade, arquitetura) → `BatchedMesh`.
- Dezenas de milhares de pontos minúsculos → `Points` + shader (mais barato que instancing de esferas).

---

## 6. Partículas e poeira orbital

```js
const COUNT = 900;
const positions = new Float32Array(COUNT * 3);
for (let i = 0; i < COUNT; i++) {
  const r = 2.15 + Math.random() * 3.4;
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);
  positions.set([r * Math.sin(phi) * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta) * 0.72, r * Math.cos(phi)], i * 3);
}
const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const dust = new THREE.Points(geo, new THREE.PointsMaterial({
  color: '#efeae0', size: 0.022, sizeAttenuation: true, transparent: true, opacity: 0.55, depthWrite: false,
}));
```

Para partículas animadas na GPU (50k–500k), o caminho é **GPGPU**: `GPUComputationRenderer` (addon `three/addons/misc/GPUComputationRenderer.js`) ou um `WebGLRenderTarget` com textura de posições/velocidades atualizada por um shader de simulação. Para menos de ~5 mil partículas, animar no vertex shader com ruído é mais simples e quase sempre suficiente.

---

## 7. Post-processing com moderação

```js
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(w, h), 0.35, 0.6, 0.85); // strength, radius, threshold
composer.addPass(bloom);
composer.addPass(new OutputPass()); // tone mapping + color space no fim
// no loop: composer.render();
```

| Efeito | Pass | Quando vale | Cuidado |
|---|---|---|---|
| Bloom | `UnrealBloomPass` | Objeto emissivo, magma, neon contido | Threshold alto para não “lavar” o texto |
| Depth of Field | `BokehPass` | Produto com fundo desfocado | Caro; considere desfoque via CSS/poster |
| Film grain / noise | shader próprio ou `FilmPass` | Textura cinematográfica | Prefira grão em CSS/SVG por cima do canvas (custo zero na GPU) |
| Chromatic aberration | `RGBShiftShader` | Glitch pontual | Só em transição/erro; nunca permanente |
| FXAA/SMAA | `FXAAShader`/`SMAAPass` | Quando desliga `antialias` | Custo de resolução |

**Regra:** 1 efeito de post por cena, no máximo. No lab, preferimos **zero** post-processing: Fresnel + especular no shader + grão em CSS entregam o clima com custo mínimo.

---

## 8. R3F + drei (React)

```jsx
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, MeshTransmissionMaterial, ContactShadows, Preload } from '@react-three/drei';
import { useRef } from 'react';

function Gem() {
  const ref = useRef();
  useFrame((state, delta) => { ref.current.rotation.y += delta * 0.25; });
  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[1.2, 24]} />
        <MeshTransmissionMaterial thickness={0.6} roughness={0.08} chromaticAberration={0.03} samples={4} />
      </mesh>
    </Float>
  );
}

export default function Hero() {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ fov: 34, position: [0, 0, 6] }} gl={{ antialias: true, alpha: true }}>
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={4} position={[3, 3, 3]} scale={[6, 2, 1]} />
      </Environment>
      <Gem />
      <ContactShadows position={[0, -1.8, 0]} opacity={0.5} blur={2.4} />
      <Preload all />
    </Canvas>
  );
}
```

- `<Canvas dpr={[1, 1.75]}>` limita o DPR; `<Canvas frameloop="demand">` só renderiza quando algo muda (ótimo para cenas com scroll).
- `<View>` permite várias cenas na mesma página com **um** canvas; `ScrollControls` + `useScroll` fazem scroll 3D sem GSAP; com GSAP, prefira controlar um estado fora do R3F e ler no `useFrame`.
- Sempre `useMemo` para geometrias/materiais e `dispose` no unmount (R3F já faz dispose do que foi declarado via JSX).

---

## 9. WebGPU + TSL (o próximo degrau)

O Three.js moderno traz `WebGPURenderer` com fallback automático para WebGL 2 e **TSL (Three Shading Language)**: você escreve o shader em JavaScript (nós), e o build compila para WGSL (WebGPU) ou GLSL (WebGL).

```js
import * as THREE from 'three/webgpu';
import { color, mix, normalView, positionLocal, sin, time, uniform } from 'three/tsl';

const material = new THREE.MeshBasicNodeMaterial();
const rim = normalView.dot(positionLocal).abs().oneMinus().pow(2.5);
material.colorNode = mix(color('#07070a'), color('#ff5a1f'), rim.mul(0.8).add(sin(time.mul(0.8)).mul(0.1)));
const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.3, 32), material);
```

**Quando migrar:** quando precisar de compute shaders (simulações de partículas grandes, física em GPU), `storage` buffers ou mais performance em cenas densas. **Quando não migrar:** landing pages e heróis simples — WebGL 2 tem suporte universal e o ganho não compensa o risco. Verifique suporte a WebGPU do público antes.

---

## 10. Receitas rápidas de cena

| Quero… | Receita |
|---|---|
| Fundo vivo sem objeto | Plano em tela cheia (`PlaneGeometry(2,2)`) com `ShaderMaterial` e `depthTest: false`; ou componente React Bits de `Backgrounds/` |
| Letra 3D / logo extrudado | `TextGeometry` (addon `three/addons/geometries/TextGeometry.js`) + `FontLoader` com `typeface.json`; ou `ExtrudeGeometry` de um SVG (`SVGLoader`) |
| Imagem que distorce no hover | Plano com textura + shader de deslocamento (ver [`04-shaders-glsl.md`](04-shaders-glsl.md) §7) + raycast ou coordenadas do mouse no DOM |
| Produto girando no scroll | Estado `{ rotY }` animado por ScrollTrigger (`scrub: 1`) e aplicado em `mesh.rotation.y` |
| Cena que reage ao tema claro/escuro | Uniforms de cor (`uInk`, `uBone`, `uAccent`) atualizados via `gsap.to(uniforms.uAccent, { value: new THREE.Color(...) })` ou CSS vars lidas no JS |
| Brilho que segue o mouse | `pointermove` no card ajustando `--mx/--my` (CSS `radial-gradient`), sem custo de WebGL |
| Cena “viva” sem loop pesado | `frameloop="demand"` (R3F) ou render sob evento; para movimento contínuo, pause fora da tela |

---

## 11. Armadilhas de WebGL (aprendidas na prática)

1. **Sempre `try/catch` no `WebGLRenderer`** e verifique `renderer.getContext()`; em máquinas sem WebGL (ou bloqueado), mostre o pôster CSS.
2. **Context lost:** trate `canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); /* trocar para pôster */ })`.
3. **Loop fora da tela:** pare o `requestAnimationFrame` quando o herói sai do viewport (`IntersectionObserver`) ou a aba fica oculta (`visibilitychange`). Em headless/SwiftShader isso também evita timeouts.
4. **`frustumCulled = false`** em malhas com deslocamento no vertex shader (senão a malha some quando o bounding box “sai” da câmera).
5. **Normais após displacement:** se o vertex shader move a posição, a normal original fica errada; recalcule com dois vizinhos (tangente/bitangente) — ver shader no lab.
6. **Dispose:** ao desmontar (React), chame `geometry.dispose()`, `material.dispose()`, `texture.dispose()`, `renderer.dispose()`.
7. **`three/addons` sem bundler:** precisa de importmap com `"three/addons/": "./vendor/addons/"` (ou `three/examples/jsm/`); os addons importam `three`, então o importmap de `three` é obrigatório.
8. **Canvas e acessibilidade:** o canvas é decorativo → `aria-hidden="true"`; o conteúdo e o CTA ficam em HTML real por cima.
9. **`touch-action: pan-y`** no canvas para não bloquear o scroll vertical no celular.

---

## 12. Checklist de cena 3D “nível Awwwards”

- [ ] Existe um conceito que justifica o 3D (não é enfeite)
- [ ] 1 objeto/cena herói com material e luz cuidados
- [ ] Reage ao ponteiro com mola (não “cola” no mouse) e tem 1 interação-espetáculo
- [ ] Câmera/objeto guiados por estado + GSAP ScrollTrigger (scrub suave)
- [ ] Pausa fora da tela e em aba oculta; DPR limitado; pixel ratio mobile testado
- [ ] Pôster CSS por baixo; `try/catch` + `webglcontextlost`; fallback sem WebGL testado
- [ ] Reduced-motion renderiza 1 quadro estático (sem loop, sem scrub, sem pointer)
- [ ] Sem erros no console (inclui avisos de shader)
- [ ] Peso do vendor contabilizado (Three ~700 kB sem minificar; use build minificado/`three.module.min.js` se disponível, ou bundler)

---

*Próximo: [`04-shaders-glsl.md`](04-shaders-glsl.md) — os shaders explicados linha a linha.*
