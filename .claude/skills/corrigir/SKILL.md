---
name: corrigir
description: Corrige um erro com método — reproduz, escreve o teste que falha, acha a causa raiz, corrige sem quebrar o resto e registra a lição. Se a causa for regra de negócio ou arquitetura, não corrige: registra uma PEN e devolve à pessoa. Use quando pedirem /corrigir, relatarem um bug, "deu erro", "não funciona" ou colarem um erro/print.
---

# /corrigir — do sintoma à causa, com teste

Entrada: a descrição (texto, print, log, passos). Se faltar algo essencial para reproduzir, pergunte **uma vez**, tudo junto.

## 1. Localizar
Ache os arquivos pelo `docs/MODULOS.md` (não varra o repositório). Leia em `docs/IA.md` a área afetada: a armadilha
pode já estar documentada. Bate com uma lacuna conhecida ou PEN aberta? Então não é bug: avise.

## 2. Reproduzir
Do mais barato ao mais caro: teste unitário → chamada local → interface. **Sem reprodução não há correção:** diga o que
tentou e o que falta.

## 3. Teste que falha, antes de corrigir
Escreva o teste e veja-o **falhar pelo motivo certo**. Nome descritivo e o CA/RN afetado, se houver.

## 4. Causa raiz — pergunte "por que" até chegar nela
| Tipo | Exemplo | O que fazer |
|---|---|---|
| **Código** | Conta errada, filtro faltando | Corrija (etapa 5) |
| **Regra de negócio** | A especificação não diz, ou o que ela diz gera o "erro" | **Não corrija.** Etapa 6 |
| **Arquitetura** | O desenho atual não comporta o caso | **Não corrija.** Etapa 6 |

Na dúvida entre código e regra, trate como regra.

## 5. Corrigir (só causa de código)
- A menor mudança que resolve a **causa**, sem refatorar o que não é o bug.
- Procure todos os usos do que mudou e rode a suíte inteira do lado afetado.
- Veja o teste da etapa 3 **passar** e mantenha-o: ele protege contra a volta do erro.

## 6. Regra ou arquitetura → PEN
1. Na especificação, crie `PEN-NNN` (numeração única; continue do maior) com o que acontece, onde, por que não é decisão
   da IA e 2-3 opções com prós e contras. Registre a versão na tabela de histórico.
2. Liste a PEN em `docs/HANDOFF.md` → "Decisões pendentes".
3. Deixe o teste marcado como ignorado com o motivo (`PEN-NNN`), sem apagar.
4. Explique à pessoa em linguagem simples, com as opções. **Não implemente nenhuma até ela escolher.**

## 7. Explicar e registrar
- À pessoa: o que acontecia, por que (1-2 frases), o que mudou e como foi provado.
- `docs/IA.md`: se a causa pode se repetir, **uma linha** de como evitar (não a história do bug).
- `docs/MODULOS.md` só se mudou contrato (endpoint, tela, migração, permissão).
- Commit: `Correção: <o que> (<RN/CA>)`. Merge e push só com o "sim" da pessoa.
