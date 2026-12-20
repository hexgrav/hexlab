# Padrão Awwwards — playbook de estudo

Fonte de referência: https://www.awwwards.com/market/ (produtos/templates curados)
e as listas de premiação do mesmo site (Sites of the Day / Month / Year, Honors).

> Nota de método: são milhares de sites, muitos só fazem sentido rodando
> (WebGL, scroll e cursor). O estudo aqui é por **amostragem sistemática**
> dos vencedores e das categorias/técnologias mais premiadas, não site por site.
> Este arquivo deve ser atualizado a cada nova rodada de referências.
> Complemento prático: `docs/GALERIAS-ESTUDO.md` (Rebrand, Design Spells,
> CTA Gallery, Uncut, Dark.design, Minimal Gallery) com os 6 portões pré-build.

## O que separa um site premiado de um template bonito

1. **Um conceito, não um monte de efeitos**
   - Um site vencedor tem uma ideia central visual (um gesto, uma metáfora, um material) repetida com disciplina.
   - Efeito sem ligação com o conteúdo vira ruído e derruba a nota de criatividade.

2. **Tipografia é a interface**
   - Títulos enormes, hierarquia agressiva, mistura de fontes (display + texto ou serifada itálica de contraste).
   - Texto curto e forte. Copy longa mata o impacto visual.

3. **Motion é a assinatura**
   - Preloader curto com revelação coreografada.
   - Scroll suave (Lenis/Locomotive ou equivalente) + reveals em stagger.
   - Parallax e horizontal scroll usados como narrativa, não decoração.
   - Cur maturidade: easing bom, nada linear, nada pulando.

4. **Interação que recompensa curiosidade**
   - Cursor customizado ou magnetic buttons quando combinam com a marca.
   - Hover states que revelam camada extra (imagem, preview, brilho).
   - Cada clique/scroll entrega uma pequena recompensa visual.

5. **Visual imersivo com materialidade**
   - WebGL/shaders, 3D procedural ou vídeo/foto tratada como textura viva.
   - Texturas de grão, gradientes vivos e profundidade (camadas) em vez de fundo chapado.

6. **Conteúdo mínimo, confiança máxima**
   - Poucas seções, cada uma com um trabalho claro: impacto, prova, oferta, ação.
   - Prêmios avaliam design, usabilidade, criatividade e conteúdo: bonito que não comunica perde ponto.

7. **Detalhe de acabamento**
   - Espaçamentos generosos e consistentes, alinhamentos intencionais, microdetalhes (índices, labels mono, divisores).
   - Performance: animações em transform/opacity, lazy em efeitos pesados, fallback sem WebGL.

## Categorias e tecnologias mais premiadas (mapa do site)

- **Categorias:** Architecture, Fashion, E-Commerce, Design Agencies, Photography, Business & Corporate, Hotel/Restaurant, Experimental, Web & Interactive.
- **Tecnologias recorrentes:** GSAP, WebGL/GLSL, React/Next.js, Framer Motion, Lottie, Canvas, PixiJS, Locomotive Scroll.
- **Trending tags:** Portfolio, Animated Websites, Scrolling, One Page, Typography, Header Design, Microinteractions, Storytelling, Parallax, Video.

## Checklist antes de codar (usar junto do MANUAL-AGENTES.md)

- [ ] Conceito em 1 frase (o que a pessoa vai sentir/lembrar?)
- [ ] 1 elemento herói animado definido
- [ ] Paleta restrita (2-4 cores) e materiais/texturas escolhidos
- [ ] Tipografia: display + texto (+ mono/serif de contraste se couber)
- [ ] Mapa de scroll: o que se revela em cada seção e com qual easing
- [ ] Interação recompensa: cursor, hover, clique ou scroll (escolher 1-2)
- [ ] Copy curta, uma ideia por seção
- [ ] Performance: efeitos pesados com lazy/pausa fora da tela
- [ ] `prefers-reduced-motion` tratado
- [ ] Mobile revisado (o gesto continua funcionando sem mouse)

## Como reaproveitar no menocare-ui-kit

- Fundos e texturas vivas: `biblioteca/componentes/react-bits/js-css/Backgrounds/`
- Texto com presença: `TextAnimations/` (BlurText, SplitText, CircularText)
- Microinterações: `Micro/` (DodgeField, ClickSpark via Animations)
- Cards e galerias: `Components/` (TiltedCard, SpotlightCard, Stack)
- Regras de timing/easing: `biblioteca/skills/motion-design-skill/`
- Regras de GSAP/ScrollTrigger: `biblioteca/skills/gsap-skills/`
- Polimento final anti-genérico: `biblioteca/skills/unslop/`
- 3D por imagem quando o conceito pedir objeto real: `biblioteca/skills/img2threejs/`
