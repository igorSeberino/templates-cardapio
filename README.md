# Templates de cardápio

Protótipo navegável de cardápio digital para apresentar a donos de restaurante.
Atende: R17 · T10 do [pacote P2](docs/plano/pacote-P2.md).

Publicado em: https://igorseberino.github.io/templates-cardapio/

## O que é simulado

- A página inicial deixa escolher entre três templates. Só o **template 1, "Chapa 41"**
  (hamburgueria fictícia), está construído; os templates 2 e 3 aparecem como "Em breve".
- No Chapa 41 o cliente, na mesa, monta o pedido com adicionais e observação, envia e acompanha a
  etapa e o tempo de espera.
- Toda a operação do restaurante é simulada no navegador: não há backend. Cardápio, preços e tempos são fictícios.

## Como rodar

Requer Node.js 22 (a versão usada no CI).

```bash
npm ci                            # instala exatamente o package-lock
npx playwright install chromium   # só numa máquina nova, antes do e2e
npm run dev                       # servidor local (Vite)
npm run check                     # tipos + testes (Vitest) + build; tem que sair 0
npm run test:e2e                  # jornada completa + acessibilidade (Playwright)
```

## Documentação

- [docs/mvp.md](docs/mvp.md): hipótese, métrica e corte do MVP.
- [docs/sdd.md](docs/sdd.md): processo SDD e mapa de toda a documentação.
- [docs/plano/00-visao-geral.md](docs/plano/00-visao-geral.md): plano com requisitos, decisões,
  fora do escopo e tarefas.
- [DESIGN.md](DESIGN.md): direção de arte.
- [AGENTS.md](AGENTS.md): instruções para agentes de código (Codex, Claude Code, mandasTeam).
