# GUIA — HexLab: laboratório local de testes de carga e cibersegurança

> Guia único de tudo: aplicação desktop, kit de carga, abas educacionais,
> execução real com tetos de segurança e o que já foi verificado.
> Modo oficial: **GUI desktop** (sem servidor web, sem porta aberta).

---

## 1. O que é

HexLab é um aplicativo local (Python + Tkinter, só stdlib) que serve de casca
educacional e operacional para o kit de carga **k6-stress** que já existia no
workspace. O HexLab **não gera carga por conta própria**: ele invoca
`k6-stress/run.ps1`, que roda `k6-stress/tools/k6.exe`, mostra o log ao vivo
e lê os resumos `summary-*.json` gravados em `k6-stress/results/`.

Duas camadas de finalidade:

- **Operacional** — rodar testes de carga reais (smoke/load/stress/spike/soak/
  breakpoint) no próprio alvo, com autorização obrigatória e tetos de segurança.
- **Educacional** — guia de estudos, simulador de impacto matemático,
  material defensivo de MHDDoS, trilhas com progresso e auditoria de alvo.

**Regra permanente:** só alvos que você controla ou tem autorização por escrito.

---

## 2. Como rodar

Pré-requisitos: Python 3.11+ (testado com 3.12.10) e o kit `../k6-stress`
ao lado da pasta `hexlab` (com `run.ps1` e `tools/k6.exe`).

```text
duas vezes clique em  C:\Users\Lucas Martins\Documents\ENGREV\hexlab\iniciar-gui.bat
ou terminal:          cd ...\hexlab  &&  python gui.py
```

- A janela abre como **"HexLab – Laboratório Local de Cibersegurança"**.
- Para fechar: o **X** da janela (se houver teste rodando, ele é encerrado junto).
- O painel web antigo (`server.py` + `panel/` + `iniciar.bat`) continua no
  repo como legado, mas **não é o modo oficial** — não sobe porta nenhuma.

---

## 3. As 6 abas

### 🧪 Laboratório
Motor de testes. Campos: URL do alvo, perfil, campos do perfil (RPS, VUs,
SLOs p95/p99/erro, rampa, duração), checkbox de autorização (obrigatório —
sem ele o botão Rodar fica travado), presets rápidos, **Ajustes finos**
(presets de SLO: Web estrito / API confortável / Exploratório), log ao vivo,
cards de resultado (taxa real, erro, p95, dropped), gráfico med/p90/p95/p99,
histórico clicável dos summaries, **Comparar últimos 2** e
**Exportar relatório (.md)**.

### 💓 Saúde em Tempo Real
Sonda periódica do alvo com histórico persistente em
`health-history.jsonl` (JSONL, últimas 120 amostras): status, latência,
ticker do gráfico em canvas.

### 🎓 Guia de Estudos
Conceitos em 2 minutos (RPS, VU, latência, SLO, dropped), os 6 tipos de teste
como exercícios numerados, como ler sintomas (p95 subindo, timeouts, 5xx) e o
lado defensivo correspondente (cache, rate limiting, fila/timeout, escala,
monitoramento, WAF/CDN), roteiro de estudo em 7 etapas, checklist ético e FAQ.

### 🛡️ MHDDoS Educativo
Material de estudo defensivo sobre o kit MHDDoS (estrutura, métodos L4/L7,
proxies, threads): como cada vetor se manifesta e como se defende.
**Nada é executado daqui** — é leitura para formação.

### 🧰 Hacker Lab
Auditoria real do alvo (headers de segurança, TLS, certificado, DNS),
calculadora de risco, simulador e trilhas de estudo com progresso persistente
em `hexlab-progress.json`.

### 💥 Impacto Real
Cenários de destruição clássicos — Flood HTTP L7, Slowloris, SYN/Backlog L4 e
amplificação conceitual — com intensidade, fator, capacidade do servidor e
defesas ligáveis (cache −70%, rate limit −60%, CDN/borda −80%).
Ele calcula carga efetiva, utilização (🟢 estável → 🟡 degradando →
🔴 saturado → ⚫ colapsado) e desenha a curva sintética de latência em 60s
com linha de 1500 ms.

A curva é **só prévia estimada**. O que roda de verdade é o botão
**▶ Executar teste real**, que aplica o cenário ao kit k6 com:

- alvo compartilhado com a aba Laboratório;
- checkbox **"autorizo este teste"** obrigatório;
- tetos: **máx. 2000 req/s**, **rampa de 2 min**, **aborto por erro > 20%**;
- cenários de pacote cru/amplificação executam o **equivalente HTTP/L7**
  (breakpoint) — pacote SYN/reflexão não sai, porque o kit é HTTP.

