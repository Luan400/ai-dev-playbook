---
name: adotar
description: Adota este playbook num projeto que já existe — lê o repositório (stack, estrutura, README, testes, CI, migrações, git log) e PREENCHE AGENTS.md, IA.md, MODULOS.md, INDEX.md e um rascunho de HANDOFF.md, perguntando à pessoa o que não dá para inferir; regra de negócio nunca é inventada, vira PEN. Use uma vez depois de copiar o template, quando pedirem /adotar ou /iniciar-projeto; `/adotar atualizar` refaz o mapa quando o MODULOS.md se afastou do código.
---

# /adotar — a IA aprende o projeto e deixa o conhecimento escrito

Rode **uma vez**, logo depois de copiar o kit (`scripts/instalar.mjs` ou cópia manual). Resultado: documentos
preenchidos com fatos verificáveis do repositório e uma lista de perguntas para a pessoa. A partir daí, o registro
obrigatório no mesmo commit e o `/handoff` mantêm tudo crescendo junto com o projeto.

## Regras desta skill
1. **Só fato verificável.** Cada afirmação vem de um arquivo que você leu. No que inferir, marque `<!-- confirmar: origem -->`.
2. **Regra de negócio nunca é inventada.** O que o código sugere (validações, cálculos, permissões) entra na
   especificação como `PEN-NNN` "regra candidata: …, vista em `arquivo:linha`; confirmar", **não** como RN. A pessoa aprova ou corrige.
   Fronteira: **invariante técnico** (camadas, relógio injetado, isolamento de tenant, formato de erro) vai em `IA.md` §2;
   **número, prazo, permissão, cálculo ou fluxo de negócio** (ex.: "cancela com 12 h de antecedência") vira PEN.
   Depois do "sim" da pessoa: marque a PEN como Decidida (quem e quando), crie a RN com a origem e **não crie CA**
   na adoção; liste no `HANDOFF.md` "testes a renomear com o número do CA" quando o teste já existir.
3. **Não sobrescreva nada existente.** Já há `AGENTS.md`/`CLAUDE.md`/README próprios? Leia, mantenha o que vale e mescle;
   mostre o que mudou. Se o kit trouxe um `AGENTS.md` ainda com `<…>` ou `<descrever>`, é o modelo vazio: pode preencher.
4. **Leitura barata:** listagens e `Grep` filtrados; não leia o repositório inteiro. Não imprima segredo (`.env`,
   connection strings): cite só que existe e onde é configurado.
5. **Não rode** migração, deploy ou nada que escreva em ambiente compartilhado. Rodar a suíte de testes local, só se for seguro e barato.

## 1. Levantamento (só leitura)
- **Identidade:** `README*`, manifestos (`package.json`, `*.csproj`, `pyproject.toml`, `go.mod`, `pom.xml`, `Cargo.toml`, `Gemfile`…), `Dockerfile`/compose.
- **Estrutura:** árvore até 3 níveis, sem `node_modules`/`bin`/`obj`/`dist`/`.git`/`vendor`. Quais pastas são módulos/camadas?
- **Comandos:** scripts do manifesto, `Makefile`, CI (`.github/workflows`, etc.): como se roda teste, build, lint, subir local.
- **Testes:** onde moram, framework, convenção de nome, se há cobertura em CI.
- **Banco:** pasta de migrações, ORM, seeds; quantas migrações; como se aplica (sem aplicar).
- **Superfície:** rotas/endpoints/telas (`Grep` por decoradores de rota, arquivos de rotas), jobs, filas, integrações externas, variáveis de ambiente esperadas (nomes, não valores).
- **Git:** `git log --oneline -30`, branch principal, convenção de commit e de branch observada e autores
  (`git shortlog -sn`). Arquivos mais alterados: `git log --since=6.months --name-only --format=` e conte as repetições
  você mesmo (não dependa de `sort`/`uniq`/`head`, que não existem no PowerShell). **Pule** se o histórico tem menos de 20 commits.
  Adapte qualquer comando ao shell em uso.
- **Docs existentes:** `docs/`, ADRs, wiki, `CONTRIBUTING`, `CLAUDE.md`.
- **Armadilhas visíveis:** `TODO/FIXME/HACK`, testes ignorados, arquivos gerados, avisos no README ("não rode X").

