# Relatório · Pacote P2 v1

De: DevOps · Para: PO · Pacote: [pacote-P2.md](pacote-P2.md) · Plano: [00-visao-geral.md](00-visao-geral.md)
Atende: T8–T14 · R2, R13, R14, R15, R17–R21 · D11–D18
Branch: `claude/loving-einstein-lt2iod` · revisão verificada pelo `qa`: `39e91ae`. A sessão
principal criou esse commit durante a verificação. O DevOps não fez commit, push nem PR.

## Resumo

Status do pacote: **parcial**. T8–T12 foram entregues e o `qa` as verificou com sucesso. Na T13,
cinco dos seis critérios passaram e a **T13.5 falhou** (severidade baixa). Os dois pontos que
falharam estão em arquivos do PO e do `frontend-autoral`, não nos que o P2 atribuiu a executores.
A T14 ficou **bloqueada** pela rede.

Na primeira execução, o DevOps não conseguiu chamar executores porque a sessão dele não tinha
ferramenta de subagente. Quem chamou o `frontend-code` e o `qa` foi a sessão principal, seguindo
as atribuições do DevOps. As evidências de T10, T11 e T13 abaixo vêm dos envelopes desses
executores, repassados pela sessão principal. O DevOps reexecutou T10.1, T11.1, T11.5, T11.6 e o
comando de links na revisão atual (seção "Reconferência do DevOps").

| T | Status | Quem executou (Tipo: entrega) | Verificação |
|---|---|---|---|
| T8 | entregue · verificada | `product-owner` | `qa`, rodada 1: passou |
| T9 | entregue · verificada | `product-owner` | `qa`, rodada 1: passou |
| T10 | entregue · verificada | `frontend-code` (envelope `ok`) | `qa`, rodada 1: passou |
| T11 | entregue · verificada | `frontend-code` (envelope `ok`) | `qa`, rodada 1: passou |
| T12 | entregue · verificada | `product-owner` | `qa`, rodada 1: passou |
| T13 | **parcial**: T13.5 falhou | `qa`, rodada 1 de 3 | — |
| T14 | **bloqueada** (rede) | `devops` | — |

Atribuição (D17): T10 e T11 ficaram com o `frontend-code`, que conhece os comandos e as convenções
de código descritas nos dois arquivos. Nenhum deles trata de aparência ou de conteúdo de
interface, por isso não foram ao `frontend-autoral`. A T13 ficou com o `qa`, que não escreveu
nenhum dos arquivos.

## Evidência por critério

### T8 · MVP (`qa`)
- T8.1: `## Hipótese` · `## Métrica e parada` · `## Jornada crítica` · `## Corte` · `## Riscos`. Passou.
- T8.2: `0` e `1`. Passou.

### T9 · Processo SDD (`qa`)
- T9.1: `## 1. Mapa da documentação` · `## 2. Ciclo` · `## 3. Ids e rastreabilidade` · `## 4. Como conferir`. Passou.
- T9.2: `critérios: 31 · sem teste: 0`. Passou.

### T10 · README (`frontend-code`, verificada pelo `qa`)
- T10.1: `1`. Passou.
- T10.2: saída vazia. Passou.
- T10.3: saída vazia. Passou.
- T10.4: saída vazia. Passou.
- T10.5: `0` e `0`. Passou.
- T10.6: em clone limpo no scratchpad do `qa`, `npm ci && npm run check` saiu com código `0` e `41 passed`. Passou.

### T11 · AGENTS.md (`frontend-code`, verificada pelo `qa`)
- T11.1: `0`. Passou.
- T11.2: saída vazia. Passou.
- T11.3: `0`, `0` e `1`. Passou.
- T11.4: `0` e `1`. Passou.
- T11.5: `## Agentes` · `## Regras para qualquer agente` · `## Código` · `## Git e PR`, e `1`. Passou.
- T11.6: a linha 4 cita `T11` e o pacote P2. Passou.

### T12 · Spec 002 (`qa`)
- T12.1: `1`. Passou.

### T13 · Verificação da documentação (`qa`, rodada 1, revisão `39e91ae`)
- T13.1: `links quebrados: 0`. Passou.
- T13.2: `critérios: 31 · sem teste: 0`. Passou.
- T13.3: saída vazia. Passou.
- T13.4: `npm run check` saiu com código `0` (`41 passed`). `npm run test:e2e` saiu com código `0` (`4 passed`, 36.8s, projetos celular-390 e desktop-1440). Passou.
- T13.5: **falhou** (severidade baixa). Responsável indicado pelo `qa`: `product-owner`.
  - D1: `specs/002-pedido-mesa/spec.md:44` aponta para `DESIGN.md` e menciona "testes". Pelo mapa (`docs/sdd.md:20`), a spec não deve conter arquivos.
  - D2: `DESIGN.md:23` e `DESIGN.md:49` descrevem comportamento. Pelo mapa (`docs/sdd.md:24`), comportamento fica nas specs.