---

## 4. Perfis do kit (k6-stress)

| Perfil | O que faz | Duração típica |
|---|---|---|
| `smoke` | 2 req/s, só confirma que responde | ~30s |
| `load` | rampa até o RPS, platô de 5 min, desce | ~7m30s |
| `stress` | degraus 0,5×→1×→1,5×→2×→3× do RPS | ~8m |
| `spike` | base 0,5× RPS + pico até 10× por 45s | ~4m |
| `soak` | constante (0,5× RPS) por minutos | configurável |
| `breakpoint` | rampa até o teto; aborta ao violar erro/p95 | até o abort |

Endpoints ponderados configuráveis em `k6-stress/config/endpoints.js`
(método, peso, status esperado, body, expectBody).

---

## 5. Portas de segurança (por que um teste "não roda")

1. Checkbox de autorização desmarcado → botão Rodar travado / API responde 403.
2. Alvo fora do padrão `http(s)://` → recusa (`valid_target`).
3. Tetos no Impacto Real: 2000 req/s, rampa 2 min, aborto por erro.
4. Botão **Parar** encerra somente o processo daquele teste.
5. Ambiente com proxy (`http_proxy/https_proxy=http://127.0.0.1:41987`) é
   limpo em dois pontos: `_clean_proxy_env()` no chamador e dentro do próprio
   `k6-stress/run.ps1` — sem isso o k6 herda o proxy e o teste falha.

---

## 6. Auditoria de alvo (aba Hacker Lab)

Checagem real via Python stdlib (`ssl`, `socket`, `http.client`):

- **Headers:** HSTS, CSP, X-Content-Type-Options, X-Frame-Options,
  Referrer-Policy, Permissions-Policy (nota /6).
- **TLS:** versão negociada, cipher, emitente e validade do certificado.
- **DNS:** registros do host.
- Referência medida nesta build no alvo autorizado
  `https://finance-manager.52-91-144-26.sslip.io`:
  headers 0/6, TLS 1.3, cert com 87 dias, DNS com 1 IP.

---

## 7. Como ler o resultado

- **http_req_failed** — fração de falhas (timeout/status inesperado).
- **p95/p99** — latência: subiu junto com a carga = servidor saturando.
- **dropped** — requisições que nem saíram (fila/cliente estourou).
- Comparar duas rodadas: variação de taxa, erro e latência entre summaries.
- Sintomas → defesa: 5xx em rajada → fila/timeout; p95 crescente → cache e
  escala; erro de conexão → limites de socket/backlog.

---

## 8. Arquivos

| Arquivo | Papel |
|---|---|
| `hexlab/gui.py` | Aplicação desktop (abaço único; threads + queues) |
| `hexlab/iniciar-gui.bat` | Atalho de duas cliques (usa `pythonw`) |
| `hexlab/server.py` + `panel/` | Painel web legado (não oficial) |
| `hexlab/README.md` | Doc do modo web legado |
| `hexlab/health-history.jsonl` | Histórico da sonda de saúde |
| `hexlab/hexlab-progress.json` | Progresso das trilhas |
| `k6-stress/run.ps1` | Wrapper PowerShell do k6 (limpa proxy) |
| `k6-stress/tools/k6.exe` | k6 v2.4.0 embutido |
| `k6-stress/config/endpoints.js` | Endpoints ponderados |
| `k6-stress/results/summary-*.json` | Saídas consumidas pela GUI |

---

## 9. Estado de verificação (nesta build)

- `python -m py_compile gui.py` → **exit 0**.
- Construção da interface fora de tela → **GUI_BUILD_OK tabs= 6**, exit 0.
- Execução real provada: cenário Flood 20 req/s com autorização →
  processo do k6 subiu de fato (PID observado, `poll=None`, status
  "rodando: breakpoint → alvo", comando completo no log) e foi encerrado
  após a prova.
- **Não verificado aqui:** interação clique a clique nas 6 abas e resultado
  final de um teste completo rodado até o fim pela GUI (os summaries em
  `results/` vêm de rodadas anteriores via kit direto).

---

## 10. Limite declarado

Pacote cru (SYN, reflexão/amplificação L4) **não é implementado e não será**
neste kit — o motor é HTTP/k6. Cenários L4 no Impacto Real rodam o
equivalente HTTP/L7 para medir absorção do seu servidor.