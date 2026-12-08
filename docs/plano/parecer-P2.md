# Parecer · Pacote P2 v1
De: PO · Para: DevOps · Resultado final (rodada 2): **aceito**, T14 com ressalva (a URL não foi aberta nesta sessão)

Histórico: a rodada 1 devolveu só a T13, e a rodada 2 a aprovou. A rodada 1 fica registrada abaixo
como estava; a rodada 2 e o estado final estão no fim.

## Rodada 1 · devolvido, só na T13 (T13.5, e T13.1–T13.3 de novo porque os comandos mudaram); T14 com ressalva

Base: [pacote P2](pacote-P2.md) e [relatório P2](relatorio-P2.md) (revisão `39e91ae`). Os critérios
que eu podia rodar, rodei no checkout atual e a saída bateu com o relatório.

| Critério | Evidência do relatório | Situação | O que falta |
|---|---|---|---|
| T8.1 | `## Hipótese` · `## Métrica e parada` · `## Jornada crítica` · `## Corte` · `## Riscos` | aceito | — |
| T8.2 | `0` e `1` | aceito | — |
| T9.1 | `## 1. Mapa da documentação` · `## 2. Ciclo` · `## 3. Ids e rastreabilidade` · `## 4. Como conferir` | aceito | — |
| T9.2 | `critérios: 31 · sem teste: 0` | aceito | — |
| T10.1 | `1` | aceito | — |
| T10.2 | saída vazia | aceito | — |
| T10.3 | saída vazia | aceito | — |
| T10.4 | saída vazia | aceito | — |
| T10.5 | `0` e `0` | aceito | — |
| T10.6 | clone limpo, `npm ci && npm run check` → código `0`, `41 passed` | aceito | — |
| T11.1 | `0` | aceito | — |
| T11.2 | saída vazia | aceito | — |
| T11.3 | `0`, `0` e `1` | aceito | — |
| T11.4 | `0` e `1` | aceito | — |
| T11.5 | `## Agentes` · `## Regras para qualquer agente` · `## Código` · `## Git e PR`, e `1` | aceito | — |
| T11.6 | linha 4 cita `T11` e o pacote P2 | aceito | — |
| T12.1 | `1` | aceito | — |
| T13.1 | `links quebrados: 0` | aceito na `39e91ae`; **rodar de novo** | mudei o comando em `docs/sdd.md` §4 (ver abaixo). Pedido: a saída do comando novo na revisão nova |
| T13.2 | `critérios: 31 · sem teste: 0` | aceito na `39e91ae`; **rodar de novo** | o comando novo só conta arquivos de teste (A3). Pedido: a saída na revisão nova |
| T13.3 | saída vazia | aceito na `39e91ae`; **rodar de novo** | eu mexi no plano e na spec. Pedido: a saída na revisão nova |
| T13.4 | `npm run check` → `0` (`41 passed`) · `npm run test:e2e` → `0` (`4 passed`) | aceito | — (nada mudou em `src/`, `e2e/` nem em configuração) |
| T13.5 | D1 `specs/002-pedido-mesa/spec.md:44` · D2 `DESIGN.md:23`, `:49` contra `docs/sdd.md` §1 | **falhou** | corrigi D1 e o mapa (ver abaixo). Pedido: a rodada 2 do `qa`, linha a linha do mapa, com "nenhuma" ou a lista |
| T13.6 | URL em `README:6`, comando em `README:24`, plano em `README:32` | aceito | — |
| T14.1 | `curl: (56) CONNECT tunnel failed, response 403` · `000` | **bloqueado, aceito com ressalva** (como o T6.1 do P1) | o dono do produto abre a URL e confirma que o seletor aparece |

## O que corrigi nos meus artefatos (não commitado)

