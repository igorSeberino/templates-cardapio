# 001 · Seletor de templates
Atende: R3, R4, D7 · Plano: docs/plano/00-visao-geral.md

## Histórias

### US1 · Escolher o template a visualizar (P1)
Quem apresenta o protótipo abre o site e escolhe qual modelo de cardápio mostrar ao cliente.
Teste independente: abrir a página inicial e entrar no template 1.

- US1.1 — Dado que a página inicial abriu, então ela mostra exatamente 3 opções de template, cada uma com nome e uma prévia.
- US1.2 — Dado o template 1 (hamburgueria), quando a pessoa o escolhe, então o cardápio da hamburgueria abre.
- US1.3 — Dado os templates 2 e 3, então cada um aparece marcado "Em breve" e não pode ser escolhido (não navega, e o leitor de tela anuncia que está indisponível).
- US1.4 — Dado que a pessoa está no cardápio, quando ela usa o link "Trocar template", então volta à página inicial.

## Casos de borda
- Endereço de template inexistente → volta à página inicial.

## Sucesso
- Do site aberto ao cardápio da hamburgueria em 1 toque.
