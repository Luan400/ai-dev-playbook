# ADR-0001 — Lembretes enviados por uma fila

- **Data:** 2026-02-20
- **Status:** Aceito

## Contexto
Lembretes de consulta não podem atrasar nem derrubar a API de reservas, e o provedor de SMS falha de vez em quando.

## Decisão
A API publica um evento `consulta.criada` numa fila; um job separado agenda e envia o lembrete 24 h antes, com nova tentativa em caso de falha.

## Alternativas descartadas
- Enviar dentro da requisição — uma falha do provedor falharia a reserva.
- Cron lendo o banco a cada minuto — não escala bem e duplica envio sem controle.

## Consequências
- (+) Reserva independente do provedor; reenvio simples.
- (−) Mais uma peça para operar; testes de unidade precisam mockar a fila.
