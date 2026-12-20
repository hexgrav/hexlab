# Estudo dos 4 repos de skills — Jakub Krehel, MengTo, Elaya Design, Garden Skills

> Todos MIT (licenças copiadas para cada pasta em `biblioteca/skills/`).
> Cópias no kit: jakubkrehel (íntegra), elayadesign (íntegra),
> garden-skills (só `web-design-engineer`), mengto (curadoria web-design:
> só `SKILL.md`/`REFERENCES.md`, demos ficam no repo original).

## 1. jakubkrehel/skills — precisão de interface (17 skills)

Filosofia: **valores exatos, menos motion, prova antes de gosto.**
- `better-motion`: animar só o que é infrequente; saída mais curta que entrada;
  press `scale 0.96` em 150ms `ease-out`; duração segue o tamanho
  (tooltip 150ms, menu 250ms, modal 350-450ms); stagger 100ms só em entrada encenada;
  todo estado animado deixa sinal estático (cor/ícone/label).
- `better-ui`: raio externo = raio interno + padding; sombra para elevação,
  borda para estrutura; hover só atrás de `@media (hover: hover)`;
  ícone com `currentColor`, traço casado com o peso do texto (1.5px a 2.5px);
  `overscroll-behavior: contain` em overlays.
- `better-interface`: revisão única ranqueada (acessibilidade > layout > escrita >
  tipografia > cor > UI > motion) com gatilhos que são HIGH na hora:
  controle sem nome acessível, foco invisível, contraste falhando, estado só por cor,
  conteúdo cortado a 320px/200% zoom, ação destrutiva sem confirmação/undo.
  Correção mais barata primeiro: deletar, reutilizar, só então construir.
- Irmãs: `better-colors` (tokens semânticos + contraste medido), `better-typography`
  (escala, features, quebra), `better-layout`, `better-writing`, `better-accessibility`
  (WCAG 2.2), `build-design` (Figma/imagem → código com tokens do projeto),
  `state-machine`/`break` (testar todos os estados do componente), `viewport-audit`.

## 2. MengTo/Skills — execução visual extrema (304 skills)

Catálogo por área: web-design 117, 3d 51, game-development 49, video 12, ui 9 etc.
No kit, curadoria web-design. Destaques incorporados:
- `build-awwwards-quality-sites`: direção de arte escrita antes de codar
  (tese visual, focal do hero, hierarquia, sequência, narrativa de motion);
  **um só** motor de scroll suave (Lenis OU Locomotive) ligado ao ScrollTrigger;
  GSAP primário; Three.js só com propósito (profundidade/deslocamento/resposta),
  com teto de DPR, pausa fora de tela e poster estático;
  **honestidade de assets**: foto real para avatar, nada de depoimento falso,
  logo wall só com prova real, nada de blob genérico/glass em tudo/bento ornamental;
  nunca se declarar "premiado" sem evidência verificável.
- `cinematic-gsap-lenis-motion-system`, `gsap-scrolltrigger-storytelling`,
  `cinematic-scroll-storytelling`: coreografia de scroll por seção.
- `project-scan-ui` (robô que segue cursor e escaneia a interface),
  `beautiful-shadows`, `dark-glass-clean-layout`, `agency-grid-layout-minimal`,
  `editorial-portfolio-chapters`, `scroll-scrubbed-word-reveal`,
  `staggered-word-reveal`, `horizontal-scroll-scenes`, `pricing-page`,
  `product-proof-saas`, `operational-enterprise-ai`, `image-to-code`,
  `build-threejs-scroll-worlds`, `webgl-3d-object`.
- Resto do catálogo (jogos, 3D, vídeo): consultar upstream quando o projeto pedir.

## 3. elayadesign/ai-design-skills — landing que converte (2 skills)

- `landing-page-design`: **1 oferta → 1 público → 1 ação principal**.
  Acima da dobra obrigatório: headline (resultado + público), subheadline,
  CTA primário, 1 sinal de prova, visual do hero.
  Meio: problema→solução, benefícios com resultado, como funciona (3 passos), prova.
  Fundo: FAQ (6-12), reversão de risco, CTA final igual ao do topo.
  Copy: benefício primeiro, número específico ("4h → 15min", nunca "otimizar"),
  verbo + o que ganha, prova colada na afirmação que ela sustenta.
  Build por seção (hero → benefícios → como funciona → prova → FAQ → CTA final).
- Sistema visual estrito: escala tipográfica fechada (snap para degrau Tailwind,
  nunca valor arbitrário), 1 fonte por site, sem órfãs (`text-wrap: balance/pretty`),
  raio/espaço/motion por tokens em uma seção editável do arquivo.
- `figma-designer`: variáveis, text styles nomeados, auto layout, componentes com todos os estados.
- **Ajuste nosso:** as proibições absolutas dele (nunca Inter/itálico/serifa) viram
  padrão, não lei: marca pode pedir fonte editorial/serifada como contraste deliberado
  (ver Uncut em `GALERIAS-ESTUDO.md`) — o que não se abre mão é escala fechada + 1 fonte base.

## 4. ConardLi/garden-skills — engenheiro de design web (8 skills)

- `web-design-engineer` (no kit): verificar fatos antes de projetar;
  contexto na ordem: material do usuário/código > páginas existentes > referências > receita de estilo.
  **Asset > especificação**: logo e imagem real do produto mandam; cor hex sozinha não é marca;
  registrar tudo em `brand-spec.md` e referenciar arquivos, nunca redesenhar à mão.
  Antes de codar: **Design Read** curto + 5 dials (variação visual, intensidade de motion,
  densidade, dependência de asset, fidelidade à marca, 1-10) que realmente decidem layout/ritmo;
  declarar o sistema (paleta, tipo, espaçamento, raio, sombra, motion) e mostrar um **v0**
  esqueleto cedo para corrigir rota. Extensão/redesign-preserve/overhaul: menor mudança que resolve.
- Demais (fora do escopo de site, consultar upstream se pedir):
  `beautiful-article`, `motion-showreel`, `web-video-presentation`,
  `gpt-image-2`, `figure-studio`, `sound-studio`, `kb-retriever`.

## Como usar no próximo site (ordem prática)

1. **Garden:** Design Read + 5 dials + sistema declarado; asset real ou placeholder honesto.
2. **Elaya:** 1 oferta/1 ação; estrutura acima da dobra; copy com número e anti-risco.
3. **MengTo:** direção de arte em 1 bloco; 1 motor de scroll; GSAP; Three.js só se pagar o custo.
4. **Jakub:** valores exatos de motion/UI; revisão final pelos gatilhos HIGH.
5. Fechar com os 6 portões de `docs/GALERIAS-ESTUDO.md` e o checklist de `docs/AWWWARDS-PADRAO.md`.
