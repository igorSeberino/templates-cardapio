# Templates de cardápio · Plano

Dono do produto: o solicitante (agência que apresenta o protótipo ao cliente).
Estado: P1 aceito ([parecer do P1](parecer-P1.md)); P2 v1 devolvido só na T13.5, T14 com ressalva ([parecer do P2](parecer-P2.md)).
Agente responsável por este plano: `product-owner` (mandasTeam). Pacote vigente: [P2 v1](pacote-P2.md).
Processo, mapa da documentação e rastreabilidade: [docs/sdd.md](../sdd.md).

## 0. MVP

Hipótese H1, métrica, parada, jornada crítica, corte e riscos: [docs/mvp.md](../mvp.md) (D11).

## 1. Fontes

| Fonte | O que fixa |
|---|---|
| F1 · pedido do solicitante na sessão de abertura do projeto | R1–R12 |
| F2 · respostas do solicitante às perguntas de esclarecimento | R13, R14, R15, R16 |
| F3 · mensagem do dono do produto na sessão de revisão: "Faça uma revisão, agora usando os agentes da maneira correta. Melhore a documentação primeiramente, foi a primeira coisa que achei fraca no projeto. Não tem sequer um README. Cade o documento de MVP? E o SDD? Só tem docs/plano." | R17–R21 |

## 2. Requisitos

| R | Trecho literal (fonte) | Onde é atendido |
|---|---|---|
| R1 | "protótipo apresentável ao cliente de um cardápio digital" (F1) | T2 · T3 · T4 · T5 |
| R2 | "que será hospedado" (F1) | T6 · T14 |
| R3 | "opção de escolher entre três templates de cardápio para visualização" (F1) | T2 · spec 001 |
| R4 | "vamos nos preocupar apenas com o primeiro por enquanto" (F1) | T2 (US1.3) · Fora do escopo |
| R5 | "O template será de uma hamburgueria fictícia" (F1) | T1 · T3 |
| R6 | "Deve conter os itens dos pedidos" (F1) | T3 · spec 002 US1, US3 |
| R7 | "itens e adicionais de cada item (hambúrguer, bacon, etc..)" (F1) | T3 · spec 002 US2 |
| R8 | "observação do item (tirar cebola, carne mal passada, etc..)" (F1) | T3 · spec 002 US2 |
| R9 | "resposta de pedido enviado (acompanhamento)" (F1) | T4 · spec 003 US1 |
| R10 | "tempo médio de espera (cada item já tem programado quanto tempo leva mais ou menos, o que vai somando no tempo de espera global do restaurante, informando à cada cliente o tempo de espera real do seu pedido)" (F1) | T4 · spec 003 US2 |
| R11 | "resposta real do estado do pedido (enviado, preparando, etc..)" (F1) | T4 · spec 003 US3 |
| R12 | "No protótipo tudo isso fica simulado, apenas para visualização" (F1) | D2 · T4 |
| R13 | "Crie um AGENTS.md, pois utilizarei também o Codex" (F1) | T7 · T11 |
| R14 | "Utilize https://github.com/mandasTeam/product-owner para iniciar, documentar e orquestrar o projeto com o restante dos agentes do mandasteam, utilizando SDD e o MVP do produto" (F1) + repositórios `frontend-autoral`, `devops-agent`, `qa-agent`, `frontend-code` (F2) | este plano · `specs/` · T7 · T8 · T9 · T11 |
| R15 | Hospedagem: "GitHub Pages" (F2) | T6 · T14 |
| R16 | Contexto do pedido: "Mesa (QR code)" (F2) | T3 (US1.4) · D4 |
| R17 | "Não tem sequer um README." (F3) | T10 · D13 |
| R18 | "Cade o documento de MVP?" (F3) | T8 · D11 |
| R19 | "E o SDD? Só tem docs/plano." (F3) | T9 · D12 · D14 |
| R20 | "Faça uma revisão" · "Melhore a documentação primeiramente, foi a primeira coisa que achei fraca no projeto." (F3) | T8–T14 · D15 · D16 |
| R21 | "agora usando os agentes da maneira correta" (F3) | D17 · T13 · pacote P2 |

## 3. Decisões

