# Especificação — <sistema>

<!-- O QUE VAI AQUI: o que o sistema deve fazer (RF), as regras (RN), como provar (CA) e o que ainda não foi decidido (PEN).
     A numeração é ÚNICA no repositório e nunca reutiliza número: continue do maior (use Grep "PEN-0").
     O QUE NÃO VAI: andamento (vai no ROADMAP/TASKS), detalhe de implementação (vai no MODULOS/ADR). -->

## Instruções para agentes
- Implemente **somente** o que está aqui. Cite os **CA-NNN** em commits e testes.
- Item que depende de **PEN** não é decidido pelo agente: registre e devolva ao humano.

## Histórico de versões
| Versão | Data | Mudança |
|---|---|---|
| 0.1 | AAAA-MM-DD | Primeira versão |

## Requisitos funcionais (RF)
| Id | Requisito | Origem |
|---|---|---|
| RF-001 | O sistema permite … | quem pediu, data |

## Regras de negócio (RN)
| Id | Regra | Origem |
|---|---|---|
| RN-001 | Quando …, então … | |

## Critérios de aceite (CA)
<!-- Cada CA vira pelo menos um teste, com o número no nome do teste. -->
| Id | Dado / Quando / Então | Cobre |
|---|---|---|
| CA-001 | Dado …, quando …, então … | RF-001, RN-001 |

## Pendências (PEN) — a IA NÃO decide
<!-- PEN = a especificação não diz, ou a decisão é do negócio/arquitetura. A IA registra e devolve.
     Formato: o que acontece, onde, por que não é decisão da IA, 2-3 opções com prós e contras. -->
| Id | Pergunta | Opções (prós/contras) | Estado | Decisão (quem, quando) |
|---|---|---|---|---|
| PEN-001 | … | A: … / B: … | Aberta | |