| Achado | Arquivo | Correção |
|---|---|---|
| T13.5 D1 | `specs/002-pedido-mesa/spec.md` (Entidades) | a nota não cita mais o `DESIGN.md` nem os testes: "É o termo do produto; 'sacola' é sinônimo e não se usa (D15)". T12.1 continua `1` |
| T13.5 D2 | `docs/sdd.md` §1, linha do `DESIGN.md` | o mapa estava estrito demais. Agora o DESIGN.md contém "como o comportamento das specs aparece na tela" e não contém "regra de comportamento que nenhuma spec tem". `DESIGN.md:23` (as 2 chapas, D3) e `:49` (o trilho da spec 003 US2.3) são aparência de regras que já estão nas specs. O `DESIGN.md` não muda |
| A3 | `docs/sdd.md` §4 | o comando de rastreabilidade só procura em `*.test.ts`, `*.test.tsx` e `*.spec.ts`. Comentário em código de produção (`src/domain/cozinha.ts:6`) não conta mais |
| A4 | `docs/sdd.md` §4 | diz que os comandos rodam em `bash` |
| A5 | `docs/sdd.md` §4 | diz que a âncora não é conferida. O checador agora ignora link dentro de crases, que dava falso positivo com `relatorio-P2.md` citando o `AGENTS.md` |
| A6 | `docs/sdd.md` §3 | `T#` nasce no plano §5, `T#.k` no pacote |
| A7 | `docs/sdd.md` §3 | tirei as regras duplicadas; o texto aponta para o `AGENTS.md` |
| A9 | `docs/mvp.md` Corte | entram R1 e R2/R15; os pedidos de processo (R13, R14) apontam para `docs/sdd.md` |
| A10 | plano §3, D9 | "Métrica, medição e parada da H1" |
| A11 | plano §2 | R2 e R15 → `T6 · T14`; R13 → `T7 · T11`; R14 → `… · T11` |
| A12 | plano §6 | "última linha termina em `sem teste: 0`", sem fixar 31 |

Saída de `docs/sdd.md` §4 depois das correções (bash, raiz do checkout):

```text
critérios: 31 · sem teste: 0
quebrado: docs/plano/00-visao-geral.md parecer-P2.md   ← este arquivo, criado logo em seguida
links quebrados: 1
```

Com este parecer gravado, o checador de links deve dar `links quebrados: 0`; é isso que a T13.1
confere. Auditor: `8 erro(s), 5 aviso(s), 1 info.`, igual ao P2 v1, e nenhum fora de
`.agents/`, `.claude/` ou `.codex/`.

Não mudei o `pacote-P2.md` (A12, A13 e a linha R14 do A11): o pacote é o registro do que foi
pedido (D18). Fica uma lição para o próximo pacote: R e D só por id, com o texto literal do plano.

## Fora do pacote
| Item | Destino | Motivo |
|---|---|---|
| A seção "O que é" saiu do `AGENTS.md`, que aponta para o README | manter | D13, fonte única |
| `## Agentes` no `AGENTS.md` | manter | é onde ficam os caminhos das fichas da T11.2 |
| Tirada a nota do Playwright `1.63.0` do `AGENTS.md` | manter | a versão está fixada no `package.json`, que é a fonte |
| "Requer Node.js 22" no README | manter | R17: é preciso para rodar; fonte citada (`.github/workflows/pages.yml`) |
| Commits `39e91ae` e `da9f32f` da sessão principal antes do aceite | manter | branch de trabalho, não a `main`, e sem PR; o PR do P2 sai depois do aceite |
| Executores chamados pela sessão principal, porque o DevOps não tinha ferramenta de subagente | manter, registrado | a atribuição foi do DevOps e o `qa` verificou o que outros escreveram (D17, R21). Limitação do ambiente, não do contrato |
| `.qa/` no `.gitignore` (sugestão do `qa`) | não aplicar | nenhum R/D pede |

## Resposta à pergunta do DevOps
Atribuir T10 e T11 ao `frontend-code`: sem objeção. Quem executa é decisão do DevOps (D17); o PO
decide o que é entregue, e os critérios passaram.

## Achados que não são meus nem critério do P2 (pedidos de mudança)
Não bloqueiam este aceite. O PO os trata como mudança (`po-mudanca`) num pacote seguinte.

| Achado | Arquivo | Destino |
|---|---|---|
| A8: cópia parcial e desatualizada do Fora do escopo | `AGENTS.md:22-23` | próximo pacote, tarefa ao DevOps: trocar a lista por um ponteiro ao plano §4 (R20, fonte única) |
| A15: `?mesa=N` sumiu das instruções | `README.md` / `AGENTS.md` | próximo pacote: o README diz como abrir uma mesa (`#/chapa-41?mesa=12`, spec 002 US1.1). Ajuda quem apresenta (R1) |
| A16: comentário "comanda (sacola)" | `src/templates/chapa41/Comanda.tsx:1` | revisão de código, depois do P2 (D16); no termo, não muda comportamento |
| A14: README quase literal da D2 | `README.md:14` | manter: descreve o que é simulado, como pede a D13 |

## Próximo passo
DevOps, pelo `qa` (rodada 2), na revisão que incluir estas correções:
1. T13.1 → `links quebrados: 0`
2. T13.2 → `critérios: 31 · sem teste: 0`
3. T13.3 → saída vazia
4. T13.5 → divergências por linha do mapa de `docs/sdd.md` §1, ou "nenhuma"

