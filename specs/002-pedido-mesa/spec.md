# 002 · Cardápio e pedido na mesa (template 1 · hamburgueria)
Atende: R5, R6, R7, R8, R16, D4, D8, D15 · Plano: docs/plano/00-visao-geral.md

## Histórias

### US1 · Ver o cardápio da mesa (P1)
O cliente lê o QR code da mesa e vê o cardápio da hamburgueria fictícia.
Teste independente: abrir o cardápio com `?mesa=12`.

- US1.1 — Dado o endereço com `mesa=12`, então o cardápio mostra "Mesa 12".
- US1.2 — Dado o endereço sem número de mesa, então o cardápio mostra "Mesa 7".
- US1.3 — Então o cardápio mostra os itens agrupados por categoria (lanches, acompanhamentos, bebidas, sobremesas), cada item com nome, descrição, preço em reais (formato `R$ 34,90`) e tempo médio de preparo em minutos.
- US1.4 — Dado um número de mesa inválido (não numérico, 0 ou maior que 99), então vale a Mesa 7.

### US2 · Personalizar um item (P1)
O cliente escolhe um item, adiciona extras (hambúrguer a mais, bacon, cheddar…), quantidade e uma observação livre (tirar cebola, carne mal passada…).
Teste independente: personalizar um lanche e conferir o preço.

- US2.1 — Dado um lanche, quando o cliente abre o item, então vê a lista de adicionais com o preço de cada um.
- US2.2 — Quando o cliente marca adicionais e muda a quantidade, então o total do item mostra (preço base + soma dos adicionais) × quantidade. Exemplo: lanche R$ 34,90 + bacon R$ 5,00 + hambúrguer extra R$ 9,00, quantidade 2 → `R$ 97,80`.
- US2.3 — Então o cliente pode escrever uma observação de até 140 caracteres; o contador mostra quantos restam.
- US2.4 — Então há sugestões de observação de um toque ("Sem cebola", "Carne mal passada", "Carne ao ponto", "Carne bem passada") que entram no texto da observação.
- US2.5 — A quantidade vai de 1 a 10.

### US3 · Revisar e enviar o pedido (P1)
Teste independente: montar um pedido com dois itens e enviar.

- US3.1 — Dado itens adicionados, então a comanda mostra cada item com quantidade, adicionais, observação e subtotal, e o total do pedido.
- US3.2 — Quando o cliente remove um item ou muda a quantidade na comanda, então o total é recalculado.
- US3.3 — Então a comanda mostra a estimativa de espera do pedido antes de enviar (regra da spec 003, US2).
- US3.4 — Quando o cliente envia, então o pedido recebe um número e abre o acompanhamento (spec 003).
- US3.5 — Se a comanda está vazia, então o envio não está disponível e a comanda diz que está vazia.

## Casos de borda
- Observação com 141 caracteres → não é aceita além de 140.
- Mesmo item com adicionais diferentes → linhas separadas na comanda.
- Mesmo item com os mesmos adicionais e a mesma observação → soma na mesma linha.

## Entidades
- Item do cardápio: nome, descrição, categoria, preço, tempo de preparo (min), adicionais permitidos.
- Adicional: nome, preço, tempo extra de preparo (min).
- Item do pedido: item, adicionais escolhidos, quantidade, observação.
- Pedido: número, mesa, itens, total, hora de envio.
- Comanda: os itens do pedido antes do envio, com o total (a seção "11.4 Comanda (sacola)" do [`DESIGN.md`](../../DESIGN.md) também a chama de "sacola"; na tela e nos testes o termo é "comanda", D15).

## Sucesso
- Um cliente monta e envia um lanche personalizado em até 6 toques a partir do cardápio.
