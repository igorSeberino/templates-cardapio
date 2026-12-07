# Direção de arte: Template 1 · Chapa 41 (hamburgueria fictícia)

Agente: `frontend-autoral` (mandasTeam). Atende: T1 do [pacote P1](docs/plano/pacote-P1.md) · R1, R5, D10.
Vale só para o template 1; o seletor de templates usa a mesma base neutra (§11.1).

## 1. Produto

- **O que é:** cardápio digital aberto pelo QR code da mesa; o cliente monta o pedido e acompanha a cozinha.
- **Para quem:** quem senta numa hamburgueria de bairro, com o celular numa mão; e o dono do restaurante, que assiste à apresentação.
- **Tarefa principal na tela:** escolher o lanche, personalizar e saber quanto tempo falta.
- **Tipo:** tela de app no celular (390 px é a largura principal), lida e rolada no cardápio.
- **Conteúdo real disponível:** nenhum; o restaurante é fictício (D8). Nomes, preços e tempos são amostras listadas em `src/templates/chapa41/cardapio.ts`.

**Inventário (amostras plausíveis da marca fictícia, para o cliente real trocar):**
1. O nome: **Chapa 41** — a chapa de ferro e o número da casa na rua.
2. Smash na chapa: a bola de carne prensada com a espátula até virar disco de borda crocante.
3. A **comanda** de papel com o número da mesa escrito a caneta.
4. O **trilho de comandas** sobre a chapa: os pedidos de todas as mesas, em fila, da esquerda para a direita.
5. A parede de **azulejo verde** atrás do balcão.
6. Papel manteiga embrulhando o lanche.
7. O lanche visto de lado: pão, carne, queijo derretendo, bacon — **camadas**.
8. Mostarda no pote de bico.
9. As duas chapas da cozinha (D3): o número que divide a espera.
10. O garçom levando a bandeja até a mesa: a última etapa.

## 2. Argumento

| # | Afirmação | Prova |
|---|---|---|
| 1 | Você sabe o que vai comer antes de pedir | cada lanche desenhado em camadas, com preço e minutos |
| 2 | O lanche é do seu jeito | as camadas mudam quando você soma bacon, carne ou cheddar |
| 3 | Você sabe quanto falta | a sua comanda no trilho, com as das outras mesas à frente e os minutos |

## 3. Conceito

**O balcão de uma hamburgueria de bairro visto da mesa: azulejo verde, comandas de papel presas no trilho, a chapa chiando.**

Parece: a comanda de papel com carbono; o trilho de comandas de inox de uma cozinha de lanchonete; o letreiro pintado à mão de bar de esquina.
Não parece: app de delivery vermelho e amarelo com fotos de banco; SaaS roxo com cards e glow; editorial creme com serifa e terracota.

Sorteio: não usado. Motivo: é tela de app no celular com conteúdo dado pelas specs; a composição sai das três telas da jornada, não de uma landing.

## 4. Ideia e assinatura

**Nesta tela, a comanda de papel e o trilho da cozinha viram o pedido e o acompanhamento.**
Teste do concorrente: um app de delivery não tem trilho nem mesa; a frase só vale para quem pede sentado, na casa — o contexto do R16.

Assinatura: **a comanda** — retângulo de papel (`comanda`) com borda inferior picotada, número da mesa no topo. Forte: a sacola e o acompanhamento. Sutil: o selo "Mesa 7" no topo do cardápio.
Coisa viva: **o trilho**. Na tela de acompanhamento, as comandas das outras mesas ficam presas à frente da sua; quando a cozinha termina uma, ela sai do trilho e a sua avança, e os minutos caem. Sem script: a lista de etapas em texto. Versão de polegar: o trilho rola na horizontal.
Coisa viva secundária, funcional: **o lanche em camadas**, desenhado a partir dos dados; marcar bacon põe uma fatia de bacon no desenho.

## 5. Paleta

Contrastes calculados com a fórmula de luminância relativa da WCAG 2.x.

| Token | Hex | Papel | Contraste |
|---|---|---|---|
| `rejunte` | `#E9ECE4` | fundo da página (o rejunte do azulejo) | — |
| `comanda` | `#FBFBF8` | superfície: comanda, folha do item (papel branco, sem amarelar) | — |
| `azulejo` | `#14453A` | barra superior, títulos, botão secundário | 9,05:1 sobre rejunte · 10,43:1 sobre comanda |
| `tinta` | `#1D1C18` | texto | 14,28:1 sobre rejunte · 16,45:1 sobre comanda |
| `apoio` | `#55574F` | texto de apoio, minutos | 6,14:1 sobre rejunte · 7,08:1 sobre comanda |
| `mostarda` | `#F0B23A` | acento: botão principal, etapa atual, alfinete da sua comanda | tinta sobre mostarda 9,04:1 · 5,73:1 sobre azulejo |
| `brasa` | `#A3341B` | "Agora" (a etapa em curso, no texto) | 5,74:1 sobre rejunte · 6,61:1 sobre comanda |

