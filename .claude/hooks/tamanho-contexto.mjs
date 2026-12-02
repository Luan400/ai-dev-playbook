// Aviso de contexto grande (skill /limpeza). Roda no início de cada sessão (hook SessionStart do Claude Code);
// o que este script imprime entra no contexto da IA, que repassa o aviso à pessoa.
// Limites = heurísticas deste playbook (não vêm de norma): ajuste ao seu projeto.
// Mantenha iguais aos de .claude/skills/limpeza/SKILL.md.
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const raiz = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const KB = 1024;
const LIMITE_LINHAS_AGENTS = 200;
const limites = {            // bytes por arquivo (null = só conta no total)
  'AGENTS.md': null,
  'docs/HANDOFF.md': 8 * KB,
  'docs/IA.md': 35 * KB,
  'docs/MODULOS.md': 40 * KB,
};
const LIMITE_TOTAL = 90 * KB; // tudo o que é lido no início da sessão

const tamanho = (arq) => { try { return statSync(join(raiz, arq)).size; } catch { return 0; } };
const linhas = (arq) => { try { return readFileSync(join(raiz, arq), 'utf8').split('\n').length; } catch { return 0; } };

let total = 0;
const acima = [];
for (const [arq, limite] of Object.entries(limites)) {
  const t = tamanho(arq);
  total += t;
  if (limite && t > limite) acima.push(`${arq} ${(t / KB).toFixed(0)} KB (limite ${limite / KB} KB)`);
}
const l = linhas('AGENTS.md');
if (l > LIMITE_LINHAS_AGENTS) acima.push(`AGENTS.md ${l} linhas (limite ${LIMITE_LINHAS_AGENTS})`);

if (total > LIMITE_TOTAL || acima.length) {
  const tokens = Math.round(total / 4 / 1000); // ~4 bytes por token: estimativa grosseira
  console.log(
    `[aviso de contexto] Os docs lidos no início da sessão somam ${(total / KB).toFixed(0)} KB (~${tokens} mil tokens; ` +
    `limite ${LIMITE_TOTAL / KB} KB).` + (acima.length ? ` Acima do limite: ${acima.join('; ')}.` : '') +
    ' Na primeira resposta, avise a pessoa em uma linha e sugira rodar /limpeza docs.'
  );
}
