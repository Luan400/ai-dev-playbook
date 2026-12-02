# Especificação — Agenda Fácil (trecho)

## Histórico de versões
| Versão | Data | Mudança |
|---|---|---|
| 0.3 | 2026-03-12 | RN-003 e CA-007..009; PEN-002 aberta |

## Requisitos funcionais
| Id | Requisito | Origem |
|---|---|---|
| RF-004 | O paciente cancela a própria consulta pelo celular | Dona da clínica, 2026-03-05 |

## Regras de negócio
| Id | Regra | Origem |
|---|---|---|
| RN-003 | Cancelamento pelo paciente exige antecedência mínima de 2 h, **exceto** o caso da PEN-002 | Dona da clínica, 2026-03-05 |

## Critérios de aceite
| Id | Dado / Quando / Então | Cobre |
|---|---|---|
| CA-007 | Dada consulta amanhã, quando o paciente cancela, então ela fica `cancelada` e o horário volta a ficar livre | RF-004, RN-003 |
| CA-008 | Dada consulta em 1 h, quando o paciente cancela, então a API responde 409 com a mensagem de antecedência | RN-003 |
| CA-009 | Dado paciente de outra clínica, quando cancela consulta alheia, então 404 | isolamento |

## Pendências (PEN) — a IA NÃO decide
| Id | Pergunta | Opções | Estado | Decisão |
|---|---|---|---|---|
| PEN-001 | Limite de reservas ativas por paciente? | A: sem limite · B: 3 por paciente | Aberta | |
| PEN-002 | Cancelamento a menos de 2 h: o que fazer? | A: bloquear (simples, irrita) · B: permitir com taxa (precisa pagamento) · C: permitir e avisar a clínica (sem custo, risco de furo) | Aberta | |
