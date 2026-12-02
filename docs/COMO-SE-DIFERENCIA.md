# Como isto se diferencia (e como não)

## O que NÃO é novo
Quase cada peça já existe e está documentada:
- **`AGENTS.md`** como "README para agentes": formato aberto, usado em milhares de repositórios.
- **ADR** (registro de decisões), inclusive o argumento de que agentes se beneficiam deles.
- **Spec-driven development**: Spec Kit (GitHub), e ferramentas parecidas como Kiro e BMAD (que **não** li para este
  trabalho; cito pelo nome, confira antes de comparar detalhes).
- **Memory Bank** do Cline: arquivos Markdown que o agente lê no início de cada tarefa.
- **Handoff entre sessões** e uma tarefa por sessão: descritos pela Anthropic para agentes de longa duração.
- **`AGENTS.md` curto + docs sob demanda com tabela de roteamento**: padrão descrito por outros autores.
Fontes em [`REFERENCIAS.md`](REFERENCIAS.md). Este repositório **não** é uma invenção; é uma adaptação.

## O que é a contribuição (honestamente, pequena)
1. **A combinação num único ciclo fechado**: `/tarefa` mostra o plano e **espera o "sim"** → implementa com **um teste por
   critério de aceite** → **registro obrigatório no mesmo commit** → `/handoff` → `/clear`.
2. **PEN como regra de não decidir**: o que a especificação não cobre vira pendência numerada e volta ao humano, com
   opções; a IA não escolhe nem "por precaução". Não achei isso formulado como regra nas fontes que li.
3. **Manutenção do próprio contexto como parte do fluxo**: limites medidos em KB/linhas, um hook que avisa no início da
   sessão e uma skill (`/limpeza`) que enxuga docs e acha código morto.
4. **`/adotar`**: uma skill que lê o repositório existente, preenche os documentos com fatos verificáveis e transforma o
   que não dá para inferir em pergunta ou PEN. Depois, o registro no mesmo commit faz a documentação crescer com o projeto.
5. **Uso real**: o fluxo nasceu e foi usado num produto de verdade, de ponta a ponta, por uma pessoa.

## Limites e o que não funcionou
- **Evidência é anedótica.** Um produto, um desenvolvedor (com IA). Não há comparação controlada nem medição de tokens
  economizados ou de erros evitados. Os limites de tamanho são heurísticas.
- **Custo de disciplina:** o registro no mesmo commit só funciona se for seguido sempre; a IA esquece, e o
  `/handoff` e a revisão humana é que seguram. Doc sem dono apodrece (por isso `/limpeza` existe).
- **A aprovação antes de codar é fricção.** Para correção de uma linha, o ciclo completo é exagero.
- **Aumenta a documentação a manter.** Em projeto pequeno ou descartável, `AGENTS.md` + HANDOFF já bastam.
- **Já descartado no projeto de origem:** pacotes/atalhos genéricos de "economia de tokens" (`claude-token-efficient`
  e `/caveman`) não valeram a pena; o ganho veio de sessões curtas e de docs enxutos.
- **Skills de domínio** (migração, tela, QA) são específicas da stack e foram generalizadas aqui sem teste em outras
  stacks. [Preencher: o que mais deu errado no uso real — ex.: PEN virando bloqueio, docs inchando, hook ignorado.]
- **Depende do Claude Code** (skills e hook). As ideias servem a outros agentes, mas os arquivos de skill e o hook não foram testados neles.
