# 003 · Pedido enviado e acompanhamento
Atende: R9, R10, R11, R12, D2, D3, D5, D6 · Plano: docs/plano/00-visao-geral.md

## Histórias

### US1 · Confirmação de pedido enviado (P1)
Teste independente: enviar um pedido e ver a confirmação.

- US1.1 — Quando o pedido é enviado, então a tela confirma "Pedido enviado", com o número do pedido, a mesa e os itens.
- US1.2 — Então a tela permite voltar ao cardápio para pedir mais, e um novo pedido entra na fila como outro pedido.

### US2 · Tempo de espera real do pedido (P1)
Cada item tem um tempo de preparo; os pedidos de todas as mesas somam a carga da cozinha; cada cliente vê a espera do seu pedido.
Teste independente: com a fila em estado conhecido, enviar um pedido e conferir a espera.

- US2.1 — O tempo de preparo de um item do pedido é (tempo do item + soma do tempo extra dos adicionais) × quantidade.
- US2.2 — A espera do pedido é a carga restante dos pedidos que estão à frente na fila mais o tempo de preparo do próprio pedido, dividida por 2 (chapas da cozinha), arredondada para cima, em minutos. Exemplo: fila à frente com 30 min de carga, pedido com 16 min → espera de 23 min.
- US2.3 — Então a tela mostra a espera estimada do pedido e a carga da cozinha ("N pedidos à frente").
- US2.4 — Enquanto o pedido não está pronto, a espera mostrada diminui conforme a cozinha avança, e nunca fica negativa.
- US2.5 — Quando o pedido fica pronto, então a espera mostra "Pronto".

### US3 · Estado do pedido (P1)
- US3.1 — O pedido passa pelas etapas, nesta ordem: Enviado → Confirmado pela cozinha → Preparando → Pronto → Entregue na mesa.
- US3.2 — Então a tela mostra a etapa atual destacada, as concluídas marcadas e as futuras apagadas; a mudança de etapa é anunciada ao leitor de tela.
- US3.3 — O pedido vai a Confirmado 1 minuto depois do envio; a Preparando quando os pedidos à frente terminaram; a Pronto quando o próprio preparo terminou; a Entregue 2 minutos depois de Pronto.

### US4 · Controle de apresentação (P2)
Quem apresenta controla a simulação.
- US4.1 — Por padrão 1 minuto da simulação passa em 1 segundo, e a tela diz que é uma simulação.
- US4.2 — Então há controles para pausar/continuar, avançar para a próxima etapa e alternar entre acelerado e tempo real.
- US4.3 — Os pedidos fictícios de outras mesas entram na fila de tempos em tempos, para a carga não zerar durante a apresentação.

## Casos de borda
- Recarregar a página durante o acompanhamento → o pedido e a etapa continuam.
- Dois pedidos da mesma mesa → cada um com o seu número, a sua etapa e a sua espera; o segundo fica atrás do primeiro.

## Entidades
- Fila da cozinha: pedidos na ordem de envio, com o tempo de preparo restante de cada um.
- Etapa: uma das cinco de US3.1, com a hora em que começou.

## Sucesso
- Na apresentação, o pedido vai de Enviado a Entregue em menos de 1 minuto sem intervenção, com a espera diminuindo à vista.
