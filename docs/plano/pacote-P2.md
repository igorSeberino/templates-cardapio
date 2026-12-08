# Pacote P2 · templates-cardapio · v1
De: PO · Para: DevOps · Plano: docs/plano/00-visao-geral.md

## Objetivo
Quem chega ao repositório entende o que é o protótipo, como rodar, qual é o MVP e como o processo
SDD liga cada requisito à spec, ao teste e ao aceite, sem a mesma informação em dois arquivos.

## Mudanças desde o P1 v1
| Item | Antes | Agora | Fonte |
|---|---|---|---|
| F3 | — | mensagem do dono do produto na sessão de revisão (plano §1) | dono do produto |
| R17 | — | "Não tem sequer um README." | F3 |
| R18 | — | "Cade o documento de MVP?" | F3 |
| R19 | — | "E o SDD? Só tem docs/plano." | F3 |
| R20 | — | "Faça uma revisão" · "Melhore a documentação primeiramente, foi a primeira coisa que achei fraca no projeto." | F3 |
| R21 | — | "agora usando os agentes da maneira correta" | F3 |
| R14 | atendido por plano, `specs/`, T7 | também por T8 e T9 (o trecho já pedia "SDD e o MVP do produto") | F1, F3 |
| `README.md` | desfeito no parecer do P1 (nenhum R pedia) | **desfazer cancelado**: R17 pede; entra por T10 | F3 |
| Plano §0 (hipótese) | conteúdo no plano | ponteiro para `docs/mvp.md` (D11) | R18 |
| Spec 002 | "sacola" | "comanda", comportamento igual (D15) | R20 |
| T1–T6 | aceitas | sem mudança | — |
| T7 | aceita | sem mudança; os ajustes do `AGENTS.md` são a T11 | — |

## Respostas ao relatório do P1
- "`README.md` foi escrito e removido… fica como sugestão ao dono do produto" → o dono pediu (R17); T10.
- "Não foi possível consultar a configuração do Pages… abrir a URL não foi possível" → T14.

## Requisitos
| R | Trecho literal (fonte) |
|---|---|
| R2 | "que será hospedado" (F1) |
| R13 | "Crie um AGENTS.md, pois utilizarei também o Codex" (F1) |
| R14 | "…documentar e orquestrar o projeto com o restante dos agentes do mandasteam, utilizando SDD e o MVP do produto" (F1) |
| R15 | Hospedagem: "GitHub Pages" (F2) |
| R17 | "Não tem sequer um README." (F3) |
| R18 | "Cade o documento de MVP?" (F3) |
| R19 | "E o SDD? Só tem docs/plano." (F3) |
| R20 | "Faça uma revisão" · "Melhore a documentação primeiramente, foi a primeira coisa que achei fraca no projeto." (F3) |
| R21 | "agora usando os agentes da maneira correta" (F3) |

Tabela completa, com onde cada R é atendido: plano §2.

## Decisões
| D | Decisão | Motivo |
|---|---|---|
| D11 | MVP em `docs/mvp.md`, do PO; o plano §0 só aponta | fonte única |
| D12 | Processo SDD em `docs/sdd.md`, do PO: mapa da documentação, ciclo, ids, comandos de conferência; "Onde mora cada decisão" e "Fluxo de trabalho" saem do `AGENTS.md` | fonte única |
| D13 | `README.md`: o que é, URL, o que é simulado, comandos, onde está a documentação; os comandos passam a morar nele | R17; fonte única |
| D14 | Índice da documentação = `docs/sdd.md` §1; sem `docs/README.md` | um índice só |
| D15 | Termo do produto: "comanda" | spec dizia "sacola"; tela e testes, "comanda" |
| D16 | P2 só documentação; revisão de código, testes e design depois | R20 "primeiramente" |
| D17 | PO entrega prontos plano, specs, `docs/mvp.md`, `docs/sdd.md`; README e `AGENTS.md` o DevOps distribui; o `qa` verifica o que outro escreveu | R21 |
| D18 | Pacote, relatório e parecer aceitos não são reescritos | preserva a evidência do aceite |

