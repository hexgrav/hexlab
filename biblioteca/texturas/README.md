# Texturas (biblioteca)

Acervo de texturas PBR prontas para usar em cenas Three.js, com licença livre (CC0).

## O que tem aqui

| Pasta | Textura | Mapas (1k, JPG) | Licença |
|---|---|---|---|
| `polyhaven/dark_rock_02/` | Rocha escura | `diff`, `nor` (OpenGL), `rough` | CC0 |
| `polyhaven/rock_face/` | Face de rocha | `diff`, `nor` (OpenGL), `rough` | CC0 |

Origem: [Poly Haven](https://polyhaven.com/) (API pública `api.polyhaven.com`). CC0 = uso livre, inclusive comercial, sem atribuição obrigatória.

## Repos/fontes para ter textura sempre à mão

- **Poly Haven** (CC0, texturas + HDRI + modelos): https://polyhaven.com/textures
- **ambientCG** (CC0, PBR): https://ambientcg.com/
- **KhronosGroup/glTF-Sample-Assets** (modelos + texturas de exemplo): https://github.com/KhronosGroup/glTF-Sample-Assets
- **mrdoob/three.js** (`examples/textures`, muitas texturas de teste): https://github.com/mrdoob/three.js/tree/dev/examples/textures
- **three.js 材质文档** (map, normalMap, roughnessMap): https://threejs.org/docs/#api/en/materials/MeshStandardMaterial

## Como usar (Three.js)

```js
const loader = new THREE.TextureLoader()
const diff = loader.load('/textures/rock_face_diff_1k.jpg')
diff.colorSpace = THREE.SRGBColorSpace
const nor = loader.load('/textures/rock_face_nor_1k.jpg')
const rough = loader.load('/textures/rock_face_rough_1k.jpg')
;[diff, nor, rough].forEach(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2) })

const mat = new THREE.MeshStandardMaterial({
  map: diff, normalMap: nor, roughnessMap: rough,
  color: 0xd9d6d4, roughness: 1, metalness: 0.03,
  normalScale: new THREE.Vector2(0.9, 0.9),
})
```

Dicas: textura `diff` em `SRGBColorSpace`; `nor`/`rough` em linear; ajuste `repeat` e `normalScale`; para cena escura use luz principal fria + luz pontual vermelha no centro para o contorno.

## Exemplo aplicado

`hexgrave-one-thread/public/textures/` usa `rock_face` nas pedras 3D do hero (cópia local para o Vite servir).
