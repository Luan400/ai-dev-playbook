# Registro de módulos — Agenda Fácil

## Agendamento
- **Onde:** `api/src/dominio/agendamento/`, rotas em `api/src/rotas/consultas.ts`
- **O que faz:** cria, lista e cancela consultas respeitando horários livres e antecedência.
- **Endpoints:** `POST /consultas` · `GET /consultas?de=&ate=` · `POST /consultas/:id/cancelar` (`rotas/consultas.ts`)
- **Regras:** RN-001, RN-002, RN-003 · **CA:** CA-001..CA-009
- **Testes:** `api/test/agendamento/`

## Profissionais e horários
- **Onde:** `api/src/dominio/profissionais/`; tela `web/src/routes/profissionais/`
- **O que faz:** cadastro de profissionais e grade semanal de horários.
- **Regras:** RN-004 · **Testes:** `api/test/profissionais/`

## Lembretes
- **Onde:** `api/src/jobs/lembretes.ts` (consome a fila) — decisão em `docs/adr/0001-lembretes-por-fila.md`
- **O que faz:** envia lembrete 24 h antes. **Depende de:** Agendamento.

## Migrações
| Id | O que muda | Aplicada em |
|---|---|---|
| 0003_cancelamento | coluna `canceladaEm` e `motivo` em `consultas` | dev |
