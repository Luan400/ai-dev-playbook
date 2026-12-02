---
name: handoff
description: Fecha a sessão deixando tudo pronto para a próxima — reescreve docs/HANDOFF.md (feito, pendente, próximo passo), confere se MODULOS.md e IA.md estão em dia e comita essa documentação. Use quando pedirem /handoff, "passar o bastão", "resumir para a próxima sessão" ou antes de um /clear.
---

# /handoff — passagem de sessão

Objetivo: depois de um `/clear`, a próxima sessão (outra IA ou outra pessoa) continua **lendo só `docs/HANDOFF.md`**.
Cada linha deve evitar uma pergunta ou uma busca. Meta: HANDOFF abaixo de 8 KB.

## Passos
1. **Git:** `git status -sb && git log --oneline -5`. Anote branch, arquivos sem commit, commits não enviados.
2. **Registro em dia?** (a regra do `AGENTS.md` exige)
   - Algo criado/alterado e ausente em `docs/MODULOS.md`? Atualize.
   - Algo aprendido que outra IA precisaria saber e ausente em `docs/IA.md`? Anote.
   - Regra decidida e ausente na especificação? Registre, ou liste como PEN.
3. **Reescreva `docs/HANDOFF.md` inteiro** (o histórico fica no Git), mantendo as seções do modelo: Estado do repositório ·
   Feito nesta sessão · Em andamento · Decisões pendentes com o humano · Avisos · Próximo passo sugerido.
   Não repita o que já está em `MODULOS.md` ou `IA.md`; aponte. Diga o que **não** foi verificado.
4. **Commit só da documentação** desta passagem (`docs/HANDOFF.md` + o que a etapa 2 atualizou):
   `Handoff: <resumo em uma linha>`. **Código sem commit não entra**: anote no HANDOFF e pergunte.
   **Push só se a pessoa já tiver autorizado isso de forma permanente** (se autorizou, registre a autorização e a data
   neste arquivo); caso contrário, pergunte. Nunca force push.
5. Termine dizendo o commit feito, o que ficou de fora e que já pode rodar `/clear`.
