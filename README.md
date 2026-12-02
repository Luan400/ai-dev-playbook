# ai-dev-playbook

Um fluxo de desenvolvimento assistido por IA, em arquivos: documentos curtos, skills e um hook para o
[Claude Code](https://claude.com/claude-code). **Não é inédito**: junta práticas conhecidas (AGENTS.md, ADR,
spec-driven, handoff) num ciclo único. Veja [`docs/COMO-SE-DIFERENCIA.md`](docs/COMO-SE-DIFERENCIA.md).

🇧🇷 Português · [🇬🇧 English below](#english)

## O problema
- **A IA divaga:** na dúvida, decide regra de negócio, inventa requisito, "melhora" o que não pediu.
- **Contexto longo custa e confunde:** conversas enormes gastam tokens (o custo é quase todo de entrada) e a IA se perde.
- **Cada sessão começa do zero:** sem registro, a próxima sessão relê o repositório inteiro ou repete erros.

## O ciclo
```mermaid
flowchart LR
  A["/tarefa<br/>lê HANDOFF + TASKS<br/>mostra o plano"] --> B{"Humano<br/>aprova?"}
  B -- não --> A
  B -- sim --> C["Implementa<br/>1 teste por CA"]
  C --> D["Registro no<br/>mesmo commit<br/>MODULOS / IA / spec"]
  D --> E["/handoff<br/>grava onde parou"]
  E --> F["/clear<br/>sessão nova"]
  F --> A
  C -. "regra não especificada" .-> P["PEN: registra e<br/>devolve ao humano"]
  P --> B
```

1. `/tarefa` — descobre a próxima atividade, mostra o plano e **espera o "sim"** antes de editar.
2. Implementa, com **um teste por critério de aceite (CA)**.
3. **Registro no mesmo commit:** o que mudou em `MODULOS.md`, a armadilha nova em `IA.md`, a regra nova na especificação.
4. `/handoff` — reescreve `HANDOFF.md` (feito, pendente, próximo passo).
5. `/clear` — a próxima sessão começa lendo só o necessário.

**PEN (pendência):** se a especificação não diz o que fazer, a IA **não decide**: cria `PEN-NNN` com opções e devolve ao humano.

## Começar
**Projeto que já existe** (recomendado):
```powershell
git clone <url-deste-repositorio> ai-dev-playbook
node ai-dev-playbook/scripts/instalar.mjs <pasta-do-seu-projeto>
```
Abra o projeto no Claude Code e rode **`/adotar`**: a skill lê o repositório (stack, estrutura, testes, migrações, git)
e preenche `AGENTS.md`, `IA.md`, `MODULOS.md`, `INDEX.md` e um rascunho de `HANDOFF.md`. O que não dá para inferir vira
pergunta; regra de negócio nunca é inventada, vira PEN. Depois: `/tarefa`.

**Projeto novo:** "Use this template" no GitHub, apague `exemplo/` e os docs sobre o playbook, rode `/adotar`.
Comparação de formatos (script, template, npx, plugin): [`docs/DISTRIBUICAO.md`](docs/DISTRIBUICAO.md).

## Estrutura
```
AGENTS.md                 regras curtas + tabela de roteamento (o que ler quando)
docs/
  HANDOFF.md              onde parou, pendências, próximo passo (reescrito a cada sessão)
  IA.md                   armadilhas e receitas que ainda valem
  MODULOS.md              registro do que existe e onde
  INDEX.md                mapa dos docs
  ESPECIFICACAO.md        RF / RN / CA / PEN
  TASKS.md  ROADMAP.md    tarefas e fases
  adr/0000-modelo.md      modelo de decisão de arquitetura
.claude/
  settings.json           liga o hook de início de sessão
  hooks/tamanho-contexto.mjs   avisa quando os docs de contexto passam do limite
  skills/                 tarefa · handoff · corrigir · qa · seguranca · tela · limpeza · adotar
scripts/instalar.mjs      copia o kit para o seu projeto (sem sobrescrever)
exemplo/                  docs preenchidos de um projeto fictício (agendamento)
docs/ REFERENCIAS · COMO-SE-DIFERENCIA · DISTRIBUICAO · POST-LINKEDIN   (sobre o playbook; não são copiados)
```

## Skills
| Skill | Para quê |
|---|---|
| `/adotar` | Uma vez: lê o projeto e preenche os docs; `/adotar atualizar` re-sincroniza o `MODULOS.md` |
| `/tarefa` | Próxima atividade, com plano aprovado antes |
| `/corrigir` | Bug: reproduz, teste que falha, causa raiz; regra/arquitetura vira PEN |
| `/qa` | Testa como uma pessoa e relata bugs (não corrige) |
| `/seguranca` | Revisão baseada em OWASP; checklist rápida para endpoint novo |
| `/tela` | Opcional, só para projetos com interface |
| `/limpeza` | Enxuga docs (com limites medidos) e acha código sem uso |
| `/handoff` | Fim de sessão |

## Limites
Evidência anedótica (um produto, uma pessoa); sem medição controlada; pensado para o Claude Code. Detalhes em
[`docs/COMO-SE-DIFERENCIA.md`](docs/COMO-SE-DIFERENCIA.md). Licença: [MIT](LICENSE).

---

<a id="english"></a>
# English

An AI-assisted development workflow made of files: short docs, skills and a hook for
[Claude Code](https://claude.com/claude-code). **It is not new**: it combines known practices (AGENTS.md, ADRs,
spec-driven development, session handoffs) into one cycle. See [`docs/COMO-SE-DIFERENCIA.md`](docs/COMO-SE-DIFERENCIA.md)
(Portuguese) for the honest comparison.

## Problem
The AI wanders (decides business rules, invents requirements); long conversations cost tokens and confuse it; every
session starts from zero.

## Cycle
`/tarefa` shows a plan and **waits for human approval** → implement with **one test per acceptance criterion (CA)** →
**update the docs in the same commit** → `/handoff` writes where you stopped → `/clear`. If the spec is silent, the AI
**does not decide**: it records a numbered `PEN` (open question) with options and hands it back to the human.

## Get started
```powershell
git clone <this-repo-url> ai-dev-playbook
node ai-dev-playbook/scripts/instalar.mjs <your-project-folder>
```
Open your project in Claude Code and run **`/adotar`**: it reads the repo (stack, layout, tests, migrations, git log)
and fills `AGENTS.md`, `IA.md`, `MODULOS.md`, `INDEX.md` and a draft `HANDOFF.md`. What it cannot infer becomes a
question; business rules are never invented — they become PENs. Then run `/tarefa`.

## Layout, skills and limits
Same as above. Doc names are in Portuguese (`MODULOS` = module registry, `IA` = AI-facing doc, `HANDOFF`, `TAREFA` = task…);
the skills' text is Portuguese too — translate it if your team needs. Evidence is anecdotal (one product, one person), with
no controlled measurement; the size limits in the hook are heuristics. Sources: [`docs/REFERENCIAS.md`](docs/REFERENCIAS.md).
