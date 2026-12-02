# Roteiro — carrossel do LinkedIn (PDF, 10 slides)

> Formato: PDF retrato 1080×1350 px (Canva, Figma ou Google Slides → "Baixar como PDF"). Máximo ~25 palavras por slide, fonte grande (mín. 36 pt), um tema por slide, no máximo 2 cores. Não coloque dados de clientes nos prints.
> Só publique com o repositório público. Ajuste o que estiver entre [colchetes].

## Slides (12, tema escuro, 4:5)

1. **Capa:** "Como construo sistemas com IA" + "sem perder o controle e economizando token".
2. **Problema — sessão longa é cara e imprecisa:** (1) cada resposta reenvia a conversa, então mais longa = mais token por pergunta; (2) contexto cheio piora a precisão e a IA passa a decidir sozinha; (3) resumo automático perde regras e decisões. Fontes: `REFERENCIAS.md`.
3. **Pilar 1 — tarefas pequenas:** uma atividade complexa vira várias tarefas simples; cada `/tarefa` roda numa sessão nova; o sistema de orçamento saiu em 26 tarefas.
4. **Pilar 2 — regras para a IA:** espera o "sim" antes de codar; um teste para cada regra; docs no mesmo commit; pendência vira pergunta (PEN), não invenção.
5. **Pilar 3 — memória em arquivos:** `HANDOFF.md`, `IA.md`, `MODULOS.md`, `ESPECIFICACAO.md`, lidos nesta ordem a cada sessão.
6. **Ciclo completo:** `/tarefa` → seu "sim" → implementa com teste → docs no mesmo commit → `/handoff` + `/clear`.
7. **A IA espera o seu "sim":** exemplo de terminal do `/tarefa` (fictício).
8. **PEN:** exemplo PEN-003 (fictício), a IA registra opções e devolve a pergunta.
9. **Contexto com limite:** hook avisa; `/limpeza` apaga o velho, resume o repetido e mantém regra e decisão (barra ilustrativa, sem números).
10. **Isto não é novo:** AGENTS.md, ADR, Spec Kit/Kiro, memory bank (Cline), handoffs (Anthropic). O que é meu: o ciclo único com aprovação humana, registro no mesmo commit e PEN.
11. **Como usar (3 passos):** `git clone github.com/Luan400/ai-dev-playbook` → `node scripts/instalar.mjs ../seu-projeto` → abrir no Claude Code e rodar `/adotar`, que lê o código e monta um **rascunho** dos docs; o que não dá para inferir vira pergunta (testado num projeto fictício, ver `docs/TESTE-ADOTAR.md`).
12. **Resultado e convite:** "Usado numa plataforma de 5 sistemas. O primeiro, de orçamento, saiu em 26 tarefas, 590 testes backend e 160 front." Uma pessoa, um projeto, sem medição controlada. Pergunta final e link do repositório.

## Texto do post (acima do carrossel)

> Sessão longa com IA fica cara e imprecisa: a conversa inteira é reenviada a cada resposta e a IA perde regras pelo caminho. Adaptei práticas conhecidas (AGENTS.md, ADR, spec-driven, memory bank) num fluxo único: tarefa curta → plano aprovado → teste → docs no mesmo commit → handoff → sessão nova.
>
> Está no carrossel, com o que funcionou e o que não. Qual documento você usa para a IA não se perder?
>
> #IA #ClaudeCode #EngenhariaDeSoftware

## Primeiro comentário

> Repositório (aberto, pt e en): [link]
> Fontes e comparação com o que já existe: `docs/COMO-SE-DIFERENCIA.md` no repositório.

## Ajustes pós-pesquisa (02/12)

- Link do repositório no último slide, no primeiro comentário e na seção Destaques do perfil: estudos divergem sobre se o link no comentário evita a perda de alcance (veja `REFERENCIAS.md`).
- Fonte mínima de 24 pt no corpo (slides com 4:5, 1080×1350); uma ideia por slide.
- **Arquivo para postar:** `carrossel/carrossel-linkedin.pdf` (12 páginas, 4:5, conferido slide por slide). O `.pptx` ao lado é uma versão editável do mesmo conteúdo, com pequenas diferenças de layout. `gerar-pdf.js` gera o HTML que o Edge exporta em PDF.
- Teste: se o carrossel render pouco, repita o conteúdo em texto puro e compare as estatísticas.

## Checklist antes de publicar

- [ ] Repositório público, licença escolhida, README revisado.
- [ ] Rodar `/adotar` e `scripts/instalar.mjs` num projeto de teste (nunca foram executados).
- [ ] Prints só do `exemplo/` fictício; nada de dados reais de clientes, preços, e-mails ou tokens.
- [ ] Conferir cada fonte citada no slide 9 em `docs/REFERENCIAS.md`.
- [ ] Números do slide 10 conferidos no projeto real (rode os testes antes).
- [ ] Postar em dia útil, de manhã; responder os comentários na primeira hora.
- [ ] Depois, em outro post: vídeo/GIF curto (30–45 s) de `/adotar` preenchendo os docs.
