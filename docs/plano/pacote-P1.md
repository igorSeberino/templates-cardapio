# Pacote P1 · templates-cardapio · v1
De: PO · Para: DevOps · Plano: docs/plano/00-visao-geral.md

## Objetivo
O site publicado deixa escolher entre três templates e roda, no template 1 (hamburgueria), a jornada
completa do cliente na mesa: cardápio → personalização → envio → acompanhamento simulado.

## Requisitos
R1–R16 em `docs/plano/00-visao-geral.md` §2.

## Decisões
D1–D10 em `docs/plano/00-visao-geral.md` §3.

## Fora do escopo
Inteiro em `docs/plano/00-visao-geral.md` §4. Em resumo: templates 2 e 3 construídos, pagamento,
login, painel da cozinha, backend, delivery/retirada, idiomas, modo escuro, PWA, analytics,
domínio próprio.

## Tarefas
| T | Entrega | Atende | Bloqueada por |
|---|---|---|---|
| T1 | Direção de arte e marca fictícia | R1, R5, D10 | — |
| T2 | Seletor de templates | R3, R4, D7 | T1 |
| T3 | Cardápio e pedido na mesa | R5–R8, R16, D4, D8 | T1 |
| T4 | Pedido enviado e acompanhamento | R9–R12, D2, D3, D5, D6 | T3 |
| T5 | Verificação (QA) | R1 | T2, T3, T4 |
| T6 | CI e GitHub Pages | R2, R15, D1 | T5 |
| T7 | AGENTS.md | R13, R14 | — |

### T1 · Direção de arte
- T1.1 — Dado o repositório, então `DESIGN.md` existe com produto, inventário, paleta com contraste AA, tipografia, ícone e wireframes das telas do template 1.
- T1.2 — Dado o portão do `frontend-autoral` em 1440, 768 e 390 px, então 0 FAIL, ou cada FAIL liberado com motivo no `DESIGN.md`.

### T2 · Seletor de templates
- T2.1 — Fecha US1.1–US1.4 de `specs/001-seletor-templates/spec.md`, cada critério com teste que cita o id.

### T3 · Cardápio e pedido
- T3.1 — Fecha US1.1–US3.5 de `specs/002-pedido-mesa/spec.md`, cada critério com teste que cita o id.

### T4 · Acompanhamento
- T4.1 — Fecha US1.1–US4.3 de `specs/003-acompanhamento/spec.md`, cada critério com teste que cita o id; US2.2 com o exemplo literal (30 + 16 → 23 min).

### T5 · Verificação
- T5.1 — Dado `npm run check`, então código de saída 0 (testes, tipos e build).
- T5.2 — Dado `npm run test:e2e`, então a jornada escolher template → personalizar → enviar → Entregue passa em 390 px.
- T5.3 — Dado o scan de acessibilidade das três telas, então 0 violação séria ou crítica.

### T6 · Publicação
- T6.1 — Dado um push na `main`, então o workflow publica no GitHub Pages e a URL abre o seletor.
- T6.2 — Dado um PR, então o workflow roda `npm run check` e falha se ele falhar.

### T7 · AGENTS.md
- T7.1 — Dado o `AGENTS.md`, então ele aponta para o plano, as specs, o `DESIGN.md`, os comandos de verificação e o fluxo PO → DevOps → código → QA → aceite do mandasTeam.

## Como reportar
Responda com o relatório do contrato: status por T, evidência por critério (comando e saída
literal, ou observação objetiva), tudo o que mudou fora das tarefas, e divergências.
