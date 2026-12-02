# Rascunho — post no LinkedIn (pt-BR)

> Ajuste os trechos entre [colchetes] antes de publicar. Só publique depois que o repositório estiver público e com a licença escolhida.

---

Quando uso IA para programar, dois problemas me acompanham: ela divaga (decide o que não era dela decidir) e a conversa longa vai ficando cara e confusa.

Nos últimos meses adaptei práticas que já são conhecidas — AGENTS.md, registros de decisão (ADR), desenvolvimento guiado por especificação, "memory bank", passagem de bastão entre sessões — num fluxo único e testei num produto real [ajuste: quanto do produto foi feito com IA].

O ciclo é simples:
1️⃣ `/tarefa` — a IA lê onde paramos, mostra o plano e **espera meu "sim"** antes de mexer em qualquer coisa
2️⃣ Implementa com **um teste para cada critério de aceite**
3️⃣ Atualiza os docs **no mesmo commit** (se mudou, registrou)
4️⃣ `/handoff` — grava onde parou e o próximo passo
5️⃣ `/clear` — sessão nova, contexto limpo

Duas regras que fizeram diferença para mim:
• **PEN**: se a especificação não diz o que fazer, a IA não decide — registra uma pendência numerada, com opções, e me devolve a pergunta.
• **Contexto com limite**: um hook avisa quando os docs que a IA lê no início ficam grandes demais, e uma skill (`/limpeza`) enxuga.

Agora fiz uma versão genérica e acrescentei uma skill, `/adotar`: você copia o kit para um projeto que já existe, e ela lê o repositório (stack, testes, estrutura, git) e preenche os documentos, perguntando o que não dá para inferir. Regra de negócio ela nunca inventa: vira pergunta.

Não é uma ideia inédita e não tenho medição controlada — é a experiência de um projeto, de uma pessoa. Se você já usa algo parecido, quero saber o que funcionou e o que não funcionou aí.

Repositório (código aberto, português e inglês): [link]
Fontes e comparação honesta com o que já existe: `docs/COMO-SE-DIFERENCIA.md`

#IA #DesenvolvimentoDeSoftware #ClaudeCode #EngenhariaDeSoftware
