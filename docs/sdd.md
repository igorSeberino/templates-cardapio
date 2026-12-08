# Templates de cardápio · Processo SDD

Atende: R14, R19, R20, R21 · D12, D14 · Plano: [docs/plano/00-visao-geral.md](plano/00-visao-geral.md)
Dono deste documento: `product-owner`. É a fonte única do ciclo, do mapa da documentação e da
rastreabilidade; `README.md` e `AGENTS.md` apontam para cá.

SDD (*spec-driven development*): o agente que implementa lê a spec e a tarefa, não a conversa. O que
não está escrito ele inventa; por isso a spec vem antes do código e muda **antes** do código quando
o comportamento muda.

## 1. Mapa da documentação

| Artefato | Arquivo | O que contém | O que não contém | Quem escreve |
|---|---|---|---|---|
| Entrada do repositório | [`README.md`](../README.md) | o que é, URL publicada, comandos | decisões, regras de agente | executor indicado pelo DevOps |
| Instruções para agentes | [`AGENTS.md`](../AGENTS.md) | regras para qualquer agente, convenções de código, Git e PR | requisitos, processo (aponta para cá) | executor indicado pelo DevOps |
| MVP | [`docs/mvp.md`](mvp.md) | hipótese, métrica, parada, jornada, corte, riscos | tarefas | `product-owner` |
| Processo SDD | este arquivo | ciclo, mapa, ids e rastreabilidade | requisitos | `product-owner` |
| Plano | [`docs/plano/00-visao-geral.md`](plano/00-visao-geral.md) | fontes (F), requisitos (R), decisões (D), fora do escopo, tarefas (T), pronto | critérios das specs repetidos | `product-owner` |
| Spec de feature | [`specs/<nnn-slug>/spec.md`](../specs/) | o quê e por quê: histórias, critérios `US`, casos de borda, entidades | tecnologia, arquivos, código | `product-owner` |
| Pacote | `docs/plano/pacote-P<n>.md` | as tarefas que vão agora, com critérios `T<n>.<k>` | o como (arquivo, biblioteca) | `product-owner` |
| Relatório | `docs/plano/relatorio-P<n>.md` | status por T, evidência por critério, o que mudou fora do pacote | opinião sem saída de comando | `devops` |
| Parecer | `docs/plano/parecer-P<n>.md` | aceite ou devolução por critério | leitura do código | `product-owner` |
| Direção de arte | [`DESIGN.md`](../DESIGN.md) | aparência, paleta, tipografia, wireframes; como o comportamento das specs aparece na tela | regra de comportamento que nenhuma spec tem (a regra nasce na spec) | `frontend-autoral` |
| Dados fictícios | [`src/templates/chapa41/cardapio.ts`](../src/templates/chapa41/cardapio.ts) | nomes, preços, tempos (D8) | — | executor indicado pelo DevOps |

Fichas dos agentes: `.claude/agents/*.md` (Claude Code) e `.codex/agents/*.toml` (Codex); a ficha
do QA também está em `.agents/skills/qa/agente.md`. Cada uma traz o contrato de entrada e saída.

## 2. Ciclo

```text
pedido do dono (F#) → PO: R/D no plano, spec, pacote P<n>
                    → DevOps: distribui as tarefas → frontend-autoral · frontend-code · qa
                    → DevOps: relatório com evidência por critério
                    → PO: parecer (aceite ou devolução)
```

1. **Pedido** — o `product-owner` registra a fonte (F#) e o trecho literal de cada pedido como R no
   plano; o que a fonte não fixa vira D, com motivo.
2. **Spec** — comportamento novo ou alterado entra em `specs/` antes do código, com critérios
   *Dado / Quando / Então* e id `US`. Lacuna fica marcada `[PRECISA ESCLARECER: …]` até virar D.
3. **Pacote** — o PO emite `pacote-P<n>.md` para o DevOps, só com as tarefas que vão agora.
4. **Distribuição** — o DevOps é a única fonte de tarefa para os executores: atribui cada T,
   cuida de CI e publicação. Quem implementa não verifica o próprio trabalho: o `qa` verifica.
5. **Relatório** — o DevOps devolve `relatorio-P<n>.md` com a saída literal de cada critério.
6. **Parecer** — o PO decide pela evidência do relatório, sem ler o código; o que falta volta ao
   DevOps critério a critério.
7. **Mudança** — pedido novo no meio do caminho volta ao passo 1 e sai como pacote novo ou versão
   nova do pacote, com a tabela "Mudanças desde a v<n>".

Pacote, relatório e parecer são registros: depois de aceitos não são reescritos. Correção entra no
pacote seguinte e cita o item que corrige.

## 3. Ids e rastreabilidade

| Id | Onde nasce | Exemplo |
|---|---|---|
| `F#` | plano §1 | F1 · pedido de abertura |
| `R#` | plano §2, com trecho literal | R10 · tempo de espera somado na fila |
| `D#` | plano §3, com motivo | D3 · espera dividida por 2 chapas |
| `T#` | plano §5 | T4 · acompanhamento |
| `T#.k` | pacote | T4.1 · critério da T4 |
| `nnn USx.y` | spec `specs/nnn-*/spec.md` | 003 US2.2 |

Cadeia de um requisito até a evidência, com um caso real:

```text
R10 (plano §2) → spec 003 US2.2 (30 + 16 min → 23 min)
   → teste '003 US2.2 — fila à frente com 30 min e pedido de 16 min → espera de 23 min'
     (src/domain/cozinha.test.ts)
   → relatorio-P1 T4.1 (saída do vitest) → parecer-P1 T4.1 aceito
```

As regras que mantêm a cadeia (citar o id em arquivo, teste, commit e PR; nome do teste começando
pelo id) estão no [`AGENTS.md`](../AGENTS.md).

## 4. Como conferir

Os comandos rodam em `bash`, na raiz do repositório.

Cada critério das specs tem teste que cita o id (só arquivos de teste contam; comentário no código
de produção não é evidência):

```bash
t=0; s=0; for f in specs/*/spec.md; do n=$(basename "$(dirname "$f")" | cut -c1-3); for u in $(grep -oE '^- US[0-9]+\.[0-9]+' "$f" | cut -c3-); do t=$((t+1)); grep -rqE --include='*.test.ts' --include='*.test.tsx' --include='*.spec.ts' "$n [^'\"]*${u/./\\.}([^0-9]|\$)" src e2e || { s=$((s+1)); echo "sem teste: $n $u"; }; done; done; echo "critérios: $t · sem teste: $s"
```

Links relativos da documentação do projeto apontam para arquivos que existem (a âncora `#…` não é
conferida, só o arquivo; link dentro de código entre crases é ignorado):

```bash
python3 -c "import re,pathlib,subprocess as s;fs=[f for f in s.run(['git','ls-files','-co','--exclude-standard','*.md'],capture_output=True,text=True).stdout.split() if not f.startswith(('.agents/','.claude/','.codex/'))];b=[(f,l) for f in fs for l in re.findall(r'\]\(([^)#\s]+)',re.sub(chr(96)+'[^'+chr(96)+chr(10)+']*'+chr(96),'',pathlib.Path(f).read_text())) if not l.startswith(('http','mailto:')) and not (pathlib.Path(f).parent/l).exists()];[print('quebrado:',f,l) for f,l in b];print('links quebrados:',len(b))"
```

Plano e specs sem lixo de escopo: `python3 .claude/skills/po-escopo/scripts/auditar_escopo.py .`
(os achados dentro de `.agents/`, `.claude/` e `.codex/` são das skills instaladas e ficam fora
do escopo, ver plano §4).
