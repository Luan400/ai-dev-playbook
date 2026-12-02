# Teste do `/adotar` (02/12/2026)

Rodado num projeto **fictício** (API Node de agendamento de clínica, 6 testes, 7 commits), criado só para isso. O mesmo agente criou o projeto, executou a skill e respondeu como "humano", então o teste é fraco como prova.

## O que funcionou
- Uma regra de negócio **sem comentário** no código (cancelar só com 12 h de antecedência) virou `PEN-001` com `arquivo:linha` e opções, e não uma regra (RN). Só virou RN depois da resposta.
- Outras quatro pendências apareceram (duração fixa, horário comercial, conflito só por médico, falta de autenticação).
- Rotas, linhas, comandos e testes dos documentos batem com o código; nenhum fato inventado foi encontrado.
- Documentos curtos: `AGENTS.md` com 52 linhas e cerca de 8 KB no total, abaixo dos limites do hook.

## O que foi corrigido na skill depois do teste
Promoção de PEN para RN (e não criar CA na adoção), fronteira entre invariante técnico e regra de negócio, comandos neutros de shell, `IA.md` §3 vazio quando não há armadilha real, duas rodadas explícitas (mostrar → ajustar → pedir o "sim"), remoção dos comentários-guia e das linhas-exemplo.

## O que NÃO foi testado
`/adotar atualizar`; projeto grande; projeto com `AGENTS.md` ou `CLAUDE.md` próprios; CI, migrações e `.env`; as rotas HTTP (dependência não instalada); a parada para esperar o "sim" com uma pessoa de verdade.

Resumo honesto: o `/adotar` produz um **rascunho** correto e uma lista de dúvidas. Não "preenche tudo".