Regras: mostarda **nunca é texto** sobre fundo claro (1,85:1); aparece em 3 lugares (botão principal, etapa atual, alfinete). Azulejo é a parede: barra superior e títulos de categoria.

## 6. Tipografia

| Papel | Fonte | Pesos | Tamanhos (razão ≈ 1,25) |
|---|---|---|---|
| Display | Big Shoulders Display | 800 | 40 · 28 · 20 |
| Texto | Libre Franklin | 400, 700 | 16 · 14 |

Motivo: Big Shoulders vem de letreiro e placa urbana, condensada como letra pintada em parede; Libre Franklin é a gótica americana de cardápio de lanchonete, com números claros para ler preço e minutos com pouca luz na mesa. (A primeira escolha, Atkinson Hyperlegible, saiu na revisão das screenshots: o zero cortado fazia "R$ 34,90" parecer "34,9Ø".) Fontes empacotadas no projeto (`@fontsource`), sem depender de CDN.
Orçamento do título principal: "Chapa 41" = 8 caracteres; 40 px em 390 cabe em 1 linha.
Números com `font-variant-numeric: tabular-nums` (preço e minutos alinhados).

## 7. Grade, espaço e forma

- Grade: coluna única de até 560 px centrada no desktop; margens laterais de 20 px no celular, iguais dos dois lados. No desktop ≥ 1024 px, a sacola vira coluna fixa à direita (cardápio 560 + sacola 360).
- Espaço: escala 4 · 8 · 12 · 16 · 24 · 32 · 48. Dentro do item 8; entre itens 16; entre categorias 48.
- Forma: comanda reta, sem raio, com picote inferior (máscara em zigue-zague); botões com raio 6 (dedo e tampa de pote); folha do item com raio 16 só no topo (gaveta). Sombra só no que flutua: a folha do item e a barra da sacola.

## 8. Imagem

Fontes: **desenhadas do assunto** — cada lanche é uma pilha de camadas em SVG gerada dos dados (pão, carne, queijo, bacon, salada, molho). Acompanhamentos, bebidas e sobremesas têm uma silhueta própria simples.
Motivo: o restaurante é fictício (não há foto real); acervos abertos não estavam acessíveis na rede da sessão; foto de banco de imagem é clichê vetado.
Proporção: 4:3 no item, 1:1 na lista · Tratamento: chapado, 2 a 4 cores da paleta + cores dos ingredientes, contorno `tinta` de 2 px · Créditos: não há imagem de terceiros.

## 9. Movimento

Movimento só onde a cozinha mexe. A folha do item sobe de baixo (`240ms`, `cubic-bezier(.2,.8,.2,1)`) e a comanda que entra no trilho desce até o lugar (`300ms`). A camada nova do lanche aparece sem animação (troca imediata, que já é a resposta ao toque). Pressão `scale(0.97)` em botões. Com `prefers-reduced-motion`: troca imediata, sem deslocamento.

## 10. Ícone

Favicon: a comanda com "41" escrito, em azulejo sobre comanda, SVG próprio (`public/favicon.svg`). Ícones de função (fechar, mais, menos, voltar) desenhados em SVG simples no projeto, sem biblioteca.

## 11. Seções

### 11.1 Seletor de templates (`/`)
```
┌───────────────────────────────┐
│ Templates de cardápio         │  título + 1 linha: escolha o modelo para apresentar
│ ┌─────────────┐               │
│ │ prévia 1    │ Chapa 41      │  lista vertical, prévia à esquerda (miniatura da tela)
│ │ (azulejo)   │ Hamburgueria  │  → abre
│ └─────────────┘               │
│ ┌─────────────┐ Template 2    │  apagado, selo "Em breve"
│ └─────────────┘               │
│ ┌─────────────┐ Template 3    │  apagado, selo "Em breve"
└───────────────────────────────┘
```
Lista e não grade: são 3 itens com texto; a prévia mostra a cara de cada um. Fundo neutro (rejunte), sem a marca de nenhum restaurante.