| D | Decisão | Quem | Motivo | Descartado |
|---|---|---|---|---|
| D1 | SPA estática em Vite + React + TypeScript, sem backend | agente (DevOps/frontend-code) | GitHub Pages só serve arquivos estáticos (R15); é a stack coberta pelas skills do `frontend-code` | Next.js (SSR não roda no Pages); HTML puro (o fluxo tem estado demais) |
| D2 | Toda a operação do restaurante é simulada no navegador: uma fila fictícia de pedidos de outras mesas e uma cozinha que avança os status sozinha | agente | R12: "tudo isso fica simulado" | backend falso com API |
| D3 | Tempo do pedido = soma de (tempo de preparo do item + tempo dos adicionais) × quantidade; espera do cliente = carga da fila à frente dele + tempo do próprio pedido, dividida pelo número de chapas da cozinha (2) e arredondada para cima | agente | R10 pede que os tempos "vão somando" na fila global; as 2 chapas evitam esperas irreais numa demonstração | soma sem chapas (pedido de 3 lanches daria 40+ min); tempo fixo por pedido (não é "real") |
| D4 | Mesa identificada pela URL (`?mesa=12`), como faria o QR code; sem parâmetro, mesa 7 | agente | R16; o QR code de verdade só aponta para uma URL | tela pedindo o número da mesa |
| D5 | Relógio da simulação acelerado (1 minuto simulado = 1 segundo) com controle de apresentação para pausar, avançar etapa e voltar ao tempo real | agente | numa apresentação ninguém espera 25 min para ver "Pronto" | só tempo real |
| D6 | Etapas do pedido: Enviado → Confirmado pela cozinha → Preparando → Pronto → Entregue na mesa | agente | R11 cita "enviado, preparando, etc." | — |
| D7 | Templates 2 e 3 aparecem no seletor como "em breve", não clicáveis | agente | R3 pede a escolha entre três; R4 limita a construção ao primeiro | esconder os dois |
| D8 | Nome, cardápio, preços e tempos de preparo são fictícios e ficam num único arquivo de dados do template | agente | R5; o cliente real troca só esse arquivo | — |
| D9 | Métrica, medição e parada da H1 (em [docs/mvp.md](../mvp.md)) | agente | o solicitante não deu métrica; é barata de reverter | — |
| D10 | Direção de arte própria do template no `DESIGN.md`, feita pelo `frontend-autoral` | agente | R1 "apresentável"; o fluxo do mandasTeam põe a aparência com o `frontend-autoral` | — |
| D11 | O MVP mora em `docs/mvp.md`, escrito pelo `product-owner`; a hipótese sai do §0 deste plano, que passa a apontar para lá | agente | R18; fonte única: hipótese em dois lugares diverge | manter no §0 e copiar para o documento |
| D12 | O processo SDD mora em `docs/sdd.md`, escrito pelo `product-owner`: ciclo, mapa da documentação, ids e rastreabilidade, comandos de conferência. As seções "Onde mora cada decisão" e "Fluxo de trabalho" do `AGENTS.md` passam a apontar para lá | agente | R19; o `AGENTS.md` e o documento novo diriam a mesma coisa | arquivo de "constituição" separado; manter o fluxo nos dois |
| D13 | `README.md` na raiz: o que é o protótipo, URL publicada, o que é simulado, como rodar e onde está a documentação. Os comandos passam a morar no README; o `AGENTS.md` aponta para eles. Escrito pelo executor que o DevOps indicar | agente | R17; o README é a entrada de quem chega ao repositório, e comando em dois arquivos diverge | README com o processo ou as decisões (já moram em `docs/sdd.md` e neste plano) |
| D14 | O índice da documentação é o §1 de `docs/sdd.md`; não há `docs/README.md` | agente | R19 ("Só tem docs/plano"); um índice só | um índice em `docs/README.md` e outro no README da raiz |
| D15 | O termo do produto é "comanda" (como na tela e nos testes); a spec 002 deixa de dizer "sacola" | agente | R20: a spec dizia "sacola", a tela e os testes "comanda" (`src/telas.test.tsx`: "Sua comanda está vazia") | renomear a tela para "sacola" |
| D16 | O P2 cobre só a documentação; revisão de código, testes e design fica para depois do aceite do P2 | agente | R20 "documentação primeiramente" | revisar tudo no mesmo pacote |
| D17 | Autoria no P2: o `product-owner` escreve os artefatos de produto (plano, specs, `docs/mvp.md`, `docs/sdd.md`) e os entrega prontos no pacote; README, `AGENTS.md`, verificação e publicação vão ao DevOps, que distribui; o `qa` verifica o que outro agente escreveu | agente | R21; no P1 a T7 tinha dois responsáveis ("`product-owner` + `devops`") e o README foi escrito e desfeito fora de tarefa | o PO escrever o README |
| D18 | Pacote, relatório e parecer aceitos são registros e não são reescritos; correção entra no pacote seguinte e cita o item | agente | R20: reescrever o P1 apagaria a evidência do aceite | corrigir o P1 no lugar |

