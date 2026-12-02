# Handoff — 2026-03-12

## Estado do repositório
Branch `feat/agenda-t03-cancelamento`, 2 commits à frente da `main`, nada sem commit. Testes: 41 passando (rodados hoje).

## Feito nesta sessão
- T-03 parte 1: cancelamento pelo paciente com antecedência mínima (RN-003, CA-007, CA-008) — `a1b2c3d`.

## Em andamento
T-03 parte 2: tela de cancelamento. Falta o botão em `web/src/routes/consultas/` e o teste de CA-009.
Pronto quando: `npm test` passa e a tela cancela em 375 px.

## Decisões pendentes com o humano
- **PEN-002 — cancelar em cima da hora (< 2 h):** bloquear, permitir com taxa ou permitir e avisar a clínica?
  Está provisório como "bloquear" só no código, atrás de uma constante; não é regra aprovada.

## Avisos
O banco `dev` é compartilhado: dados de teste de agendamento começam com `QA-`.

## Próximo passo sugerido
Concluir a tela da T-03 (`/tarefa T-03`). Se a PEN-002 for decidida, atualizar RN-003 e o teste de CA-008.
