# 10 — QA: checklist de entrega e de premiação

> Acervo Awwwards 3D · `CRIADOR HEX E VETOR` · menocare-ui-kit

Use este checklist **antes de dizer “pronto”**. Marque com evidência (screenshot, log, medição), não com fé.

---

## 1. Build e execução

- [ ] `npm.cmd run build` termina com `✓ built` (ou equivalente no projeto)
- [ ] Preview responde `200` na porta combinada
- [ ] Zero erros no console (incluindo avisos de shader e erros de `requestAnimationFrame`)
- [ ] Zero requisições 404 (fontes, texturas, modelos, scripts)
- [ ] Nenhum segredo, `.env`, `node_modules/` ou `dist/` commitado

## 2. Visual (desktop 1440×900 e mobile 390×844)

- [ ] Screenshot real da primeira dobra em desktop e mobile, conferido visualmente
- [ ] Screenshots das seções principais (manifesto, prova/cartões, processo, CTA final)
- [ ] Sem overflow horizontal (`scrollWidth <= innerWidth`) em 1440, 1024, 768, 390 e 320 px
- [ ] Tipografia display carregada (fontes `loaded`), sem fallback feio/FOUC
- [ ] Sem palavra órfã, corte de descendente ou sobreposição ilegível
- [ ] Canvas 3D com dimensões corretas (`canvas.width × height`), sem esticar/achatar
- [ ] Objeto 3D enquadrado no mobile (não cobre título/CTA)
- [ ] Nav legível sobre todas as seções (fundo aplicado após scroll)

## 3. Interação e motion

- [ ] Loader some e o hero é revelado; não bloqueia se o JS falhar
- [ ] Título entra por máscara (SplitText) e permanece legível
- [ ] Scroll suave (Lenis) + ScrollTrigger sincronizados; sem tremor
- [ ] Scrub da câmera/objeto funciona ao rolar e não “pula” ao recarregar no meio
- [ ] Interação-espetáculo responde (toque na matéria → pulso; cards → brilho)
- [ ] Âncoras do menu e CTAs rolam até a seção certa
- [ ] Hover só em dispositivos com hover; `:active` com `scale(0.96)`
- [ ] Foco de teclado visível em todos os links/botões; skip link funciona
- [ ] Voltar ao topo funciona

## 4. Acessibilidade

- [ ] `prefers-reduced-motion: reduce` testado: sem loader, sem Lenis, sem scrub, sem loop; conteúdo completo e legível
- [ ] Página utilizável só com teclado (Tab/Shift+Tab/Enter/Esc)
- [ ] Canvas decorativo com `aria-hidden="true"`; conteúdo em HTML semântico
- [ ] Landmarks (`header`, `nav`, `main`, `footer`) e um único `h1`
- [ ] Contraste AA em texto e controles; foco não obscurecido pelo header
- [ ] Alvos de toque ≥ 44 px
- [ ] `prefers-reduced-motion` também desliga som/auto-scroll (se existirem)

## 5. Fallbacks e resiliência

- [ ] Sem WebGL (ou `initGL` falhando): pôster CSS visível, HUD indica o modo, página inteira funcional
- [ ] `webglcontextlost` tratado (troca para pôster, para o loop)
- [ ] Sem JS: conteúdo visível (loader não é overlay fixo em CSS puro)
- [ ] Aba oculta / hero fora da tela: loop 3D pausado
- [ ] `prefers-contrast: more` ou modo de alto contraste não quebra o layout

## 6. Performance

- [ ] DPR limitado (≤ 1.75 desktop, ≤ 1.5 mobile)
- [ ] Three.js/GLB carregados com lazy load / import dinâmico após a primeira dobra
- [ ] `renderer.info`: draw calls, triângulos, texturas dentro do orçamento ([`08-performance.md`](08-performance.md))
- [ ] Imagens AVIF/WebP com `width/height` e `loading="lazy"` fora da primeira dobra
- [ ] Fontes woff2 com preload apenas das usadas na primeira dobra
- [ ] Lighthouse mobile rodado e anotado (ou justificativa medida)
- [ ] Testado em celular real (ou emulação com throttling 4× CPU)