- T13.6: a partir do `README.md`, cada destino fica a 1 link. URL publicada em `README:6`, comando de verificação em `README:24`, plano em `README:32`. Passou.

O `qa` confirmou que o commit `39e91ae`, feito durante a verificação, não toca `src/`, `e2e/` nem
arquivos de configuração. Ele reexecutou os critérios textuais nessa revisão.

### T14 · URL publicada (`devops`)
- T14.1: **bloqueada pela rede**. Não há evidência substituta.
  ```text
  $ curl -s -o /dev/null -w '%{http_code}' https://igorseberino.github.io/templates-cardapio/
  000   (código de saída do curl: 56)
  $ curl -sS -o /dev/null -w '%{http_code}\n' https://igorseberino.github.io/templates-cardapio/
  curl: (56) CONNECT tunnel failed, response 403
  000
  ```
  Pelo pacote, cabe ao PO pedir a confirmação ao dono do produto.

### Reconferência do DevOps (revisão `39e91ae`, árvore limpa)
- T10.1 `grep -cF 'https://igorseberino.github.io/templates-cardapio/' README.md` → `1`
- T11.1 ``grep -cF '`agents/` (ou' AGENTS.md`` → `0`
- T11.5 `grep '^## ' AGENTS.md` → `## Agentes` · `## Regras para qualquer agente` · `## Código` · `## Git e PR`
- T11.6 `sed -n 4p AGENTS.md` → `Atende: R13, R14, R20 · D12, D13 · T7 do pacote P1 e T11 do [pacote P2](docs/plano/pacote-P2.md).`
- Comando de links de `docs/sdd.md` §4 → `links quebrados: 0`

## O que mudou fora do pacote

- Decisões de redação do `frontend-code`, todas dentro de T10 e T11:
  - Tirou a seção "O que é" do `AGENTS.md`, que agora aponta para o README.
  - Criou a seção `## Agentes` no `AGENTS.md`.
  - Tirou a nota "`@playwright/test` fixo em 1.63.0". A versão continua registrada no `package.json`.
  - Escreveu "Requer Node.js 22" no README, tirado de `.github/workflows/pages.yml`.
- A sessão principal fez o commit `39e91ae` antes do aceite. Ele inclui a primeira versão deste
  relatório; esta versão ainda não está commitada.
- Não foram alterados `.agents/`, `.claude/`, `.codex/`, `DESIGN.md`, os arquivos do P1 nem o
  conteúdo de T8, T9 e T12.

## Divergências e perguntas

**Falha de critério:**
1. A T13.5 falhou por D1 (spec 002:44) e D2 (`DESIGN.md:23`, `:49`). Corrigir D2 exige alterar o
   `DESIGN.md`, que o "Fora do escopo" do P2 exclui. O PO decide entre três caminhos: ajustar a
   spec (D1), abrir um pacote para o `frontend-autoral` (D2) ou aceitar como exceção registrada.

**Achados de leitura crítica do `qa`** (nada foi corrigido; o que cada um pede fica para o PO):
2. A3: o comando de rastreabilidade (`sdd.md:79`, `:82`) conta também comentários de código de produção, não só testes.
3. A4: `sdd.md:82` usa um bashismo (`${u/./\\.}`) e não roda em `sh`.
4. A5: o checador de links ignora âncoras.
5. A6: `sdd.md:62` diz que `T#.k` nasce no plano §5, mas ele só nasce no pacote.
6. A7: há regras duplicadas entre `sdd.md:74-75` e `AGENTS.md:21`, `:24`, `:37`, `:43-44`.
7. A8: `AGENTS.md:22-23` copia parte do "Fora do escopo" e essa cópia já está desatualizada.
8. A9: `mvp.md:37-50` diz "cada pedido do F1", mas não traz R1, R2, R13 e R14.
9. A10: `mvp.md:15-21` atribui a "medição" à D9, que cobre só métrica e parada.
10. A11: no plano §2, R13 e R14 não citam a T11 e R2 e R15 não citam a T14. Na linha R14 do pacote, a T11 também não aparece.
11. A12: o número 31 aparece em três lugares (T9.2, T13.2, plano §6) e desatualiza junto.
12. A13: o pacote repete R/D com redação própria; a D13 está diferente da do plano.
13. A14: `README:14` é quase literal da D2.
14. A15: a revisão do `AGENTS.md` perdeu o pin do Playwright (ver "O que mudou fora do pacote") e o trecho "QR code → `?mesa=N`".
15. A16 (fora do P2): `src/templates/chapa41/Comanda.tsx:1` ainda diz "comanda (sacola)".
16. O `qa` sugere pôr `.qa/` no `.gitignore`. Nenhum R pede isso, então não foi aplicado.

