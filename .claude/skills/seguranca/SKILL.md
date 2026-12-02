---
name: seguranca
description: Revisa a segurança de uma tela, de um endpoint/função ou do sistema inteiro com base no OWASP (Top 10, API Security Top 10, ASVS) e, se houver vários clientes, no isolamento entre eles; entrega relatório com gravidade, cenário de ataque e correção. Use quando pedirem /seguranca, "é seguro?", "revisar segurança", antes de expor algo à internet ou ao criar endpoint novo.
---

# /seguranca — revisão de segurança

Alvo: `/seguranca endpoint <nome>` (checklist rápida), `/seguranca tela <nome>` ou `/seguranca sistema`.
**Revisa e relata. Corrige só o que a pessoa aprovar.** Ao começar, leia em `docs/IA.md` as regras de segurança do projeto.

## Referências (confira a versão vigente quando a dúvida for específica)
OWASP Top 10 · OWASP API Security Top 10 · OWASP ASVS · OWASP Cheat Sheet Series · NIST SP 800-63B (senhas e sessão) ·
OWASP Top 10 para aplicações com LLM, se houver IA no produto.

## Endpoint ou função nova (rápida; sempre que houver)
1. **Autenticação:** exige login? Se for público, é de propósito e tem limite de taxa?
2. **Autorização:** checa a permissão certa **no servidor** (esconder botão não é controle)? Acesso a objeto por id
   (IDOR): o registro pertence a quem pede? Com vários clientes, toda consulta filtra por cliente?
3. **Entrada:** validada por tipo, tamanho e formato; só os campos esperados são aceitos (sem *mass assignment*).
4. **Saída:** não devolve campo sensível (hash, token, dado de outro cliente); erro sem stack trace nem detalhe interno.
5. **Injeção:** consulta parametrizada; nada de concatenar entrada em SQL, comando, caminho de arquivo ou HTML.
6. **Segredos e logs:** nenhum segredo no código nem no log; dado pessoal só no que for necessário.
7. **Abuso:** limite de taxa e de tamanho; ação cara ou irreversível pede confirmação.
8. **Teste:** há um teste de "sem permissão → 403" e de "outro cliente → 404/403".

## Tela
Sem segredo no bundle; nada sensível em URL, `localStorage` sem necessidade ou log do navegador; saída escapada (sem
`innerHTML` com dado de usuário); logout limpa o estado; rota protegida **e** API protegida; links externos com `rel="noopener"`.

## Sistema inteiro
Mapa de superfícies (rotas públicas, uploads, webhooks, integrações) → autenticação e sessão (política de senha,
expiração, bloqueio) → autorização (matriz perfil × recurso, isolamento entre clientes) → dados (em trânsito e em
repouso, backup, retenção) → dependências (versões com falha conhecida) → configuração (CORS, cabeçalhos, modo debug
fora de produção) → segredos (onde moram, quem lê, rotação) → registro e alerta → pontos de IA (injeção de prompt,
ferramenta com poder demais, saída usada sem validação).

## Conduta
- Teste só ambiente próprio ou de teste; nada de varredura contra terceiros.
- Não imprima nem repita segredo achado; diga onde está e recomende rotacionar.
- Achado que depende de decisão de negócio (ex.: política de retenção) vira **PEN**, não correção.

## Relatório (formato fixo)
Resumo (quantos por gravidade) e, por achado: **Gravidade** (Crítica/Alta/Média/Baixa) · **Onde** · **Cenário de ataque**
(quem faz o quê e o que ganha) · **Evidência** · **Correção sugerida** · **Referência** (OWASP/ASVS). No fim: o que não foi revisado.
