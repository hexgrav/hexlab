# Estrutura do kit (pastas dentro de pastas)

> Mapa resumido. A arvore atualizada, com texturas, referencias WebGL, novos docs e exemplos, esta em [`AGENTS.md`](../AGENTS.md).

```text
menocare-ui-kit/
|
|-- README.md                  <- vitrine animada + mapa rápido
|-- MANUAL-AGENTES.md          <- manual para agentes e devs
|-- .gitignore
|
|-- assets/                    <- imagens animadas do README (SVG)
|     |-- hero-animado.svg
|     |-- preview-fontes.svg
|     |-- preview-backgrounds.svg
|     |-- preview-animations.svg
|     |-- preview-components.svg
|     |-- preview-micro.svg
|     |-- preview-textanimations.svg
|
|-- docs/                      <- documentacao
|     |-- ESTRUTURA.md         <- este arquivo
|     |-- CATALOGO.md          <- lista dos 241 componentes
|     |-- FONTES-E-PREVIEW.md  <- fontes usadas + previews
|
|-- biblioteca/                <- o arsenal principal
|     |
|     |-- componentes/
|     |     `-- react-bits/
|     |           |-- js-css/          JSX + CSS
|     |           |-- ts-css/          TSX + CSS
|     |           |-- js-tailwind/     JSX + Tailwind
|     |           |-- ts-tailwind/     TSX + Tailwind
|     |           `-- LICENSE.md
|     |           (cada variante tem: Animations, Backgrounds,
|     |            Components, Micro, TextAnimations)
|     |
|     `-- skills/
|           |-- gsap-skills/         regras de GSAP/ScrollTrigger
|           |-- motion-design-skill/ timing, easing, camadas
|           |-- unslop/              tirar cara generica de UI
|           `-- img2threejs/         imagem -> 3D procedural
|
`-- exemplos/                  <- demos reais para copiar padrao
      |-- menocare-site/           landing Menocare (Silk + DodgeField)
      `-- particle-rays-demo/      laboratorio (ParticleRays + NeonGlyphs)
```

## Regras da arvore

- **biblioteca/componentes** = codigo para copiar para projetos.
- **biblioteca/skills** = guias/skills de como animar bem (leia antes de improvisar).
- **exemplos** = projetos funcionais; copie praticas, nao o projeto inteiro sem adaptar.
- **docs** = catalogo, fontes e previews.
- **assets** = imagens animadas usadas no README (nao sao codigo de app).

## Licencas (uma por fonte, mantidas na pasta de origem)

| Fonte | Pasta | Licenca |
|---|---|---|
| React Bits | `biblioteca/componentes/react-bits/` | MIT + Commons Clause |
| GSAP Skills | `biblioteca/skills/gsap-skills/` | MIT |
| Motion Design Skill | `biblioteca/skills/motion-design-skill/` | MIT |
| unslop | `biblioteca/skills/unslop/` | CC BY 4.0 (atribuicao a Damir Sokolovsky) |
| img2threejs | `biblioteca/skills/img2threejs/` | Apache-2.0 |