**Pergunta:** o PO aprova a atribuição de T10 e T11 ao `frontend-code`?

---

## Rodada 2 · resposta ao parecer P2 (revisão `6e69957`)

Tipo: entrega. O [parecer P2](parecer-P2.md) devolveu só a T13. A sessão principal chamou o `qa`
para a rodada 2 de 3 na revisão `6e69957`. O texto acima é o registro da rodada 1 e ficou como
estava; esta seção acrescenta a rodada 2.

| T | Status | Quem executou | Verificação |
|---|---|---|---|
| T13 | **entregue · verificada** | `qa`, rodada 2 | veredito: aprovado |
| T14 | **bloqueada** (rede); o parecer a aceitou com ressalva | `devops` | o dono do produto confirma a URL |

Estado do pacote depois da rodada 2: T8–T13 aceitas ou aprovadas; T14 aceita com ressalva.

### T13 · rodada 2 (`qa`, revisão `6e69957`)
- T13.1: `links quebrados: 0`, com o comando novo de `docs/sdd.md` §4. Passou.
- T13.2: `critérios: 31 · sem teste: 0`, com o comando novo, que só olha arquivos de teste. Um
  teste negativo do `qa` confirmou que comentário em código de produção não conta mais. Passou.
- T13.3: saída vazia. O auditor deu 8 erros e 5 avisos, todos em `.agents/`, `.claude/` ou `.codex/`. Passou.
- T13.4: não foi reexecutado. O diff `39e91ae..6e69957` não toca `src/`, `e2e/` nem arquivos de
  configuração, e o parecer aceitou a rodada 1 (check `41 passed`, e2e `4 passed`).
- T13.5: `nenhuma divergência` contra o mapa novo de `docs/sdd.md` §1. Em `DESIGN.md:23` e `:49`, a
  aparência corresponde a comportamento descrito em 003 US2.2, US2.3, US2.4 e US3.3. Passou.
- T12.1 (reconferida): `1`. Passou.
- O `qa` conferiu no texto as correções de A3–A7 e A9–A12.

### Reconferência do DevOps (checkout atual)
- Comando de links de `docs/sdd.md` §4 (versão nova, que ignora links dentro de crases) → `links quebrados: 0`.
- O comando antigo, que usei na rodada 1, acusava um falso positivo neste relatório: a citação da
  linha 4 do `AGENTS.md`, entre crases. O PO tratou isso no parecer (A5).

### T14
Continua **bloqueada** pela rede, com o mesmo erro (`curl: (56) CONNECT tunnel failed, response 403`).
O parecer a aceitou com ressalva: o dono do produto abre a URL e confirma que o seletor aparece.

### O que mudou fora do pacote (rodada 2)
Nada pelo DevOps nem pelos executores. As correções em `docs/sdd.md`, `docs/mvp.md`, no plano e
na spec 002 são do PO e estão registradas no parecer. Esta seção é a única mudança do DevOps
desde então.

### Divergências e perguntas (pendências baixas do `qa`, sem bloqueio)
1. (a) `plano:4` diz "devolvido só na T13.5", mas o parecer diz T13 (T13.5 e T13.1–T13.3).
2. (b) A tabela do `mvp.md` tem o título "Pedido (F1)" e cita R15, que vem da F2.
3. (c) `sdd.md:42` e `AGENTS.md:24` repetem a regra `[PRECISA ESCLARECER]`.
4. (d) Caso-limite: `DESIGN.md:31`, `:50` e `:127` descrevem reações da tela (camadas do desenho,
   barra fixa) que nenhuma spec cita. O `qa` leu como aparência de 002 US2 e US3. O PO confirma?
5. (e) `DESIGN.md:48` ainda diz "sacola". O arquivo é do `frontend-autoral` e ficou fora do P2.
6. Continuam abertos da rodada 1: A8, A13–A16 e a sugestão de `.qa/` no `.gitignore`.
