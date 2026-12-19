# Manual rápido para agentes (IA / devs)

> Leia isto primeiro. Objetivo: você entender o kit em 2 minutos e entregar sem quebrar nada.

## O que é este repo
Kit interno da Menocare para criar sites/UI com animação de qualidade. Contém:
- **componentes prontos** (React Bits) para copiar,
- **skills/guias** (GSAP, motion, unslop, img2threejs) para decidir *como* animar,
- **demos** para copiar padrão real.

Não é um pacote npm para publicar. É um **arsenal para copiar/colar com critério**.

## Mapa rápido
- `react-bits/<variante>/<Categoria>/<Componente>/` -> código-fonte do componente.
- `starter-demos/menocare-site/` -> landing real (Silk + DodgeField).
- `starter-demos/particle-rays-demo/` -> demo com ParticleRays/NeonGlyphs + GSAP.
- `gsap-skills/skills/` -> regras de GSAP/ScrollTrigger/React.
- `motion-design-skill/skills/` -> regras de timing/easing/camadas.
- `unslop/skills/unslop/` -> como tirar cara genérica de UI.
- `img2threejs/` -> fluxo imagem -> 3D procedural (quando necessário).

## Como escolher a variante do React Bits
| Situação do projeto | Use |
|---|---|
| React sem Tailwind/shadcn (Vite simples) | `js-css` |
| React + TypeScript sem Tailwind | `ts-css` |
| React + Tailwind | `js-tailwind` |
| React + TS + Tailwind | `ts-tailwind` |

Se o projeto **não** tem shadcn/Tailwind configurado, não use o comando `shadcn add`; **copie a pasta JS+CSS** manualmente.

## Receita de implementação (sempre)
1. **Entenda o pedido**: onde entra, objetivo, restrição de marca, mobile.
2. **Defina 1 herói**: 1 efeito principal (fundo OU micro OU texto). Não empilhe.
3. **Escolha componente** (ver tabela abaixo).
4. **Copie** a pasta do componente para `src/components/<Nome>/`.
5. **Ajuste imports** e instale dependências que o componente usa.
6. **Integre com acessibilidade** (reduced-motion) e sem quebrar CTA/navegação.
7. **Valide**: build + desktop + mobile + `prefers-reduced-motion`.

## Qual componente usar
| Preciso de... | Olhe em | Exemplos |
|---|---|---|
| Fundo de hero sutil | `react-bits/*/Backgrounds/` | Silk, Aurora, DarkVeil, ParticleRays |
| Microinteração divertida | `react-bits/*/Micro/` | DodgeField, Bobble, TiltedPill |
| Texto com impacto | `react-bits/*/TextAnimations/` | SplitText, BlurText, DecryptedText |
| Card/galeria/nav | `react-bits/*/Components/` | TiltedCard, SpotlightCard, Dock |
| Efeito de cursor/scroll | `react-bits/*/Animations/` | ClickSpark, Magnet, PixelTrail |

## Padrões obrigatórios
- **Reduced motion**: `window.matchMedia('(prefers-reduced-motion: reduce)')` -> pausar/remover animação decorativa.
- **GSAP**: preferir `timeline`; usar `x/y/scale/rotation/autoAlpha`; ScrollTrigger no tween/timeline de topo; no React limpar com `useGSAP`/`gsap.context()` + `revert()`.
- **Timing**: hover <100ms, press <150ms; entrada desacelera, saída acelera.
- **Hierarquia**: 1 elemento herói; secundários apoiam.
- **Não quebrar**: CTA, formulário, navegação e leitura continuam estáveis.
- **Performance**: animar `transform/opacity`; evitar layout thrash.

## Estrutura de um componente React Bits
```text
Componente/
  Componente.jsx   (ou .tsx)
  Componente.css   (quando a variante usa CSS)
```
Alguns dependem de libs externas (ex.: `gsap`, `three`, `ogl`, `motion`). Verifique os imports do arquivo e instale o que faltar.

## Fluxos por tipo de pedido

### "Quero um site animado"
1. Defina personalidade (Premium/Playful/Corporate/Energetic).
2. 1 background sutil no hero (baixo contraste atrás de texto).
3. 1-2 microinterações pontuais.
4. Sequência com timeline/ScrollTrigger.
5. QA desktop/mobile/reduced-motion.

### "Quero deslopp/arrumar UI feia"
Use `unslop/skills/unslop/SKILL.md`. Ordem: espaçamento -> cor -> ícones -> texto -> tipografia -> layout -> detalhes -> visual -> motion.

### "Quero 3D fiel a uma imagem"
Use `img2threejs/`. Fluxo: analisar imagem -> escrever spec -> construir por passes (blockout->detalhe->otimização) -> comparar render vs referência. Lado oculto = hipótese, não certeza.

## O que NÃO fazer
- Não empilhar 5 efeitos competindo no mesmo bloco.
- Não animar layout caro quando `transform/opacity` resolve.
- Não ignorar `prefers-reduced-motion`.
- Não cobrir texto/CTA com fundo barulhento.
- Não commitar `node_modules/`, `dist/`, `.env` ou segredos.
- Não redistribuir os componentes React Bits como pacote/produto (Commons Clause).

## Checklist de entrega
- [ ] Build passa
- [ ] Desktop ok
- [ ] Mobile ok
- [ ] `prefers-reduced-motion` ok
- [ ] CTA/navegação/form funcionam
- [ ] Só 1 herói de animação por seção principal
- [ ] Dependências novas listadas

## Onde olhar primeiro (cola)
- Preciso de fundo bonito: `react-bits/js-css/Backgrounds/Silk/`
- Preciso de interação leve: `react-bits/js-css/Micro/DodgeField/`
- Preciso de referência real: `starter-demos/menocare-site/src/`
- Preciso de regra de motion: `motion-design-skill/`
- Preciso de regra de GSAP: `gsap-skills/`
