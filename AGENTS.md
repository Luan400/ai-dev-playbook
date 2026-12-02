# AGENTS.md — <NOME DO PROJETO>

<!-- O QUE VAI AQUI: o que a IA precisa saber em TODA sessão, em poucas linhas (meta: < 100 linhas; teto: 200).
     O QUE NÃO VAI: detalhe de módulo, receitas, histórico, regra de negócio completa. Isso fica nos docs e você só aponta.
     Cada linha paga tokens em toda sessão: se não evita um erro real, apague. -->

## O que é
<!-- 2-4 linhas: o produto, para quem, stack. -->
<descrever>

## Leia antes de codar (nesta ordem)
1. `docs/HANDOFF.md` — onde a última sessão parou, pendências, próximo passo.
2. `docs/IA.md` — como o projeto funciona, armadilhas já pagas, receitas.
3. `docs/MODULOS.md` — registro do que existe e em qual arquivo.
4. Só o que a tarefa toca: a especificação (`docs/ESPECIFICACAO.md`), apenas os RF/RN/CA/PEN citados.

## Quando ler o quê (roteamento)
<!-- Tabela de gatilhos: a IA lê o doc quando a tarefa casa com a linha. Revise a cada ~3 meses. -->
| Se a tarefa é… | Leia |
|---|---|
| Mexer em regra de negócio | `docs/ESPECIFICACAO.md` (só os itens citados) |
| Decisão de arquitetura ou "por que é assim?" | `docs/adr/` |
| Achar onde algo está | `docs/MODULOS.md` |
| Escolher a próxima tarefa | `docs/TASKS.md`, `docs/ROADMAP.md` |

## Regras de registro (obrigatórias)
- Criou ou alterou funcionalidade, módulo, endpoint, tela, permissão ou migração → atualize `docs/MODULOS.md` **no mesmo commit**.
- Aprendeu algo que outra IA precisaria saber (armadilha, decisão, jeito certo) → uma linha em `docs/IA.md`, no mesmo commit.
- Regra de negócio nova → `docs/ESPECIFICACAO.md`. A numeração de RF/RN/CA/PEN é **única no repositório**: continue do maior.
- Fim de sessão: rode `/handoff`, depois `/clear`.

## Regra de ouro: PEN
Se a especificação não diz o que fazer (ou a decisão é de negócio/arquitetura), **não decida**: registre uma `PEN-NNN`
na especificação, liste no HANDOFF e devolva ao humano com 2-3 opções. Pode usar um provisório fácil de mudar **só se o humano pedir**.

## Comandos
<!-- Os comandos exatos, em bloco de código. -->
```
testes:  <comando>
build:   <comando>
lint:    <comando>
```

## Convenções e limites
<!-- Só o que NÃO dá para inferir do código nem é imposto por linter. -->
- <ex.: segredos fora do código; nunca rodar migração direto em produção>

## Skills (`.claude/skills/`)
`/tarefa` · `/corrigir` · `/qa` · `/seguranca` · `/tela` · `/limpeza` · `/handoff` · `/adotar` (uma vez, ao instalar)
