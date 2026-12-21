# 06 — Direção de arte, tipografia e copy (o que 60% da nota vê primeiro)

> Acervo Awwwards 3D · `CRIADOR HEX E VETOR` · menocare-ui-kit
> Portões obrigatórios do kit: [`GALERIAS-ESTUDO.md`](../GALERIAS-ESTUDO.md) e [`SKILLS-ESTUDO-4REPOS.md`](../SKILLS-ESTUDO-4REPOS.md).

Design é 40% da nota e Criatividade mais 20% — juntos, **60%**. Nenhum shader compensa direção de arte fraca.
Este guia é o bloco que você escreve **antes** de abrir o editor.

---

## 1. Bloco de direção de arte (copie e preencha)

```text
CONCEITO (1 frase):
PÚBLICO (1 pessoa):
AÇÃO PRINCIPAL (1 verbo + benefício):
TEMPERAMENTO: [ ] escuro imersivo (Dark.design)  [ ] claro minimalista (Minimal Gallery)
PALETA (máx. 5): tinta ___ | superfície ___ | texto ___ | acento ___ | apoio ___
FONTES: display ___ (licença ___) | texto ___ (licença ___) | mono ___ (licença ___)
HERÓI (1 só): [ ] objeto 3D  [ ] tipografia cinética  [ ] fundo shader  [ ] microinteração
SPELL POR SEÇÃO (1 por seção, ligado a ação real):
  1. ___  2. ___  3. ___  4. ___
MOTION: motor de scroll ___ | easings ___ | duração entrada ___ | saída ___
3D: engine ___ | triângulos ___ | draw calls ___ | DPR máx ___ | pausa fora de tela ___
REDUCED-MOTION: o que fica no lugar ___
FALLBACK SEM WEBGL: ___
PROVA REAL (sem inventar): ___
```

Sem esse bloco preenchido, não comece. É o equivalente ao “Design Read + 5 dials” do Garden:

| Dial | Pergunta | Exemplo do lab VETOR° |
|---|---|---|
| Variação visual | Quão ousado é o layout? | 4/5 — título gigante, objeto invadindo o texto, assimetria |
| Motion | Quanto movimento? | 4/5 — loader, scrub de câmera, reveals, pulso no toque |
| Densidade | Quanto conteúdo por tela? | 2/5 — editorial, muito respiro, 1 ideia por seção |
| Asset | Que mídia real existe? | 3/5 — shader procedural + fontes OFL (sem fotos) |
| Fidelidade | Quão perto de um site real? | 4/5 — lab funcional, mas sem copy de cliente real |

---

## 2. Um temperamento só

| | **Escuro imersivo** (Dark.design) | **Claro minimalista** (Minimal Gallery) |
|---|---|---|
| Fundo | Quase-preto com camadas (`#07070a`, `#0d0d12`, `#14141a`) | Papel/off-white (`#f4f1ea`, `#faf8f3`) |
| Texto | Osso/cinza-claro (`#efeae0`, `#96928a`) | Tinta (`#111`, `#555`) |
| Acento | 1 cor quente ou ácido, usada com parcimônia | 1 cor, muitas vezes em detalhe/linha |
| Profundidade | Glow contido, grão, Fresnel, vinheta | Grid, hairlines, sombra quase invisível |
| Herói típico | Shader/objeto 3D luminoso, tipografia clara sobre escuro | Tipografia preta gigante, imagem tratada, microinteração |
| Risco | Virar “neon genérico” / lavado | Virar “sem graça” / template |
| Antídoto | Paleta restrita + 1 acento + contraste forte | Escala tipográfica ousada + detalhe + ritmo |

**Nunca misture os dois na mesma página.** Se o projeto pedir os dois (ex.: seção clara de preços), trate como “inversão” pontual e intencional, não como dois temas.

### Sistema de superfícies (escuro)

```css
--ink: #07070a;        /* fundo base */
--ink-2: #0d0d12;      /* seção alternada */
--ink-3: #14141a;      /* cartão */
--bone: #efeae0;       /* texto principal */
--muted: #96928a;      /* texto secundário */
--accent: #ff5a1f;     /* 1 acento */
--line: rgba(239, 234, 224, 0.14);  /* hairline */
```

