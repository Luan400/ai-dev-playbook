# Post do LinkedIn (pt-BR) — texto final

> Anexe `docs/carrossel/carrossel-linkedin.pdf` (12 slides, 4:5) como **documento**. O repositório precisa estar público (está).
> O link vai no último slide, no primeiro comentário e em Destaques do perfil: estudos divergem sobre se o link no corpo ou no comentário reduz o alcance.
> Os 3 primeiros parágrafos aparecem antes do "ver mais": o gancho precisa estar ali.

---

## Texto do post

Sessão longa com IA fica cara e imprecisa: a conversa inteira é reenviada a cada resposta, e a IA vai perdendo as regras pelo caminho.

Eu resolvi com três coisas:

1️⃣ Tarefas pequenas. Uma atividade complexa vira várias tarefas simples, cada uma numa sessão nova.
2️⃣ Regras para a IA. Ela espera o meu "sim" antes de codar, escreve um teste por regra, registra os docs no mesmo commit e, se a regra de negócio não está escrita, pergunta em vez de inventar.
3️⃣ Memória em arquivos. HANDOFF, IA.md, MODULOS e a especificação dizem onde paramos e o que existe.

Nada disso é novo isoladamente (AGENTS.md, ADR, spec-driven, memory bank do Cline, handoffs descritos pela Anthropic). O que fiz foi combinar num ciclo só e usar numa plataforma de 5 sistemas: o primeiro, de orçamento, saiu em 26 tarefas, com 590 testes no backend e 160 no front.

É a experiência de uma pessoa num projeto, sem medição controlada.

Deixei o kit aberto, com uma skill (/adotar) que lê o seu projeto e monta um rascunho dos documentos. Testei num projeto fictício e ainda tem o que melhorar.

Qual documento você usa para a IA não se perder? 👇

#IA #ClaudeCode #EngenhariaDeSoftware #DesenvolvimentoDeSoftware

## Primeiro comentário

Repositório (aberto, pt e en): https://github.com/Luan400/ai-dev-playbook
Fontes e a comparação com o que já existe estão em docs/REFERENCIAS.md e docs/COMO-SE-DIFERENCIA.md.

## Como responder aos comentários

- Se disserem "isso já existe": concorde e cite a fonte (é o que o slide 10 já diz). O ponto é a combinação e a prática em produto real.
- Se perguntarem do custo: diga que não mediu e explique o mecanismo (a conversa inteira volta como contexto a cada resposta; não há número próprio).
- Se perguntarem se o /adotar funciona em projeto grande: diga que só foi testado em projeto pequeno e fictício.
- Responda na primeira hora.

## Alternativa em texto puro (para comparar o alcance depois)

Mesmo conteúdo, sem o PDF, com os três pilares em lista curta e o link no primeiro comentário. Compare as estatísticas com as do carrossel antes de decidir o formato dos próximos posts.
