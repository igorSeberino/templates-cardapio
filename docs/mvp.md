# Templates de cardápio · MVP

Atende: R14, R18 · D9, D11 · Plano: [docs/plano/00-visao-geral.md](plano/00-visao-geral.md)
Dono deste documento: `product-owner`. É a fonte única da hipótese, da métrica e do corte; o plano
aponta para cá.

## Hipótese

H1: Para o dono de restaurante que avalia contratar um cardápio digital, que hoje não vê como o
cliente na mesa faria e acompanharia o pedido, um protótipo navegável de ponta a ponta (cardápio →
personalização → envio → acompanhamento com tempo de espera) faz ele entender e aprovar a proposta.

## Métrica e parada

- **Métrica:** o cliente percorre a jornada inteira na apresentação, sem ajuda, e aprova seguir para
  o desenvolvimento real. Medido por quem apresenta, que anota as duas coisas (concluiu sem ajuda ·
  aprovou) ao fim da apresentação.
- **Parada:** se o cliente não entender o tempo de espera ou o status, revisar a tela de
  acompanhamento antes de construir os templates 2 e 3.

Métrica, medição e parada são **decisão do agente** (D9): o solicitante não deu métrica.

## Jornada crítica

escolher template → montar o pedido (item, adicionais, observação) → enviar → acompanhar status e
tempo de espera.

| Passo | Spec | Sem este passo, H1 ainda pode ser testada? |
|---|---|---|
| Escolher template | [001](../specs/001-seletor-templates/spec.md) | não: R3 pede a escolha entre três |
| Montar o pedido | [002](../specs/002-pedido-mesa/spec.md) | não: é o que o cliente faz na mesa |
| Enviar | [002](../specs/002-pedido-mesa/spec.md) US3 | não: sem envio não há acompanhamento |
| Acompanhar status e espera | [003](../specs/003-acompanhamento/spec.md) | não: é a dor da hipótese |

## Corte

Cada pedido de produto do F1 e do F2 e onde ele foi parar. Os pedidos de processo (R13 `AGENTS.md`,
R14 mandasTeam, SDD e MVP) não entram na hipótese: estão em [docs/sdd.md](sdd.md). O motivo de cada item fora do MVP está no "Fora do escopo"
do plano ([§4](plano/00-visao-geral.md#4-fora-do-escopo)); aqui não se repete.

| Pedido (F1, F2) | Destino | R |
|---|---|---|
| Protótipo apresentável ao cliente | MVP | R1 |
| Hospedado (GitHub Pages) | MVP: a apresentação abre pela URL | R2, R15 |
| Escolher entre três templates | MVP (só o 1 construído; 2 e 3 "em breve", D7) | R3, R4 |
| Hamburgueria fictícia | MVP | R5 |
| Itens, adicionais e observação | MVP | R6, R7, R8 |
| Pedido enviado e acompanhamento | MVP | R9 |
| Tempo de espera somado na fila global | MVP | R10 |
| Estado do pedido (enviado, preparando…) | MVP | R11 |
| Operação real do restaurante | Descartada no protótipo: tudo simulado (D2) | R12 |
| Templates 2 e 3 construídos | Depois | R4 |
| Pagamento, login, painel da cozinha, backend, delivery e o resto do §4 | Fora (plano §4) | — |

## Riscos

Hipóteses do agente, sem fonte; cada uma diz o que observar na apresentação.

| Suposição que derruba H1 se for falsa | Como o protótipo testa | O que observar |
|---|---|---|
| O cliente entende que a espera é estimada pela fila da cozinha | a tela mostra a espera e "N pedidos à frente" (spec 003 US2.3) | o cliente pergunta de onde vem o número? |
| A simulação acelerada não confunde | o painel diz que é simulação (spec 003 US4.1) | o cliente acha que o tempo é real? |
| O lado do cliente basta para decidir | só o lado do cliente existe (D2) | o cliente pede para ver a cozinha? Se pedir, vira pedido de mudança |
