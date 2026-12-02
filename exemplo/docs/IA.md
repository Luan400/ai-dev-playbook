# DOC IA — Agenda Fácil

- **Atualizado em:** 2026-03-12

## 1. Como funciona
O front chama a API REST; a API valida, grava no Postgres e publica eventos numa fila (lembretes por e-mail/SMS).
Regras ficam em `api/src/dominio/`; controllers só traduzem HTTP.

## 2. Regras que não se quebram
- Toda consulta filtra por `clinicaId` (cada clínica só vê o que é seu).
- Horário sempre em UTC no banco; conversão para o fuso da clínica só na borda.

## 3. Armadilhas já pagas
- **Faça** comparar datas com `date-fns` em UTC / **não faça** `new Date(texto)` sem fuso, porque o teste passa na
  máquina de quem está no fuso da clínica e quebra na CI.
- **Faça** criar o horário e a reserva na mesma transação / **não faça** duas gravações soltas, porque duas pessoas
  reservaram o mesmo horário em teste de concorrência.
- **Faça** mockar a fila nos testes de unidade / **não faça** subir Redis para testar regra de cancelamento, porque a
  suíte passa de 3 min.

## 4. Receitas
**Endpoint novo:** regra em `ESPECIFICACAO.md` → função em `api/src/dominio/` → rota fina em `api/src/rotas/` com
checagem de `clinicaId` → teste por CA → `MODULOS.md`.

## 5. Lacunas (não decida sozinho)
PEN-001 (limite de reservas por paciente) e PEN-002 (cancelamento tardio): ver `ESPECIFICACAO.md`.