## 4. Fora do escopo

- Templates 2 e 3 construídos — R4.
- Pagamento, conta, divisão da conta, gorjeta — nenhum R pede; na mesa o pagamento é no fim.
- Login e cadastro do cliente — a mesa identifica o pedido (D4).
- Painel da cozinha e do garçom, administração do cardápio — o protótipo mostra só o lado do cliente; a cozinha é simulada (D2).
- Backend, banco de dados, notificações push, impressão na cozinha — R12.
- Delivery e retirada — R16 fixou mesa.
- Vários idiomas, modo escuro, PWA instalável, analytics — nenhum R pede.
- Domínio próprio — R15 fixou GitHub Pages.
- Revisão de código, testes e design no P2 — D16; entra num pacote seguinte se o dono confirmar.
- `docs/README.md` ou outro índice além do §1 de `docs/sdd.md` — D14.
- Site de documentação (MkDocs, Docusaurus, wiki do GitHub) — nenhum R pede; markdown no repositório basta.
- No README: selos, GIF ou capturas de tela, licença, guia de contribuição, changelog — nenhum R pede; o repositório é de um protótipo de agência.
- Corrigir os achados do auditor em `.agents/`, `.claude/skills/` e `.codex/` — são cópias geradas dos repositórios mandasTeam ("Gerado por … Não edite"); a correção é no repositório de origem.
- Unificar `.agents/skills` e `.claude/skills` — R13: Codex e Claude Code leem pastas diferentes.
- Reescrever pacote, relatório ou parecer do P1 — D18.

## 5. Tarefas

| T | Entrega | Atende | Responsável | Bloqueada por |
|---|---|---|---|---|
| T1 | Direção de arte (`DESIGN.md`), nome e marca da hamburgueria fictícia | R1, R5, D10 | `frontend-autoral` | — |
| T2 | Seletor de templates (spec 001) | R3, R4, D7 | `frontend-code` | T1 |
| T3 | Cardápio e montagem do pedido na mesa (spec 002) | R5–R8, R16, D4, D8 | `frontend-code` | T1 |
| T4 | Pedido enviado e acompanhamento com status e espera (spec 003) | R9–R12, D2, D3, D5, D6 | `frontend-code` | T3 |
| T5 | Verificação: testes dos critérios e gates (testes, tipos, build, e2e, acessibilidade) | R1 | `qa` | T2, T3, T4 |
| T6 | CI e publicação no GitHub Pages | R2, R15, D1 | `devops` | T5 |
| T7 | `AGENTS.md` para Codex e demais agentes, apontando para este plano e o fluxo do mandasTeam | R13, R14 | `product-owner` + `devops` | — |
| T8 | Documento de MVP (`docs/mvp.md`) e §0 do plano apontando para ele | R14, R18, D11 | `product-owner` (entregue no P2) | — |
| T9 | Documento do processo SDD (`docs/sdd.md`) | R14, R19, R20, D12, D14 | `product-owner` (entregue no P2) | — |
| T10 | `README.md` | R17, D13 | DevOps distribui | T8, T9 |
| T11 | `AGENTS.md` revisado: caminhos das fichas, processo e comandos apontando para a fonte única | R13, R14, R20, D12, D13 | DevOps distribui | T9, T10 |
| T12 | Spec 002 com o termo "comanda" | R20, D15 | `product-owner` (entregue no P2) | — |
| T13 | Verificação da documentação: links, rastreabilidade, auditor, gates | R20, R21, D17 | `qa`, pelo DevOps | T10, T11 |
| T14 | Evidência de que a URL publicada abre o seletor (ressalva do parecer do P1) | R2, R15, R20 | `devops` | — |

Grafo: `T1 → {T2, T3} → T4 → T5 → T6`; `T7` independente (P1, aceitas).
P2: `{T8, T9} → T10 → T11 → T13`; `T12` e `T14` independentes.

Critérios de aceite: nas specs (`specs/00x-*/spec.md`, ids `US`) e nos pacotes [P1](pacote-P1.md) e [P2](pacote-P2.md) (ids `T`).

## 6. Pronto

- [x] `npm run check` → testes, tipos e build sem erro
- [x] `npm run test:e2e` → jornada completa passando
- [ ] URL do GitHub Pages abre o seletor e a jornada roda no celular (390 px) — T14
- [ ] Comando de rastreabilidade de `docs/sdd.md` §4 → última linha termina em `sem teste: 0` — T13
- [ ] Comando de links de `docs/sdd.md` §4 → `links quebrados: 0` — T13
