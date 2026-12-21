# 07 — Som, loaders e transições (a camada sensorial)

> Acervo Awwwards 3D · `CRIADOR HEX E VETOR` · menocare-ui-kit

Som, loader e transição de página são o que transforma “uma página bonita” em **experiência**.
Todos os três têm a mesma regra: **servir à narrativa e nunca atrapalhar**.

---

## 1. Loader: a primeira cena

### Princípios

| Princípio | Valor prático |
|---|---|
| Curto | 0,8–2,5 s no total; nunca > 3 s “só para mostrar” |
| Com identidade | Tipografia, cor e movimento do próprio site |
| Honesto | Progresso real quando há assets pesados; caso contrário, mínimo de exibição |
| Não bloqueia | Se o JS falhar, o conteúdo aparece (loader é um overlay que só existe com JS ativo) |
| Cobre a compilação | `renderer.compile(scene, camera)` e `document.fonts.ready` antes de revelar |
| Reduced-motion | Não existe: conteúdo direto, sem cortina |

### Receita do contador + cortina (lab)

```js
const count = { v: 0 };
gsap.to(count, {
  v: 100, duration: 1.15, ease: 'power2.inOut',
  onUpdate: () => { loaderNum.textContent = String(Math.round(count.v)).padStart(3, '0'); },
  onComplete: () => {
    root.classList.add('is-ready');
    gsap.timeline()
      .to(loader, { yPercent: -100, duration: 0.95, ease: 'expo.inOut' })
      .set(loader, { display: 'none' })
      .to('.hero__title .line > span', { yPercent: 0, duration: 1.35, stagger: 0.1, ease: 'expo.out' }, 0.35);
  },
});
```

### Padrões de loader premiados

| Padrão | Como funciona | Cuidado |
|---|---|---|
| **Contador** | 000 → 100 em mono/serif gigante + barra fina | Não invente progresso falso; no máximo segure o 100 por 200 ms |
| **Cortina** | Painel sobe/desce revelando o hero (`yPercent`) | `overflow: hidden` no body durante o loader se houver scroll |
| **Máscara de marca** | Logo/palavra se preenche ou se revela | Precisa de SVG/asset real da marca |
| **Cena que carrega** | Shader compila e já aparece se formando | `renderer.compile` evita o freeze no primeiro frame |
| **Transição compartilhada** | O elemento do loader “vira” o título do hero (Flip/View Transitions) | Só quando o layout permite |

### Anti-padrões

- Loader que reaparece a cada navegação interna (em SPA, só na primeira visita; guarde em `sessionStorage`).
- Porcentagem que volta, trava em 99% ou é aleatória.
- Texto “Carregando…” genérico sem relação com a marca.
- Loader que não tem `prefers-reduced-motion` e causa flash/susto.

---

## 2. Transições de página

### Quando usar cada abordagem

| Abordagem | Tipo de site | Prós | Contras |
|---|---|---|---|
| **View Transitions API (cross-document)** | MPA estática/SSR | Nativa, poucas linhas, shared elements via `view-transition-name` | Chromium 126+; Firefox/Safari precisam de fallback (navegação normal) |
| **View Transitions API (same-document)** | SPA | Nativa, simples | Requer `document.startViewTransition` |
| **Barba.js / Swup** | MPA com GSAP | Funciona em todos os navegadores, ecossistema maduro | JS extra; precisa de servidor com rotas reais |
| **GSAP + Flip (SPA)** | React/Vue SPA | Controle total de shared elements | Mais código; cuidado com foco e histórico |
| **Cortina/wipe manual** | Qualquer | Simples, visual forte | Não faz shared element; fácil de exagerar na duração |

### Regras de ouro para transições

1. **Duração total ≤ 0,9 s** (cortina 0,5–0,6 s + revelação 0,6–0,8 s sobrepostas). Transição longa a cada clique irrita.
2. **Sem flash branco:** a cortina cobre a troca; ou use View Transitions.
3. **Estado de foco:** depois de navegar, mova o foco para o `<h1>` ou para o `<main>` (`tabindex="-1"`), e anuncie a nova página.
4. **Histórico:** `pushState`/`popstate` funcionando; botão voltar restaura scroll quando fizer sentido.
5. **Links externos, `target="_blank"`, downloads e âncoras** não passam pela transição.
6. **Prefetch no hover** (ou `rel="prefetch"` no link) para a cortina não esperar a rede.
7. **`prefers-reduced-motion`:** troque a transição por um fade curto ou corte seco.
8. **`ScrollTrigger.refresh()`** depois que o novo conteúdo entra no DOM.