- Contraste: texto principal ≥ 7:1 sobre `--ink`; secundário ≥ 4.5:1; **nunca** use `--muted` em texto pequeno abaixo de 4.5:1 sem conferir.
- Acento em dose pequena: uma palavra itálica, um botão primário, um número de seção, uma borda. Se a tela toda é laranja, nada é destaque.

---

## 3. Tipografia é o hero

### 3.1 Escolha de fontes (display + texto + mono)

| Papel | Características | Exemplos OFL (Google Fonts) | Onde usar |
|---|---|---|---|
| **Display** | Personalidade forte, alto contraste ou itálico expressivo | Instrument Serif, Fraunces, Playfair Display, Bodoni Moda, DM Serif Display, Syne, Unbounded, Bricolage Grotesque, Archivo Black | Títulos, números gigantes, palavras-chave |
| **Texto** | Legível, neutra mas com caráter | Space Grotesk, Inter, Manrope, Sora, DM Sans, Geist | Parágrafos, botões, navegação |
| **Mono** | Técnica, precisa | JetBrains Mono, IBM Plex Mono, Space Mono, Geist Mono | Kickers, labels, metadados, números |

**Regras:**
- No máximo **3 famílias** (display, texto, mono). Duas já bastam em muitos casos.
- Verifique a **licença** (Google Fonts são OFL; Fontshare tem licença própria gratuita; fontes de fundição exigem compra). Registre no README do projeto.
- Use `font-display: swap` e **preload** apenas das fontes da primeira dobra (woff2, subset latin).
- Itálico da display em 1 palavra-chave é um truque simples e eficaz (ex.: “move”, “uma ideia”, “próximo”).

### 3.2 Escala tipográfica fechada

| Token | Tamanho (fluido) | Uso |
|---|---|---|
| Hero | `clamp(3.6rem, 13vw, 12.5rem)` | Título da primeira dobra |
| H2 | `clamp(2.6rem, 6.4vw, 5.8rem)` | Títulos de seção |
| H3 | `clamp(1.9rem, 3vw, 2.8rem)` | Títulos de card/passo |
| Lead | `clamp(1rem, 0.95rem + 0.3vw, 1.18rem)` | Parágrafo de apoio |
| Corpo | `1rem–1.125rem`, linha 1.55 | Texto corrido |
| Mono/label | `0.66–0.75rem`, tracking 0.08em | Kickers, tags, HUD |

- Display: `line-height: 0.84–0.98`, `letter-spacing: -0.02em a -0.04em` (quanto maior o tamanho, mais negativo).
- Corpo: medida de **45–65 caracteres** (`max-width: 34–44ch`), `text-wrap: pretty`.
- Títulos: `text-wrap: balance` e revisão de **palavra órfã** na última linha.
- Títulos mascarados (para SplitText) precisam de `overflow: hidden` + `padding-bottom` para não cortar descendentes (g, p, q, ç).

### 3.3 Combinações que funcionam

| Conceito | Display | Texto | Mono |
|---|---|---|---|
| Escuro imersivo editorial (lab) | Instrument Serif (itálico) | Space Grotesk | JetBrains Mono |
| Luxo/joalheria | Bodoni Moda / Fraunces | Manrope | IBM Plex Mono |
| Tech/estúdio ousado | Syne / Unbounded | Inter / Geist | Geist Mono |
| Editorial quente | Fraunces | DM Sans | Space Mono |
| Brutalista gráfico | Archivo Black / Bricolage | Archivo / Inter | JetBrains Mono |

---

## 4. Grid, layout e ritmo

- **Container:** `width: min(100% - 2 * clamp(1.25rem, 4vw, 3.5rem), 86rem); margin-inline: auto;`
- **Ritmo vertical:** seções com `padding-block: clamp(5rem, 12vw, 10rem)`; alterne seções “editoriais” (texto grande + respiro) e “cartões” (prova visual).
- **Grid de 12 colunas** para páginas densas; para landings, grids simples de 2–4 colunas com `clamp()` já entregam.
- **Hairlines** (`1px solid var(--line)`) entre blocos dão estrutura sem peso.
- **Numeração de seção** (`01 — Manifesto`) orienta a leitura e dá ar editorial.
- **Assimetria controlada:** título alinhado à esquerda, objeto à direita; texto ocupa 60–70% da largura; nada de tudo centralizado.
- **Ritmo:** impacto → respiro → impacto → respiro → convite. O olho precisa descansar entre picos.