## 7. Conteúdo, marca e ética

- [ ] Bloco de direção de arte preenchido ([`06-direcao-arte-tipografia.md`](06-direcao-arte-tipografia.md))
- [ ] 1 herói por tela, 1 temperamento, 1 acento de cor, 1 botão primário por tela
- [ ] CTA com verbo + benefício + microcopy anti-risco
- [ ] Zero prova social/número/logo/avatar/depoimento inventado
- [ ] Copy revisada (sem clichê de IA, sem “clique aqui”, sem promessa vazia)
- [ ] Licenças de fontes, imagens, modelos, texturas e libs registradas
- [ ] Nada copiado de site de referência (código, texto, marca, layout)
- [ ] Créditos e assinatura (`CRIADOR HEX E VETOR`) quando o projeto for do acervo/kit

## 8. Git e entrega

- [ ] `git status` revisado; nada inesperado no commit
- [ ] Commit com mensagem clara; trailer `Co-authored-by: OpenBot <335604065+openbotgit[bot]@users.noreply.github.com>`
- [ ] `git push origin main` concluído (`main -> main`)
- [ ] Hash do commit e links de arquivos relatados ao solicitante
- [ ] Preview aberto na porta combinada (ou instrução de como abrir)
- [ ] O que ficou abaixo do padrão foi dito com clareza

---

## 9. Matriz de testes recomendada

| Teste | Desktop (Edge/Chrome) | Mobile (Android real) | iOS Safari (se possível) |
|---|---|---|---|
| Primeira dobra + screenshot | ✔ | ✔ | ✔ |
| Scroll até o fim + voltar | ✔ | ✔ | ✔ |
| Interação-espetáculo (clique/toque) | ✔ | ✔ | ✔ |
| Reduced motion | ✔ (DevTools) | ✔ (config. do sistema) | ✔ (Ajustes → Movimento) |
| Sem WebGL / pôster | ✔ (bloqueio) | — | — |
| Teclado | ✔ | — | — |
| 320 px de largura | ✔ (DevTools) | ✔ | ✔ |
| Aba em segundo plano (loop pausado) | ✔ | ✔ | ✔ |

## 10. Como o lab VETOR° foi verificado (evidência)

- **Ambiente:** Edge headless via CDP (`--use-angle=swiftshader --enable-unsafe-swiftshader`), viewport 1440×900 e 390×844 (mobile), `prefers-reduced-motion` emulado.
- **Desktop:** `glReady: true`, canvas `1440×900`, loader `none`, fonte Instrument Serif carregada, título 190 px, Lenis ativo, `scrollWidth === innerWidth === 1440`, pulso registrado (`pulse > 0.6`), câmera do hero alterada pelo scroll (`camZ` 6.4 → 8.8), nav com fundo após scroll, HUD `GLSL · ATIVO`.
- **Reduced-motion:** `glReady: true`, canvas `1440×900` (quadro único), loader `none`, Lenis ausente, título visível, HUD `GLSL · QUADRO FIXO`.
- **Mobile:** canvas `390×844`, `scrollWidth === innerWidth === 390`, título 68 px, CTA com 51 px de altura, links de nav ocultos.
- **Console:** `0` erros e `0` avisos.
- **Screenshots:** hero, pulso, manifesto, frentes, frentes com hover, processo, convite, reduced-motion, mobile hero/manifesto/frentes/convite.

> **Armadilha encontrada e corrigida no QA:** Lenis UMD + `gsap.min.js` global quebravam o loop (`this.animate.advance is not a function`). Solução: `lenis.mjs` como módulo ES. Detalhes em [`05-scroll-motion.md`](05-scroll-motion.md) §8.

---

*Voltar ao índice: [`README.md`](README.md).*
