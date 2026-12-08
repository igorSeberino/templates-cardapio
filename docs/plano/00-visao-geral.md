# Templates de cardápio · Plano

Dono do produto: o solicitante (agência que apresenta o protótipo ao cliente).
Estado: ver o [parecer do P1](parecer-P1.md) (R aceitos e abertos).
Agente responsável por este plano: `product-owner` (mandasTeam). Pacote vigente: [P1 v1](pacote-P1.md).

## 0. Hipótese (MVP)

H1: Para o dono de restaurante que avalia contratar um cardápio digital, que hoje não vê como o
cliente na mesa faria e acompanharia o pedido, um protótipo navegável de ponta a ponta (cardápio →
personalização → envio → acompanhamento com tempo de espera) faz ele entender e aprovar a proposta.
Métrica: o cliente percorre a jornada inteira na apresentação, sem ajuda, e aprova seguir para o
desenvolvimento real. Parada: se o cliente não entender o tempo de espera ou o status, revisar a
tela de acompanhamento antes dos templates 2 e 3. *(Métrica e parada: decisão do agente, D9.)*

Jornada: escolher template → montar o pedido (item, adicionais, observação) → enviar →
acompanhar status e tempo de espera.

## 1. Fontes

| Fonte | O que fixa |
|---|---|
| F1 · pedido do solicitante na sessão de abertura do projeto | R1–R12 |
| F2 · respostas do solicitante às perguntas de esclarecimento | R13, R14, R15, R16 |

## 2. Requisitos

| R | Trecho literal (fonte) | Onde é atendido |
|---|---|---|
| R1 | "protótipo apresentável ao cliente de um cardápio digital" (F1) | T2 · T3 · T4 · T5 |
| R2 | "que será hospedado" (F1) | T6 |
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
| R13 | "Crie um AGENTS.md, pois utilizarei também o Codex" (F1) | T7 |
| R14 | "Utilize https://github.com/mandasTeam/product-owner para iniciar, documentar e orquestrar o projeto com o restante dos agentes do mandasteam, utilizando SDD e o MVP do produto" (F1) + repositórios `frontend-autoral`, `devops-agent`, `qa-agent`, `frontend-code` (F2) | este plano · `specs/` · T7 |
| R15 | Hospedagem: "GitHub Pages" (F2) | T6 |
| R16 | Contexto do pedido: "Mesa (QR code)" (F2) | T3 (US1.4) · D4 |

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
| D9 | Métrica e parada da H1 | agente | o solicitante não deu métrica; é barata de reverter | — |
| D10 | Direção de arte própria do template no `DESIGN.md`, feita pelo `frontend-autoral` | agente | R1 "apresentável"; o fluxo do mandasTeam põe a aparência com o `frontend-autoral` | — |

## 4. Fora do escopo

- Templates 2 e 3 construídos — R4.
- Pagamento, conta, divisão da conta, gorjeta — nenhum R pede; na mesa o pagamento é no fim.
- Login e cadastro do cliente — a mesa identifica o pedido (D4).
- Painel da cozinha e do garçom, administração do cardápio — o protótipo mostra só o lado do cliente; a cozinha é simulada (D2).
- Backend, banco de dados, notificações push, impressão na cozinha — R12.
- Delivery e retirada — R16 fixou mesa.
- Vários idiomas, modo escuro, PWA instalável, analytics — nenhum R pede.
- Domínio próprio — R15 fixou GitHub Pages.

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

Grafo: `T1 → {T2, T3} → T4 → T5 → T6`; `T7` independente.

Critérios de aceite: nas specs (`specs/00x-*/spec.md`, ids `US`) e no [pacote P1](pacote-P1.md) (ids `T`).

## 6. Pronto

- [x] `npm run check` → testes, tipos e build sem erro
- [x] `npm run test:e2e` → jornada completa passando
- [ ] URL do GitHub Pages abre o seletor e a jornada roda no celular (390 px)