### Exemplo mínimo com View Transitions (MPA)

```css
@view-transition { navigation: auto; }

::view-transition-old(root) { animation: vt-out 0.3s ease both; }
::view-transition-new(root) { animation: vt-in 0.45s cubic-bezier(0.16, 1, 0.3, 1) both; }
@keyframes vt-out { to { opacity: 0; transform: translateY(-8px); } }
@keyframes vt-in { from { opacity: 0; transform: translateY(12px); } }

@media (prefers-reduced-motion: reduce) {
  ::view-transition-old(root), ::view-transition-new(root) { animation: none; }
}
```

```html
<!-- na página A (grade) e na página B (detalhe), use o MESMO nome no mesmo elemento lógico -->
<img src="/img/case-01.jpg" alt="Caso 01" style="view-transition-name: case-01" />
```

---

## 3. Som: imersão sem irritação

### Regras de ouro

| Regra | Por quê |
|---|---|
| **Mudo por padrão** (ou só após gesto) | Autoplay com som é bloqueado pelos navegadores e irrita |
| **Botão de som visível** no header, com estado claro (`aria-pressed`) | O usuário precisa saber que existe e como desligar |
| **Volume baixo** (ambiente ~ -24 a -18 dBFS; UI ~ -18 a -12) | Som é tempero, não protagonista |
| **`AudioContext` só após gesto** | Política de autoplay: crie/resuma no clique do botão |
| **Respeite reduced-motion** | Se o usuário pediu menos estímulo, não inicie som ambiente |
| **Sem loop irritante** | Frases longas, variação, fade in/out; nada de bipe repetido |
| **Persistência** | Lembre a preferência em `localStorage` |
| **Sem som em excesso** | 1 trilha ambiente + 3–5 sons de UI no máximo |

### Receita com Web Audio API (sem arquivos)

```js
let ctx, master, enabled = false;

function ensureContext() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0.0;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
}

// “clique” suave: oscilador com envelope rápido
function tick(freq = 520, dur = 0.08, gain = 0.12) {
  if (!enabled) return;
  ensureContext();
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, t);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.6, t + dur);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(master);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

function toggleSound() {
  enabled = !enabled;
  ensureContext();
  master.gain.setTargetAtTime(enabled ? 0.8 : 0.0, ctx.currentTime, 0.08);
  localStorage.setItem('som', enabled ? '1' : '0');
  soundBtn.setAttribute('aria-pressed', String(enabled));
}
```

### Padrões de som em premiados

- **Ambiente**: pad/drone tonal na cor do conceito (ex.: zumbido de magma = ruído marrom filtrado + sub grave), loop longo com variação.
- **Feedback de UI**: ticks curtos e agradáveis em hover/click/scroll (nunca em todos ao mesmo tempo).
- **Transição**: whoosh suave na cortina de página.
- **Interação-espetáculo**: som ao tocar a matéria, no mesmo envelope do pulso visual.

### Ferramentas

| Ferramenta | Uso |
|---|---|
| **Howler.js** | Reprodução de arquivos (mp3/ogg/webm), sprite de sons, fade, mobile |
| **Tone.js** | Síntese e sequenciamento musical em Web Audio |
| **Web Audio API pura** | Controle total, sem dependência, sons procedurais |
| **Freesound / Pixabay / Mixkit** | Efeitos e ambientes com licença (confira CC0/atribuição) |
| **ElevenLabs SFX / Stable Audio / Suno** | Geração de efeitos/trilha (verifique licença de uso comercial) |
| **Audacity / Reaper / Ableton** | Edição, normalização, loops sem clique |

> No lab VETOR° não há som: é uma decisão de escopo (a demo é offline e silenciosa). Se adicionar, siga a receita acima com botão `aria-pressed` no header e mudo por padrão.

---

## 4. Integração: loader + som + transição

1. Usuário clica em “Ativar som” → `AudioContext` nasce, fade-in do ambiente (1,5 s).
2. Clique em link interno → tick suave + cortina sobe (0,6 s) com whoosh.
3. Conteúdo novo entra → foco no título, `ScrollTrigger.refresh()`, cortina desce (0,8 s).
4. Usuário desativa som → fade-out (0,3 s) e `master.gain = 0`.
5. Usuário com reduced-motion → sem loader, sem cortina animada, sem som ambiente; transição por corte/fade curto.

---

*Próximo: [`08-performance.md`](08-performance.md).*
