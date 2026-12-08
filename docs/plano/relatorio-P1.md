# Relatório · Pacote P1 v1
De: DevOps · Para: PO · Tipo: entrega

## Status
| T | Status | Observação |
|---|---|---|
| T1 | entregue | `DESIGN.md` pelo `frontend-autoral` |
| T2 | entregue | `src/Seletor.tsx`, `src/templates/registro.ts` |
| T3 | entregue | `src/templates/chapa41/` (cardápio, folha do item, comanda), `src/domain/pedido.ts`, `src/domain/mesa.ts` |
| T4 | entregue | `src/templates/chapa41/Acompanhamento.tsx`, `src/domain/cozinha.ts`, `estado.tsx` |
| T5 | entregue | `src/**/*.test.ts(x)`, `e2e/jornada.spec.ts` |
| T6 | entregue | run 47950575813 publicou a `main`; abrir a URL não foi possível pela rede desta sessão |
| T7 | entregue | `AGENTS.md` |

## Evidência
| Critério | Como foi verificado | Saída literal |
|---|---|---|
| T1.1 | leitura do `DESIGN.md` | seção 1 produto e inventário, seção 5 paleta com contraste (menor par de texto: `apoio` 6,14:1), seção 6 tipografia, seção 10 ícone, seção 11 wireframes das 5 telas |
| T1.2 | `node inspecionar.mjs http://localhost:4173/#/ --src src --app` e o mesmo para `#/chapa-41?mesa=12` | `RESULT: 0 FAIL, 0 WARN` (seletor) · `RESULT: 0 FAIL, 2 WARN` (cardápio; avisos justificados no `DESIGN.md` seção 13) |
| T2.1 | `npx vitest run --reporter=verbose` | `✓ 001 US1.1 — mostra exatamente 3 templates, cada um com nome e prévia` · `✓ 001 US1.2 — escolher o template 1 abre o cardápio da hamburgueria` · `✓ 001 US1.3 — templates 2 e 3 marcados "Em breve", sem link e anunciados como indisponíveis` · `✓ 001 US1.4 — "Trocar template" volta à página inicial` |
| T3.1 | `npx vitest run --reporter=verbose` | `✓ 002 US1.1 — o cardápio mostra a mesa da URL` · `✓ 002 US1.2 — sem mesa na URL mostra Mesa 7` · `✓ 002 US1.3 — itens por categoria com nome, descrição, preço e minutos` · `✓ 002 US1.4 — mesa inválida (texto, 0, maior que 99) vale a Mesa 7` · `✓ 002 US2.1 / US2.2 — adicionais com preço e total do item recalculado` · `✓ 002 US2.2 — (34,90 + bacon 5,00 + hambúrguer extra 9,00) × 2 = R$ 97,80` · `✓ 002 US2.3 / US2.4 — observação com contador e sugestões de um toque` · `✓ 002 US2.5 — quantidade não passa de 10 nem fica abaixo de 1` · `✓ 002 US3.1 / US3.2 / US3.3 — comanda com itens, total recalculado e espera prévia` · `✓ 002 US3.4 — enviar dá número ao pedido e abre o acompanhamento` · `✓ 002 US3.5 — comanda vazia não deixa enviar` |
| T4.1 | `npx vitest run --reporter=verbose` | `✓ 003 US1.1 — confirma "Pedido enviado" com número, mesa e itens` · `✓ 003 US1.2 — "Pedir mais" volta ao cardápio e o novo pedido é outro` · `✓ 003 US2.1 — tempo do item = (tempo do item + adicionais) × quantidade` · `✓ 003 US2.2 — fila à frente com 30 min e pedido de 16 min → espera de 23 min` · `✓ 003 US2.3 — mostra a espera e quantos pedidos estão à frente` · `✓ 003 US2.4 — a espera diminui com a cozinha e nunca fica negativa` · `✓ 003 US2.5 — no fim, a espera mostra Pronto e depois Entregue` · `✓ 003 US3.1 / US3.3 — etapas em ordem, com os tempos da spec` · `✓ 003 US3.2 — etapa atual destacada e anunciada ao leitor de tela` · `✓ 003 US4.1 / US4.2 — painel de simulação com pausar, avançar etapa e tempo real` · `✓ 003 US4.3 — pedidos fictícios entram na fila quando a carga cai` |
| T5.1 | `npm run check` | `Tests  41 passed (41)` · `✓ built in 150ms` · código de saída 0 |
| T5.2 | `npm run test:e2e` | `✓ [celular-390] › T5.2 — escolher template → personalizar → enviar → Entregue` · `✓ [desktop-1440] › T5.2 …` · `4 passed (36.0s)` |
| T5.3 | `AxeBuilder.analyze()` dentro do e2e, nas telas seletor, cardápio, item e acompanhamento | 0 violação `serious`/`critical` (a asserção `toEqual([])` passou nos 2 projetos) |
| T6.1 | run 47949965202 do workflow "Verificar e publicar", evento `push` na `main` (merge do PR 1) | `verificar: success` · `publicar: failure` · `##[error]Creating Pages deployment failed` · `##[error]HttpError: Not Found` · depois de habilitar o Pages, run 47950575813 (merge do PR 2): `verificar: success` · `publicar: success` · URL do deploy `https://igorseberino.github.io/templates-cardapio/` |
| T6.2 | run 47949675660 do workflow "Verificar e publicar", evento `pull_request` | `verificar: success` · `Testes, tipos e build: success` · `Jornada e acessibilidade (e2e): success` · `publicar: skipped` |
| T7.1 | leitura do `AGENTS.md` | seções "Onde mora cada decisão" (plano, specs, `DESIGN.md`), "Fluxo de trabalho" (PO → DevOps → autoral/code → QA → aceite) e "Comandos" (`npm run check`, `npm run test:e2e`) |

## Fora do pacote
- `README.md` foi escrito e **removido** antes do commit: nenhum R pede; fica como sugestão ao dono do produto.
- `src/test/setup.ts`, `vite.config.ts`, `tsconfig*.json`, `playwright.config.ts`: infraestrutura de T5/T6.
- Commit-base na `main` só com `.gitignore`: o repositório estava vazio e o PR precisa de uma base.

## Divergências e perguntas
- Defeito achado pelo QA e corrigido: o trilho rolável não recebia foco por teclado (`scrollable-region-focusable`); agora tem `tabIndex=0`.
- Acervos de imagem abertos não estavam acessíveis na rede da sessão; a direção de arte usou ilustração desenhada dos dados (`DESIGN.md` seção 8).
- A fonte de texto foi trocada de Atkinson Hyperlegible para Libre Franklin na revisão visual (zero cortado nos preços).
- Não foi possível consultar a configuração do Pages pela API nesta sessão. O `Not Found` do `deploy-pages` costuma indicar que o Pages não está habilitado com fonte "GitHub Actions" (hipótese, não conferida).
- O PR 1 foi mergeado antes do commit com este relatório e o parecer; eles entram por um PR separado.