## 2. Rascunho dos documentos
| Documento | O que preencher | Origem |
|---|---|---|
| `AGENTS.md` | O que é (2-4 linhas), comandos reais, convenções que o código **não** deixa óbvias, tabela de roteamento só com docs que existem | README, manifestos, CI |
| `docs/MODULOS.md` | Um bloco por módulo/área: onde, o que faz (uma linha), endpoints/telas com arquivo, depende de, testes; migrações; permissões, se achar | Estrutura, rotas, testes |
| `docs/IA.md` | §1 como funciona (fluxo e camadas), §2 invariantes **técnicos** evidentes no código, §3 armadilhas vistas (TODO/HACK, README, testes ignorados) — **sem TODO/HACK/aviso real, deixe §3 vazio** em vez de listar o óbvio ou o que é inferível do código —, §5 receitas só se um padrão repetido for claro (ex.: como é um módulo típico) | Código, README |
| `docs/INDEX.md` | Só os docs que existem agora (incluindo docs antigos e o `README.md` do projeto, com uma linha cada) | `docs/`, raiz |
| `docs/HANDOFF.md` | Rascunho: estado do repositório, "adoção do playbook" como feito, pendências = lista de perguntas abertas, próximo passo = `/tarefa` | Git, esta rodada |
| `docs/ESPECIFICACAO.md` | **Só estrutura + PEN de regras candidatas.** RF/RN/CA ficam para a pessoa (ou `/tarefa`). Apague as linhas-exemplo (`…`, RF-001, RN-001, CA-001, PEN-001 do modelo) e numere as PEN reais a partir de PEN-001 | Código (como candidatos) |
| `docs/TASKS.md`, `ROADMAP.md` | Deixe vazios, salvo se houver backlog em arquivo do repositório; nesse caso, importe com a origem | README, issues locais |

Se o projeto é grande, preencha o `MODULOS.md` pelos 5-8 módulos mais importantes (os mais alterados no git) e
liste o resto como "a mapear"; `/adotar atualizar` ou as próprias entregas completam. Respeite os limites do hook
(`AGENTS.md` < 100 linhas de meta).

## 3. Perguntas (uma rodada só, agrupadas, com a sua hipótese)
Pergunte só o que não dá para inferir, numerado, com resposta curta possível. Exemplos:
- Qual é o objetivo do produto e quem usa? (se o README não diz)
- Existe ambiente que **nunca** deve ser tocado (produção, banco compartilhado)? Qual a trava hoje?
- Como se faz deploy e quem aprova? Pode haver push direto na branch principal?
- Quais dessas regras candidatas (PEN-001…) estão certas, erradas ou incompletas?
- Há decisões de arquitetura que valem uma ADR (por que X e não Y)? Quero registrar as 1-3 principais agora?
- Quais assuntos a IA **não** deve decidir sozinha, além de regra de negócio?
Sem resposta, deixe a PEN aberta e o campo `<confirmar>`; não preencha por palpite.

## 4. Mostrar e PARAR (são duas rodadas)
1. **Mostrar e perguntar:** resumo curto do que foi preenchido em cada arquivo, as marcações `<!-- confirmar -->`, as PEN criadas e as perguntas. **PARE.**
2. **Receber as respostas e ajustar** os documentos (promova PEN confirmada a RN, conforme a regra 2).
3. **Pedir o "sim" para commitar** ("Posso commitar a documentação?"). Sem "sim", não commite.

## 5. Fechar
1. Confira: links do `INDEX.md`, comandos do `AGENTS.md` realmente existem, nenhum segredo copiado, nenhum `<descrever>` esquecido.
   Os comentários-guia dos modelos (`<!-- O QUE VAI AQUI … -->`) pagam tokens em toda sessão: **remova-os de todos os
   arquivos preenchidos**, de forma consistente.
2. Commit só da documentação: `Docs: adota ai-dev-playbook (AGENTS, IA, MODULOS, INDEX, HANDOFF)`. Push só com autorização.
3. Diga à pessoa: o que ficou como "confirmar", quais PEN esperam decisão, e que o próximo passo é `/tarefa`.
   A skill `/adotar` pode ficar (serve ao `atualizar`) ou ser apagada.

## `/adotar atualizar`
Compara `docs/MODULOS.md` com o código atual (pastas, rotas, migrações novas), lista o que **existe e não está
registrado** e o que **está registrado e não existe**, e propõe os ajustes. Não mexe em regra de negócio.
