---
name: tela
description: Cria, revisa ou melhora uma tela pensando na experiência completa (celular primeiro), com as heurísticas de Nielsen, WCAG 2.2 AA e as regras de UI do projeto, e prova no navegador em 375 px e no desktop. Só faz sentido se o projeto tem interface. Use quando pedirem /tela, criar ou alterar uma tela, "está feio", "difícil de usar", "não funciona no celular".
---

# /tela — experiência completa, celular primeiro

> Skill opcional: apague a pasta se o projeto não tem interface gráfica. Se existir `docs/UX.md` (guia de UI do
> projeto), ele manda sobre as regras genéricas abaixo.

## 1. Entender a tarefa da pessoa usuária
Quem usa, o que quer concluir, em que aparelho. Uma frase. Releia os RF/RN/CA da tela na especificação.

## 2. Auditoria (tela existente): abra no navegador antes de opinar
Confira, anotando o que falha:
- **Fluxo:** o caminho principal cabe em poucos toques; o estado atual é visível; erro diz o que houve e como sair.
- **Heurísticas de Nielsen:** visibilidade do estado, linguagem do usuário, controle e saída, consistência, prevenção
  de erro, reconhecer em vez de lembrar, flexibilidade, design enxuto, ajuda ao errar.
- **Celular (375 px):** sem rolagem lateral; alvos de toque ≥ 44 px (iOS) / 48 px (Android); teclado certo por campo
  (`inputmode`, `type`); ações principais ao alcance do polegar; tabelas viram cartões ou rolam de forma controlada.
- **Formulários:** rótulo visível, erro junto do campo, não apague o que a pessoa digitou, botão desabilita durante o envio.
- **Estados:** carregando, vazio, erro, sem permissão, sucesso.
- **Acessibilidade (WCAG 2.2 AA):** contraste, foco visível, ordem de Tab, nome em ícones e campos, não depender só de cor.
- **Desempenho:** sem salto de layout, imagens dimensionadas, nada bloqueando a primeira exibição.

## 3. Proposta → aprovação
Mostre em poucas linhas o que muda e por quê (e o antes/depois, se for visual). **Espere o "sim"** antes de editar.

## 4. Implementar e provar
Implemente reutilizando os componentes do projeto. Prove no navegador: 375 px e desktop, caminho feliz, um erro, um
estado vazio, console sem erros; teste de interface para cada CA da tela.

## 5. Registrar
`docs/MODULOS.md` (rota, componente, permissão) no mesmo commit; no `IA.md` só a armadilha nova, em uma linha.