Quem decidiu e o que foi descartado: plano §3.

## Fora do escopo
Valem as linhas do P1 (plano §4). Entram agora:
- Revisão de código, testes e design neste pacote — D16.
- `docs/README.md` ou outro índice além de `docs/sdd.md` §1 — D14.
- Site de documentação (MkDocs, Docusaurus, wiki do GitHub) — nenhum R pede.
- No README: selos, GIF ou capturas de tela, licença, guia de contribuição, changelog — nenhum R pede.
- Corrigir os achados do auditor em `.agents/`, `.claude/skills/` e `.codex/` — cópias geradas dos repositórios mandasTeam; a correção é na origem.
- Unificar `.agents/skills` e `.claude/skills` — R13: Codex e Claude Code leem pastas diferentes.
- Reescrever `pacote-P1.md`, `relatorio-P1.md` ou `parecer-P1.md` — D18.
- Alterar `DESIGN.md` — nenhuma fraqueza de documentação achada nele que um R peça; continua do `frontend-autoral`.

## Tarefas
| T | Entrega | Atende | Responsável | Bloqueada por |
|---|---|---|---|---|
| T8 | `docs/mvp.md` e plano §0 apontando para ele | R14, R18, D11 | PO, **entregue neste pacote** | — |
| T9 | `docs/sdd.md` | R14, R19, R20, D12, D14 | PO, **entregue neste pacote** | — |
| T10 | `README.md` | R17, D13 | DevOps distribui | T8, T9 |
| T11 | `AGENTS.md` revisado | R13, R14, R20, D12, D13 | DevOps distribui | T9, T10 |
| T12 | Spec 002 com "comanda" | R20, D15 | PO, **entregue neste pacote** | — |
| T13 | Verificação da documentação | R20, R21, D17 | `qa`, pelo DevOps | T10, T11 |
| T14 | Evidência da URL publicada | R2, R15, R20 | `devops` | — |

T8, T9 e T12 já estão no checkout (`docs/mvp.md`, `docs/sdd.md`, `specs/002-pedido-mesa/spec.md`,
`docs/plano/00-visao-geral.md`). O DevOps só os inclui no PR do P2; o conteúdo é do PO e a
conferência é a T13. Todos os comandos rodam na raiz do repositório.

### T8 · MVP
- T8.1 — Dado `grep '^## ' docs/mvp.md`, então a saída é exatamente `## Hipótese`, `## Métrica e parada`, `## Jornada crítica`, `## Corte`, `## Riscos`.
- T8.2 — Dado `grep -c '^H1:' docs/plano/00-visao-geral.md` e `grep -c '^H1:' docs/mvp.md`, então as saídas são `0` e `1`.

### T9 · Processo SDD
- T9.1 — Dado `grep '^## ' docs/sdd.md`, então a saída é exatamente `## 1. Mapa da documentação`, `## 2. Ciclo`, `## 3. Ids e rastreabilidade`, `## 4. Como conferir`.
- T9.2 — Dado o comando de rastreabilidade de `docs/sdd.md` §4, então a saída é `critérios: 31 · sem teste: 0`.

### T10 · README
O README é a porta de entrada: diz o que é e aponta para o resto. Não repete requisitos,
decisões, processo nem dados do cardápio.
- T10.1 — Dado `grep -cF 'https://igorseberino.github.io/templates-cardapio/' README.md`, então a saída é `1` ou mais.
- T10.2 — Dado `for c in 'npm ci' 'npm run dev' 'npm run check' 'npm run test:e2e' 'npx playwright install chromium'; do grep -qF "$c" README.md || echo "falta: $c"; done`, então a saída é vazia.
- T10.3 — Dado `for l in docs/mvp.md docs/sdd.md docs/plano/00-visao-geral.md DESIGN.md AGENTS.md; do grep -qE "\]\($l[)#]" README.md || echo "falta: $l"; done`, então a saída é vazia.
- T10.4 — Dado `for p in 'Chapa 41' 'Em breve' 'simulad'; do grep -qiF "$p" README.md || echo "falta: $p"; done`, então a saída é vazia (template 1 construído, 2 e 3 "Em breve", operação simulada no navegador, sem backend).
- T10.5 — Dado `grep -cE '^\| *(R|D)[0-9]+ ' README.md` e `grep -c 'R\$' README.md`, então as duas saídas são `0` (sem tabela de R/D e sem preço; preços moram em `cardapio.ts`, D8).
- T10.6 — Dado um clone limpo seguindo só o README, quando se roda `npm ci && npm run check`, então o código de saída é `0`.

