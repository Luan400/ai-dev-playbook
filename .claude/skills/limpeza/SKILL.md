---
name: limpeza
description: Enxuga a documentação usada como contexto pela IA (AGENTS.md, IA.md, MODULOS.md, HANDOFF.md, ADRs) — remove o desatualizado e o repetido, move detalhe para docs lidos sob demanda, mede antes e depois — e varre o código atrás do que não é mais usado. Use quando pedirem /limpeza, "compactar docs", "limpar o contexto", "o que não é mais usado", ou quando o aviso de tamanho do contexto aparecer no início da sessão.
---

# /limpeza — menos contexto, mesma informação

Modos: `/limpeza docs`, `/limpeza codigo` ou só `/limpeza` (os dois, docs primeiro).
Fundamentos e fontes: `docs/REFERENCIAS.md`. Princípio: contexto é recurso finito; o objetivo é o **menor conjunto de
informação de alto sinal** que ainda evita o erro, não "documentar tudo".

**Limites (heurísticas deste playbook; iguais às do hook `.claude/hooks/tamanho-contexto.mjs`; mude nos dois lugares):**
`AGENTS.md` ≤ 200 linhas (meta < 100) · `HANDOFF.md` ≤ 8 KB · `IA.md` ≤ 35 KB · `MODULOS.md` ≤ 40 KB ·
soma dos quatro ≤ 90 KB (~23 mil tokens, estimando 4 bytes por token). Meta depois da limpeza: ~30% abaixo.

Antes: `git status` limpo ou a pessoa ciente; branch `chore/limpeza-<data>`. Meça o antes (`wc -c`, `wc -l`).

## Modo docs

### Papel de cada arquivo (e só isso)
| Arquivo | Papel | Não deve ter |
|---|---|---|
| `AGENTS.md` | Regras + **tabela de roteamento** ("se a tarefa é X, leia Y") | Detalhe que já está em outro doc; generalidades que a IA já sabe; regra que um linter já impõe |
| `HANDOFF.md` | Estado de agora, pendências, próximo passo; reescrito inteiro a cada sessão | Histórico (Git) |
| `IA.md` | Armadilhas que ainda valem e receitas, uma linha cada | Narrativa do bug, o que virou teste/lint |
| `MODULOS.md` | Mapa do que existe hoje e onde | Itens apagados; explicação de regra de negócio |
| Especificação | RF/RN/CA/PEN | Andamento |
| ADR | Uma decisão, curta, só o texto vigente | Deliberação longa; versões antigas (Git) |

### Passos
1. **Inventário.** Classifique cada seção: **vale** (verdade e evita erro) · **velho** (confira com `Grep` se o
   arquivo/rota/classe ainda existe) · **repetido** (está em outro doc) · **história** (conta o passado) ·
   **genérico** (a IA já sabe ou o linter já impõe).
2. **Aplicar** — a ordem importa:
   1. **Roteie em vez de carregar.** O que só serve a certas tarefas sai do `AGENTS.md` para um doc próprio e ganha uma
      linha na tabela de roteamento com gatilho escrito como tarefa ("ao mexer em permissões → `docs/X.md`"). Ponteiros
      preferem `arquivo:linha` ou nome de seção a cópia de código.
   2. **Velho** → corrija ou apague. **Repetido** → um lugar só, o resto vira ponteiro. **História/genérico** → apague.
   3. **Vale** → reescreva mais curto no formato "faça X / não faça Y, porque Z". Sem MAIÚSCULAS e "IMPORTANTE"
      espalhados: se tudo é crítico, nada é.
   4. **ADR:** deixe só o texto vigente. Decisão superada vira "Substituída por ADR-NNNN" (ou, se ninguém mais precisa
      dela, apague e confie no Git). Proposta não vinculante não fica misturada com as aceitas.
   5. **HANDOFF:** reescreva do zero a partir do estado real; não acumule.
   6. **Sessão longa demais** (não é doc): a compactação da conversa preserva decisões e pontos em aberto e descarta
      saída de ferramenta já usada; para trabalho longo, grave o estado em arquivo (é o papel do HANDOFF) e comece
      uma sessão limpa.
   7. Docs de trabalho encerrado (planos já executados) → pergunte se vão para `docs/arquivo/` (fora da ordem de
      leitura) ou se são apagados.
3. **Nunca perder:** regra de negócio, PEN aberta, decisão da pessoa, aviso de produção/banco/segredo, e qualquer coisa
   que um teste não proteja. Na dúvida, mantenha e pergunte.
4. **Conferir:** links e ponteiros (`Grep` pelos nomes de seção citados), `INDEX.md` em dia, tabela de roteamento sem
   gatilho órfão, e meça o depois.
5. **Relatório:** tamanho antes → depois (KB, linhas, tokens aproximados), o que saiu e por quê, o que ficou em dúvida.
   Commit só com o "sim" da pessoa. Se não houve ganho real, diga isso; não force número.

Revisão periódica sugerida: a cada ~3 meses, ou quando o hook avisar.

## Modo código (o que não é mais usado)
Objetivo: **achar e provar**, não apagar. Apagar é decisão da pessoa, item a item.

1. **Candidatos com evidência:** rotas/telas sem link nem menu; endpoints sem chamador (e que não são públicos de
   propósito); funções, componentes, DTOs, permissões e flags sem referência (`Grep` pelo nome; use também o
   compilador/linter da stack para "não usado"); configurações que nenhum código lê; dependências sem import;
   código de template/exemplo que o produto nunca usou; duplicatas de uma migração de arquitetura.
2. **Classifique:** **Morto** (nada referencia e ninguém usa) · **Legado em uso** (fica; marque no `MODULOS.md`) ·
   **Futuro** (previsto na especificação/TASKS; fica) · **Dúvida** (pergunte).
3. **Relatório em tabela:** item · onde · evidência (o que buscou e não achou) · classificação · risco de remover
   (dados? migração? rota pública? uso por reflexão/config?) · recomendação.
4. **Remoção só do aprovado:** um commit por grupo; tabela com dados nunca some sem migração revisada e "sim"
   explícito; rode a suíte e abra o que for visível; tire o item do `MODULOS.md` e ajuste o `IA.md`.