---

## 5. CTA, oferta e copy (Elaya + CTA Gallery)

### 5.1 Fórmula do herói

1. **Kicker** curto (o que é / para quem): “Demo técnica · WebGL + GLSL”.
2. **Headline de resultado** (o que muda na vida do leitor), não slogan abstrato.
3. **Subheadline** com **um número específico** ou fato concreto.
4. **CTA primário**: verbo forte + benefício (“Ver as três frentes”, “Explorar o processo”, “Agendar diagnóstico”).
5. **Microcopy anti-risco** logo abaixo: “sem cadastro”, “sem cartão”, “cancela quando quiser”, “resposta em 1 dia útil”.
6. **Prova real** acima da dobra — somente se existir. Sem dado real? Não invente.

### 5.2 Proibido

- “Clique aqui”, “Saiba mais” seco, “Bem-vindo ao nosso site”, “Somos apaixonados por inovação”.
- Mais de **um botão primário por tela** (secundário pode existir como ghost/link).
- Depoimentos, logos, prêmios, contadores ou avatares **inventados**.
- Texto genérico de IA: “eleve sua experiência”, “soluções inovadoras”, “no mundo de hoje”.
- Labels em caixa alta espaçada em excesso e emoji como ícone de seção.

### 5.3 Microcopy que aumenta conversão

| Situação | Microcopy |
|---|---|
| Formulário/contato | “Resposta em até 1 dia útil. Sem spam.” |
| Agendamento | “30 min, online, sem compromisso.” |
| Assinatura | “Sem cartão para testar. Cancele quando quiser.” |
| Demo técnica | “3 seções · rolagem livre · sem cadastro.” |
| Erro de formulário | “Confira o e-mail: parece faltar o @.” |

---

## 6. Os 6 portões das galerias aplicados a 3D

| Portão | Pergunta de controle | Como o lab passa |
|---|---|---|
| **Rebrand** (identidade em bento) | A identidade cabe em um cartão? (nome, símbolo, cor, tipo) | VETOR°: marca em mono, símbolo esfera de magma, laranja fusão, Instrument Serif + Space Grotesk |
| **Uncut** (fonte display grande) | A display aparece grande e com licença conferida? | Instrument Serif a 190 px no desktop, OFL registrada no README |
| **Dark.design / Minimal Gallery** | Existe um temperamento só? | Escuro imersivo do início ao fim, superfícies em camadas |
| **Design Spells** | Cada seção tem 1 spell ligado a ação real? | Toque na matéria → pulso; cards → brilho que segue o ponteiro; processo → barra de progresso |
| **CTA Gallery** | Verbo + benefício + anti-risco + prova acima da dobra? | “Ver as três frentes” + “3 seções · rolagem livre · sem cadastro”; sem prova fabricada (demo) |
| **Revisão final** | Whitespace, contraste, reduced-motion, mobile | Verificado em 1440×900 e 390×844; reduced-motion e fallback testados |

---

## 7. Revisão de arte em 10 minutos

1. Desfoque os olhos (ou veja um thumbnail de 200 px): a hierarquia ainda funciona? O CTA aparece?
2. Troque o texto por blocos cinza: o layout ainda é bonito?
3. Tire o 3D: a página ainda tem direção de arte?
4. Tire a cor de acento: o que perdeu destaque? (Se perdeu pouco, o acento está mal usado; se perdeu tudo, está exagerado.)
5. Conte as fontes, os tamanhos de título e as cores de acento. Mais de 3/5/1? Corte.
6. Leia em voz alta a headline e o CTA: parecem uma pessoa falando ou um template?
7. Abra no celular: alguma palavra órfã, corte ou sobreposição ilegível?
8. Procure “prova fabricada”. Se achou, remova.

---

*Próximo: [`07-som-loaders-transicoes.md`](07-som-loaders-transicoes.md).*