### T11 · AGENTS.md
- T11.1 — Dado ``grep -cF '`agents/` (ou' AGENTS.md``, então a saída é `0` (hoje a linha 30 aponta para `agents/` e `skills/qa/agente.md`, que não existem).
- T11.2 — Dado `for p in .claude/agents/ .codex/agents/ .agents/skills/qa/agente.md; do grep -qF "$p" AGENTS.md || echo "falta: $p"; done`, então a saída é vazia.
- T11.3 — Dado `grep -c '^| Assunto' AGENTS.md` e `grep -cE '^[1-6]\. \*\*' AGENTS.md`, então as duas saídas são `0` (mapa e fluxo moram em `docs/sdd.md`), e `grep -cF 'docs/sdd.md' AGENTS.md` é `1` ou mais.
- T11.4 — Dado ``grep -c '^```bash' AGENTS.md``, então a saída é `0` (comandos moram no README), e `grep -cF 'README.md' AGENTS.md` é `1` ou mais.
- T11.5 — Dado `grep '^## ' AGENTS.md`, então a saída contém `## Código` e `## Git e PR`, e `grep -cF 'Regras para qualquer agente' AGENTS.md` é `1` (as regras para agentes continuam no `AGENTS.md`).
- T11.6 — Dado `sed -n 1,6p AGENTS.md`, então a linha "Atende" cita `T11` e o pacote P2.

### T12 · Spec 002
- T12.1 — Dado `grep -ci sacola specs/002-pedido-mesa/spec.md`, então a saída é `1` (só a nota de sinônimo em Entidades).

### T13 · Verificação da documentação
Feita pelo `qa`, que não escreveu nenhum dos arquivos.
- T13.1 — Dado o comando de links de `docs/sdd.md` §4, então a saída é `links quebrados: 0`.
- T13.2 — Dado o comando de rastreabilidade de `docs/sdd.md` §4, então a saída é `critérios: 31 · sem teste: 0`.
- T13.3 — Dado ``python3 .claude/skills/po-escopo/scripts/auditar_escopo.py . | grep -E '^\| (ERRO|AVISO)' | grep -vE '`\.(agents|claude|codex)/'``, então a saída é vazia.
- T13.4 — Dado `npm run check` e `npm run test:e2e`, então os dois saem com código `0`.
- T13.5 — Dado cada linha do mapa de `docs/sdd.md` §1, quando o `qa` abre o arquivo da linha, então o arquivo existe e não contém o que a coluna "O que não contém" exclui. Evidência: a lista de divergências por linha, ou "nenhuma".
- T13.6 — Dado só o `README.md`, quando um leitor sem contexto procura a URL publicada, o comando de verificação e o plano, então chega a cada um em no máximo 1 link a partir do README. Evidência: os três caminhos seguidos.

### T14 · URL publicada
- T14.1 — Dado `curl -s -o /dev/null -w '%{http_code}' https://igorseberino.github.io/templates-cardapio/`, então a saída é `200`, e `curl -s https://igorseberino.github.io/templates-cardapio/ | grep -o '<title>[^<]*'` dá `<title>Templates de cardápio`.
- Se a rede bloquear `github.io`, a T14 volta como **bloqueada**, com o erro literal; não substitua por outra evidência. O PO então pede a confirmação ao dono do produto.

## Como reportar
Responda com o relatório do contrato em `docs/plano/relatorio-P2.md`: status por T, evidência por
critério (comando e saída literal, ou observação objetiva), quem executou cada T, tudo o que mudou
fora das tarefas, e divergências. Um PR só para o P2, citando T8–T14, com o relatório dentro.
