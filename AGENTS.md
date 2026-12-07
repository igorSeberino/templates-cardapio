# AGENTS.md

Instruções para agentes de código (Codex, Claude Code e os agentes do mandasTeam) neste repositório.
Atende: R13, R14 · T7 do [pacote P1](docs/plano/pacote-P1.md).

## O que é

Protótipo navegável de cardápio digital para apresentar a clientes. A página inicial deixa escolher
entre três templates; só o **template 1 (Chapa 41, hamburgueria fictícia)** está construído. Nele o
cliente, na mesa (QR code → `?mesa=N`), monta o pedido com adicionais e observação, envia e
acompanha a etapa e o tempo de espera. **Tudo é simulado no navegador**: não há backend.

## Onde mora cada decisão (fonte única)

| Assunto | Arquivo | Quem decide |
|---|---|---|
| Requisitos (R), decisões (D), fora do escopo, tarefas (T) | [`docs/plano/00-visao-geral.md`](docs/plano/00-visao-geral.md) | `product-owner` |
| Comportamento de cada feature, critérios `US` | [`specs/`](specs/) | `product-owner` |
| Pacote de trabalho atual, relatório e parecer | [`docs/plano/pacote-P1.md`](docs/plano/pacote-P1.md), [`relatorio-P1.md`](docs/plano/relatorio-P1.md), [`parecer-P1.md`](docs/plano/parecer-P1.md) | PO ↔ DevOps |
| Aparência, paleta, tipografia, wireframes | [`DESIGN.md`](DESIGN.md) | `frontend-autoral` |
| Cardápio, preços e tempos fictícios | [`src/templates/chapa41/cardapio.ts`](src/templates/chapa41/cardapio.ts) | D8 |

Não repita conteúdo desses arquivos em outro lugar: aponte para eles.

## Fluxo de trabalho (mandasTeam, SDD)

Agentes: [`product-owner`](https://github.com/mandasTeam/product-owner) ·
[`devops-agent`](https://github.com/mandasTeam/devops-agent) ·
[`frontend-autoral` e `frontend-code`](https://github.com/mandasTeam/frontend-autoral) ·
[`qa-agent`](https://github.com/mandasTeam/qa-agent). Cada um tem a ficha em `agents/` (ou
`skills/qa/agente.md`) com contrato de entrada e saída.

1. **PO** transforma o pedido em R/D, atualiza a spec e emite o pacote (`docs/plano/pacote-P<n>.md`).
   Mudança de comportamento: a **spec muda antes do código** (skill `po-mudanca`).
2. **DevOps** distribui as tarefas, cuida de CI e publicação e devolve o relatório.
3. **frontend-autoral** decide aparência e conteúdo de interface (`DESIGN.md`) e passa o portão
   visual (`inspecionar.mjs`, 0 FAIL em 1440/768/390 px).
4. **frontend-code** implementa só o aprovado, nos arquivos da tarefa.
5. **QA** escreve os testes que faltam e roda os gates; o teste afirma o critério, não o código.
6. **PO** aceita ou devolve pela evidência do relatório (skill `po-aceite`).

Regras para qualquer agente:

- Todo arquivo, teste, commit e PR cita o R#, D#, T# ou `US` que atende. Item sem R/D sai.
- O "Fora do escopo" do plano vale: não acrescente pagamento, login, painel da cozinha, backend,
  delivery, PWA, modo escuro, analytics nem os templates 2 e 3 sem um pacote novo.
- Lacuna na spec vira pergunta ao PO (`[PRECISA ESCLARECER: …]`), nunca suposição silenciosa.
- Dado fictício (nome, preço, tempo) fica só em `cardapio.ts`; não invente depoimento, avaliação
  ou número de vendas.

## Comandos

```bash
npm ci                 # instala exatamente o package-lock
npm run dev            # servidor local (Vite)
npm run check          # tipos + testes (Vitest) + build — tem que sair 0
npm run test:e2e       # jornada completa + axe em 390 e 1440 px (Playwright, sobe o preview sozinho)
```

O `@playwright/test` está fixo em `1.63.0`. Numa máquina nova: `npx playwright install chromium`.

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
