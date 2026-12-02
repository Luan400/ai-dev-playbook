# Formato de distribuição — avaliação e recomendação

| Opção | Prós | Contras | Veredito |
|---|---|---|---|
| **Script de cópia** (`node scripts/instalar.mjs <pasta>`) | Zero dependência além do Node (que o hook já usa); **não sobrescreve** nada; copia só o kit (deixa de fora README, exemplo e docs sobre o playbook); roda offline; fácil de ler | Precisa clonar ou baixar o repositório | **Implementado primeiro** |
| **Repositório template do GitHub** ("Use this template") | Um clique; ótimo para projeto novo | Traz tudo (README, exemplo, docs de divulgação) para o projeto; não serve a quem já tem repositório | Habilite também (grátis); documente que é para projeto novo e que se apaguem `exemplo/` e docs do playbook |
| **`npx`** (pacote npm) | `npx ai-dev-playbook init` no projeto, sem clonar | Exige publicar e manter pacote npm; mesmo código do script | Fase 2, se houver adoção. O `instalar.mjs` já é o miolo |
| **Plugin do Claude Code** | Instala e atualiza skills como unidade | Skills de plugin não resolvem os documentos (`AGENTS.md`, `docs/`), que têm de existir no repo; prende ao Claude Code; formato muda | Possível para `/adotar` e as skills; os modelos de doc continuam vindo do script. Não verifiquei a especificação atual de plugins |

**Recomendação:** começar com o script + template do GitHub. Depois do `instalar.mjs`, a pessoa roda `/adotar` e o
resto é preenchido a partir do próprio projeto.