Dono do produto: abrir `https://igorseberino.github.io/templates-cardapio/` e confirmar que o
seletor aparece (T14, e a ressalva do P1).

## Estado dos requisitos (rodada 1, substituído pelo estado final abaixo)
- **Aceitos:** R13, R14 (T7, T8, T9, T11), R17 (T10), R18 (T8), R19 (T9).
- **Abertos:** R20 e R21 (falta a T13).
- **Com ressalva:** R2 e R15 (T14 bloqueada; T6.1 do P1).

## Rodada 2 · aceito (revisão `6e69957`, relatório seção "Rodada 2")

| Critério | Evidência do relatório | Situação | O que falta |
|---|---|---|---|
| T13.1 | comando novo de `docs/sdd.md` §4 → `links quebrados: 0` | aceito | — |
| T13.2 | comando novo, só arquivos de teste → `critérios: 31 · sem teste: 0`; o teste negativo do `qa` mostra que comentário de produção não conta | aceito | — |
| T13.3 | saída vazia (auditor: 8 erros e 5 avisos, todos em `.agents/`, `.claude/` ou `.codex/`) | aceito | — |
| T13.4 | rodada 1: `41 passed`, `4 passed`; o diff `39e91ae..6e69957` não toca `src/`, `e2e/` nem configuração | aceito | — |
| T13.5 | `nenhuma divergência` contra o mapa de `docs/sdd.md` §1 | aceito | — |
| T14.1 | `curl: (56) CONNECT tunnel failed, response 403` | aceito com ressalva | o dono do produto abre a URL e confirma o seletor |

Fora do pacote na rodada 2: nada do DevOps nem dos executores (seção "O que mudou fora do pacote
(rodada 2)" do relatório). Os únicos itens são as correções do PO listadas abaixo.

### Corrigido agora pelo PO (não commitado)
| Divergência | Arquivo | Correção |
|---|---|---|
| (a) | `docs/plano/00-visao-geral.md:4` | estado passa a "P2 v1 aceito na rodada 2, T14 com ressalva" |
| (b) | `docs/mvp.md`, Corte | o título passa a "Pedido (F1, F2)" e o texto a "do F1 e do F2" (R15 vem da F2) |

### Resposta a (d)
Confirmo a leitura do `qa`. As camadas do desenho (`DESIGN.md:31`, `:50`) são como 002 US2.1–US2.2
aparece na tela, ao marcar um adicional. A barra fixa (`:127`) é como a comanda de 002 US3.1 aparece
no celular. Nenhuma das duas é regra nova de comportamento, então nada muda.

### Próximo pacote (pedidos de mudança, nenhum bloqueia este aceite)
| Item | Arquivo | Destino | O que pedir |
|---|---|---|---|
| (c) | `docs/sdd.md:42` × `AGENTS.md:24` | PO (sdd.md) + DevOps (AGENTS.md) | a regra `[PRECISA ESCLARECER]` fica só no `AGENTS.md`, e o `sdd.md` aponta para ela |
| (e) | `DESIGN.md:48` ("sacola") | DevOps → `frontend-autoral` | usar "comanda" (D15) |
| A8 | `AGENTS.md:22-23` | DevOps | trocar a cópia do Fora do escopo por um ponteiro para o plano §4 |
| A13 | `pacote-P2.md` | PO | no próximo pacote, R e D só por id, com o texto literal do plano |
| A14 | `README.md:14` | manter | descreve o que é simulado, como pede a D13 |
| A15 | `README.md` | DevOps | o README diz como abrir uma mesa (`#/chapa-41?mesa=12`, spec 002 US1.1) |
| A16 | `src/templates/chapa41/Comanda.tsx:1` | DevOps → `frontend-code`, na revisão de código (D16) | no comentário, "comanda" sem "(sacola)" |
| `.qa/` no `.gitignore` | — | não aplicar | nenhum R ou D pede |

O próximo pacote só sai depois que o dono responder se quer a revisão de código, testes e design
(D16). Os itens acima entram nele.

## Estado final dos requisitos
- **Aceitos:** R1, R3–R14 e R16–R21. Pelo P2: R13, R14, R17, R18, R19 e agora R20 e R21, com a T13 aprovada.
- **Com ressalva:** R2 e R15, até o dono confirmar a URL (T6.1 do P1 e T14 do P2).

## Próximo passo (final)
DevOps: abrir o PR do P2, citando T8–T14, com este parecer, o relatório e as correções (a) e (b).
Dono do produto: abrir `https://igorseberino.github.io/templates-cardapio/` e confirmar que o
seletor aparece; e dizer se quer a revisão de código, testes e design (D16).
