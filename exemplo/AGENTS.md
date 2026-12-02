# AGENTS.md — Agenda Fácil

## O que é
Agendamento de consultas para clínicas pequenas: a clínica cadastra profissionais e horários; o paciente reserva
pelo celular. Stack: API em TypeScript (Node + Express), banco PostgreSQL, front em React.

## Leia antes de codar (nesta ordem)
1. `docs/HANDOFF.md` · 2. `docs/IA.md` · 3. `docs/MODULOS.md` · 4. só os RF/RN/CA/PEN citados em `docs/ESPECIFICACAO.md`.

## Quando ler o quê
| Se a tarefa é… | Leia |
|---|---|
| Regra de horário, cancelamento, antecedência | `docs/ESPECIFICACAO.md` (RN-001..RN-005) |
| "Por que usamos fila para lembretes?" | `docs/adr/0001-lembretes-por-fila.md` |
| Achar onde algo está | `docs/MODULOS.md` |

## Registro obrigatório (mesmo commit)
Mudou módulo, endpoint, tela, permissão ou migração → `docs/MODULOS.md`. Aprendeu armadilha → `docs/IA.md`.
Regra nova → `docs/ESPECIFICACAO.md` (numeração única). Fim de sessão: `/handoff`, depois `/clear`.

## PEN
Regra de negócio que a especificação não cobre: **não decida**. Crie `PEN-NNN`, liste no HANDOFF, devolva à pessoa.

## Comandos
```
testes:  npm test
build:   npm run build
lint:    npm run lint
dev:     npm run dev   (API :3000, front :5173)
```

## Limites
- Segredos só em variáveis de ambiente. Nunca rodar migração contra o banco de produção a partir da máquina local.
- Horários são guardados em UTC e mostrados no fuso da clínica.
