# 01 — Como a Awwwards avalia (e o que isso muda no seu projeto)

> Acervo Awwwards 3D · `CRIADOR HEX E VETOR` · menocare-ui-kit

Entender a régua da banca evita a armadilha mais comum: gastar 80% do tempo no shader e 20% no resto.
A avaliação premia **experiência completa**, não uma demo técnica.

---

## 1. O sistema de avaliação oficial

A Awwwards pontua cada site inscrito em **quatro critérios com pesos diferentes**:

| Critério | Peso | O que a banca olha na prática |
|---|---|---|
| **Design** | **40%** | Direção de arte, composição, tipografia, cor, grid, uso de imagem/3D, coerência visual, detalhe |
| **Usabilidade** | **30%** | Navegação clara, hierarquia, leitura, performance percebida, responsividade, acessibilidade, funcionamento no mobile |
| **Criatividade** | **20%** | Originalidade do conceito, interação inesperada, narrativa, solução autoral (não template) |
| **Conteúdo** | **10%** | Copy, storytelling, qualidade e pertinência do material, ausência de placeholder |

### Como funciona a votação

- Depois de aprovado na triagem, o site vai para **pelo menos 18 jurados**.
- O sistema **elimina automaticamente as 3 notas mais distantes da média** (descarta extremos para cima e para baixo).
- A votação dura **5 dias**, mas um site com nota alta e pelo menos **10 usuários PRO** pode receber o **Site of the Day (SOTD)** antes do fim do período.
- **Honorable Mention (HM)** vai para sites com nota **6,5 ou mais** da banca. A nota do júri só fica visível se o site ganhar SOTD.
- A partir dos vencedores diários saem o **Site of the Month (SOTM)** e, no fim do ano, o **Site of the Year**; há ainda reconhecimentos como o **Developer Award**, que valoriza o time de desenvolvimento.

> Fonte: página oficial *Evaluation System* da Awwwards (awwwards.com/about-evaluation), consultada em 2026.

### Traduzindo os pesos para decisões de projeto

| Peso | O que significa | O que fazer |
|---|---|---|
| Design 40% | É o maior bloco — e é o mais “subjetivo” | Invista em direção de arte: conceito, tipo display, paleta curta, grid, contraste, consistência. O 3D precisa ser **bonito**, não só existir |
| Usabilidade 30% | Quase um terço — um site lindo que trava perde | CTA visível, navegação óbvia, leitura confortável, carregamento rápido, mobile impecável, foco de teclado, reduced-motion |
| Criatividade 20% | O fator “uau” que a banca lembra | Um conceito autoral e uma interação que ninguém mais tem; evite o efeito genérico de biblioteca |
| Conteúdo 10% | O que segura o site depois do encanto | Copy afiada, narrativa, material real; **nunca** prova social ou números inventados |

**Conclusão prática:** um site com shader incrível, mas com CTA escondido, texto ilegível no celular ou 8 s de carregamento, tira nota 6 em Usabilidade e perde o SOTD para um site mais simples e completo.

---

## 2. O que a banca vê nos primeiros 5 segundos

Os jurados avaliam dezenas de sites por dia. A primeira impressão é formada por:

1. **Carregamento e entrada** — o loader é curto e já entrega personalidade? A cena aparece sem susto?
2. **Primeira dobra** — em uma olhada dá para saber: o que é, para quem é, o que fazer? A tipografia domina?
3. **Consistência** — a promessa visual da primeira dobra se mantém nas seções seguintes ou “cai” para um layout genérico?
4. **Scroll** — rolar é recompensado? Há ritmo (respiro → impacto → respiro) ou tudo é a mesma seção repetida?
5. **Final** — existe uma conclusão/CTA com intenção, ou a página simplesmente acaba?

### Anti-padrões que derrubam a nota

- **Carnaval de efeitos**: três bibliotecas de animação, cursor customizado + partículas + texto cinético + WebGL ao mesmo tempo.
- **Loader eterno** (> 3 s) só para “mostrar o 3D” — a banca abre dezenas de abas e pune fricção.
- **Scroll sequestrado**: scroll horizontal forçado, pin longo demais, inércia exagerada que dá enjoo.
- **Texto sobre imagem sem contraste** ou que some no mobile.
- **Efeito de biblioteca**: um componente React Bits (Aurora, Silk, Particles) jogado por cima de um layout sem conceito. A banca já viu.
- **Conteúdo placeholder**: lorem ipsum, “empresa X”, depoimentos e logos inventados.
- **Mobile como porta de entrada quebrada**: cena pesada, overflow horizontal, CTA fora da tela, texto cortado.
- **Acessibilidade zero**: sem `prefers-reduced-motion`, sem foco visível, sem alternativa ao canvas.

---

## 3. As categorias de premiação (o que perseguir)

