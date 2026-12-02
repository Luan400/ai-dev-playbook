---
name: tarefa
description: Descobre a próxima atividade lendo HANDOFF, ROADMAP e TASKS, mostra o plano à pessoa e só começa depois que ela aprovar; aí implementa com um teste por critério de aceite, registro no mesmo commit e commit citando RF/RN/CA. Use quando pedirem /tarefa, "próxima tarefa", "o que falta fazer", "segue o projeto" ou /tarefa T-NN.
---

# /tarefa — próxima atividade, com aprovação antes

Argumento opcional: o código da tarefa (`/tarefa T-12`). Sem argumento, você descobre qual é.

## 1. Descobrir (só leitura, barato)
1. `docs/HANDOFF.md` inteiro: "Em andamento", "Decisões pendentes", "Avisos", "Próximo passo".
2. `git status -sb && git log --oneline -3`: algo sem commit ou branch pela metade vem primeiro.
3. `docs/TASKS.md`: ordem = o que estiver em andamento → próximo passo do HANDOFF → primeira tarefa não feita
   cujas dependências já foram entregues.
4. Na especificação, **só** os RF/RN/CA/PEN que a tarefa cita (`Grep` pelo número; não leia o arquivo inteiro).
5. `docs/MODULOS.md`: só as seções dos arquivos que a tarefa toca.

## 2. Mostrar e PARAR
Em até ~15 linhas:
- **Tarefa:** código, título e por que é a próxima.
- **Regras:** os RF/RN/CA que ela cumpre, uma linha cada.
- **Plano:** 3 a 7 passos, com os arquivos principais.
- **Riscos:** migração? ambiente compartilhado? muda algo que já está em uso?
- **Bloqueios:** PEN aberta que impede ou muda a tarefa. **PEN não se decide sozinho: pergunte.**
- **Prova de pronto:** quais testes e que conferência (comando, tela, endpoint).

Termine perguntando se pode seguir. **Não edite nada antes da aprovação.** Se a pessoa mudar o plano, refaça esta etapa.

## 3. Executar (depois do "sim")
1. Branch a partir da principal atualizada: `feat/<assunto>-<tNN>`.
2. Implemente seguindo as receitas de `docs/IA.md`. Tela → skill `/tela`. Endpoint ou entrada de dados nova → checklist
   rápida do `/seguranca`.
3. **Um teste por CA citado**, com o número no nome ou num comentário.
4. Rode a suíte (comando do `AGENTS.md`) com a saída filtrada; veja passar.
5. **Registro no mesmo commit:** `MODULOS.md` (o que mudou), `IA.md` (só o que outra IA precisaria saber),
   especificação (regra nova; continue a numeração), linha de andamento do `TASKS.md`.
6. Commit: `T-12: o que mudou (RF-003, CA-007)`.

## 4. Fechar
- Diga o que foi entregue, o que **não** foi verificado e o que ficou sem commit.
- Merge e push só com o "sim" da pessoa.
- Sessão longa ou próximo assunto diferente → sugira `/handoff` e `/clear`.