### 11.2 Cardápio (`/chapa-41?mesa=12`)
```
┌───────────────────────────────┐
│▓ CHAPA 41            [Mesa 12]▓│  barra azulejo; selo comanda com a mesa
│ ‹ Trocar template             │
│ Lanches · Acomp. · Bebidas …  │  abas de categoria fixas, rolam na horizontal
│ LANCHES                       │  título de categoria em display azulejo
│ ┌─────┐ Smash 41      R$34,90 │  lista: desenho 1:1, nome, descrição 2 linhas,
│ │pilha│ pão, 2 carnes…  ⏱ 10min│  preço e minutos alinhados à direita
│ └─────┘                       │
│ …                             │
│▒▒▒▒ Ver comanda · 3 itens R$… ▒│  barra fixa embaixo só com itens (celular)
└───────────────────────────────┘
```
Lista, porque cardápio é leitura linear e comparação de preço.

### 11.3 Item (folha que sobe)
```
┌───────────────────────────────┐
│        [ pilha grande ]       │  desenho 4:3 que ganha camadas
│ Smash 41                      │
│ descrição                     │
│ ADICIONAIS                    │  lista de caixas de seleção, preço à direita
│ [ ] Bacon            + R$5,00 │
│ OBSERVAÇÃO                    │  chips de sugestão + campo 140 car.
│ (Sem cebola)(Mal passada)     │
│ [________________] 112 restam │
│ [-] 1 [+]   [Adicionar R$34,90]│  quantidade + botão mostarda com total
└───────────────────────────────┘
```

### 11.4 Comanda (sacola)
```
┌───────────────────────────────┐
│ MESA 12 · comanda             │  papel com picote embaixo
│ 2× Smash 41          R$ 97,80 │  linhas de comanda: qtd, nome, adicionais, obs.
│    + bacon, + carne           │
│    "sem cebola"   [-] 2 [+] ✕ │
│ ───────────────────────────── │
│ Total               R$ 112,80 │
│ Fica pronto em ~23 min        │
│ [ Enviar para a cozinha ]     │  botão mostarda
└────╱╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲───┘
```

### 11.5 Acompanhamento (`/chapa-41/pedido/:numero`)
```
┌───────────────────────────────┐
│ Pedido enviado · nº 1043      │  confirmação
│ 23 min                        │  número grande display: a espera
│ 3 pedidos à frente            │
│ TRILHO ═══════════════════════│  trilho: comandas das outras mesas → a sua (alfinete mostarda)
│ [M3][M9][M5][ SUA M12 ]       │
│ ● Enviado  ● Confirmado  ◉ Preparando  ○ Pronto  ○ Entregue │  etapas em lista vertical no celular
│ Sua comanda (itens)           │
│ [Pedir mais]                  │
│ ┄ Simulação: 1 min = 1 s ┄ [⏸][⏭][tempo real] │ painel de apresentação, discreto
└───────────────────────────────┘
```
Vizinhas com formas diferentes: número grande → trilho horizontal → lista de etapas → comanda.

## 12. Faça / não faça

| Faça | Não faça |
|---|---|
| Comanda reta com picote, papel `comanda` | cards arredondados com sombra para todo item |
| Minutos sempre ao lado do preço | esconder o tempo de preparo |
| Mostarda só em 3 lugares | vermelho e amarelo de fast-food em tudo |
| Lanche desenhado em camadas | foto de banco de imagem ou caixa cinza |
| Etapas com texto, não só cor | barra de progresso com gradiente |

## 13. Teste de troca e exceções

Trocando "Chapa 41" por uma pizzaria, a comanda e o trilho ainda servem, mas as camadas do lanche não; trocando por um delivery, o trilho e a mesa deixam de fazer sentido. A direção é desta casa no salão.
Portão (`inspecionar.mjs --app`, 1440/768/390 px): **0 FAIL** no seletor e no cardápio. Avisos mantidos, com motivo:
- `app-title-size` no cardápio: o h1 é o letreiro da casa ("Chapa 41", 40 px), a única voz display grande da tela; o resto dos títulos fica em 28 e 20.
- `palette-cream` no cardápio: acusa o texto `#FBFBF8` sobre o azulejo; é branco de papel com croma quase nulo, não creme.
- Sombras (`taste-skill-ignore`): só na gaveta do item, na gaveta da comanda e na barra fixa, que flutuam de verdade.

A tela de acompanhamento depende de um pedido na sessão e não abre por URL direta no inspetor; foi conferida por screenshots do fluxo (Playwright, 390 e 1440 px) e pelo scan de acessibilidade do QA (T5.3).
