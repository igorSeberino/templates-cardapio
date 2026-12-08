# AGENTS.md

Instruções para agentes de código (Codex, Claude Code e os agentes do mandasTeam) neste repositório.
Atende: R13, R14, R20 · D12, D13 · T7 do pacote P1 e T11 do [pacote P2](docs/plano/pacote-P2.md).

O que é o protótipo, a URL publicada e os comandos (instalar, rodar, verificar): [README.md](README.md).
Onde mora cada decisão, o ciclo SDD e os ids:
[docs/sdd.md](docs/sdd.md). Não repita aqui o que está lá: aponte.

## Agentes

[`product-owner`](https://github.com/mandasTeam/product-owner) ·
[`devops-agent`](https://github.com/mandasTeam/devops-agent) ·
[`frontend-autoral` e `frontend-code`](https://github.com/mandasTeam/frontend-autoral) ·
[`qa-agent`](https://github.com/mandasTeam/qa-agent). Cada um tem a ficha, com contrato de entrada
e saída, em `.claude/agents/` (Claude Code) e `.codex/agents/` (Codex); a do QA também em
`.agents/skills/qa/agente.md`.

## Regras para qualquer agente

- Todo arquivo, teste, commit e PR cita o R#, D#, T# ou `US` que atende. Item sem R/D sai.
- O "Fora do escopo" do plano vale: não acrescente pagamento, login, painel da cozinha, backend,
  delivery, PWA, modo escuro, analytics nem os templates 2 e 3 sem um pacote novo.
- Lacuna na spec vira pergunta ao PO (`[PRECISA ESCLARECER: …]`), nunca suposição silenciosa.
- Dado fictício (nome, preço, tempo) fica só em `cardapio.ts`; não invente depoimento, avaliação
  ou número de vendas.

## Código

- Vite + React 19 + TypeScript estrito; sem roteador externo: rotas por hash (`src/rota.ts`),
  porque o GitHub Pages não tem fallback de SPA (D1).
- `src/domain/`: regras puras e testadas — preço e tempo (`pedido.ts`), fila da cozinha e etapas
  (`cozinha.ts`, D2, D3, D6), mesa (`mesa.ts`, D4). Valores em **centavos** e minutos.
- `src/templates/chapa41/`: telas do template 1, estado (`estado.tsx`, relógio de apresentação D5,
  persistência em `sessionStorage`), desenho do lanche em camadas (`Desenho.tsx`).
- Um template novo entra em `src/templates/<id>/` e numa linha de `src/templates/registro.ts`.
- Testes: nome começa pelo id do critério (`002 US2.2 — …`) para o aceite achar a evidência.
- Textos de interface em pt-BR. Acessibilidade: contraste AA, alvos ≥ 44 px, foco visível,
  `prefers-reduced-motion`.

## Git e PR

- Nunca commite direto na `main`: trabalhe numa branch e **abra sempre um PR** explicando o que foi
  feito e quais R/D/T/US atende.
- Não assine commits nem PRs (sem linhas de coautoria ou "gerado por").
- A `main` publica no GitHub Pages pelo workflow `.github/workflows/pages.yml`; todo PR roda
  `npm run check` e o e2e.