| Prêmio | Como funciona | O que costuma ganhar |
|---|---|---|
| **Honorable Mention (HM)** | Nota da banca ≥ 6,5 | Sites sólidos, boa direção de arte e usabilidade |
| **Site of the Day (SOTD)** | Melhor pontuação do dia (votação de 5 dias, mínimo 18 jurados) | Conceito forte + execução impecável + algo memorável |
| **Site of the Month (SOTM)** | Disputa entre os SOTDs do mês | Obras que definem tendência; alto Design + Criatividade |
| **Site of the Year** | Entre os SOTMs do ano | Referências que viram padrão da indústria |
| **Developer Award** | Reconhece o time de desenvolvimento | Engenharia criativa: WebGL, shaders, performance, interações autorais |

### Padrões observados nos SOTM/SOTD (2024–2026)

Estudo consolidado em [`ESTUDO-SITES-SOTM.md`](../ESTUDO-SITES-SOTM.md) e nos repos de [`biblioteca/referencias-webgl/`](../../biblioteca/referencias-webgl/):

- **WebGL/Three.js + scroll**: cena herói + movimento guiado por scroll (ERA Residence, Montfort, Zentry, David Whyte, Bruno Simon, Oryzo).
- **Scroll suave (Lenis) + transições**: sensação premium mesmo sem 3D pesado (MindMarket, Terminal Industries, Lando Norris, The Line Studio).
- **Loader + revelação**: entrada que conta história antes do conteúdo (Zero / Why Zero).
- **Tipografia gigante + grid editorial**: impacto sem 3D (Floema, Shopify Editions, Dropbox Brand, Igloo Inc).
- **Objeto 3D herói bem feito**: produto/escultura central com luz e material impecáveis (Bruno Simon, Zentry, Ponpon Mania).
- **Sound design**: som opcional, discreto, com botão de mudo — cresce entre os premiados.
- **Transições de página**: view transitions fluidas entre rotas (Barba, Swup, View Transitions API).

---

## 4. A régua Menocare (nossa tradução em 6 portões)

O kit já possui [`GALERIAS-ESTUDO.md`](../GALERIAS-ESTUDO.md) com 6 portões. Para projetos 3D, acrescentamos a leitura da banca:

| Critério Awwwards | Nosso portão no kit | Evidência no projeto |
|---|---|---|
| Design (40%) | Identidade em bento (Rebrand) + temperamento único (Dark.design OU Minimal Gallery) + tipografia display testada grande (Uncut) | `brand-spec` ou bloco de direção de arte, paleta restrita, 1 acento, fontes com licença conferida |
| Usabilidade (30%) | Revisão HIGH de acessibilidade (Jakub) + mobile + reduced-motion + performance | CTA 44px+, foco visível, contraste AA, build leve, cena pausa fora de tela, fallback |
| Criatividade (20%) | 1 spell por seção ligado a ação real (Design Spells) + 1 herói autoral | Interação que só faria sentido naquele produto (ex.: tocar a matéria → pulso no shader) |
| Conteúdo (10%) | Oferta única + número específico + anti-risco (Elaya) + CTA Gallery | Headline de resultado, microcopy anti-risco, zero prova social inventada |

---

## 5. Como treinar o olhar (rotina de estudo)

1. **Escolha 1 SOTD por semana** e responda por escrito: qual é o conceito em uma frase? qual é o herói? qual é o temperamento? como o scroll é coreografado? o que eu faria diferente?
2. **Abra o DevTools**: aba Network (peso total, formatos, fontes), Elements (fontes e variáveis CSS), Sources (libs: Three, GSAP, Lenis, Barba, Spline), Performance (FPS e long tasks).
3. **Desligue o JavaScript** ou bloqueie o WebGL para ver o fallback: existe conteúdo legível?
4. **Teste no celular real** e com “reduzir movimento” ligado no sistema.
5. **Reconstrua uma técnica** (não o site): ex. o efeito de hover com distorção, o scrub de câmera, o loader. Registre o que aprendeu no acervo.

> Regra de ouro: **estude o padrão, nunca copie o conteúdo**. Código, texto, imagens, marca e layout de um site de referência não entram no projeto.

---

## 6. Resumo em uma tabela

| Pergunta | Resposta curta |
|---|---|
| Quanto vale o Design? | 40% — direção de arte e execução visual |
| E a Usabilidade? | 30% — navegação, leitura, mobile, performance, acessibilidade |
| O que diferencia? | Criatividade (20%) — conceito e interação autoral |
| O que segura? | Conteúdo (10%) — copy e material real |
| Nota para HM? | ≥ 6,5 da banca |
| Como ganhar SOTD? | Nota alta + mínimo de 18 jurados; com nota alta e 10 usuários PRO pode sair antes dos 5 dias |
| O que mais pesa na prática? | Conceito legível em 5 s + primeira dobra impecável + mobile e performance sem falhas |

---

*Próximo: [`02-teardown-padroes.md`](02-teardown-padroes.md) — os padrões que se repetem nos premiados.*
