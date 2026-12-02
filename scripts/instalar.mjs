#!/usr/bin/env node
// Copia o kit do playbook para um projeto existente, SEM sobrescrever nada.
// Uso:  node scripts/instalar.mjs <pasta-do-projeto>
//       node scripts/instalar.mjs <pasta-do-projeto> --sem-tela   (omite a skill /tela)
// Depois, abra o projeto no Claude Code e rode /adotar.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const origem = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const destino = args.find((a) => !a.startsWith('--'));
const semTela = args.includes('--sem-tela');

if (!destino) {
  console.error('Uso: node scripts/instalar.mjs <pasta-do-projeto> [--sem-tela]');
  process.exit(1);
}
const alvo = resolve(destino);
if (!existsSync(alvo) || !statSync(alvo).isDirectory()) {
  console.error(`Pasta não encontrada: ${alvo}`);
  process.exit(1);
}

// O kit: só o que vai para o projeto. README, exemplo/, scripts/ e os docs sobre o playbook ficam de fora.
const kit = [
  'AGENTS.md',
  'docs/IA.md', 'docs/HANDOFF.md', 'docs/INDEX.md', 'docs/MODULOS.md',
  'docs/ESPECIFICACAO.md', 'docs/TASKS.md', 'docs/ROADMAP.md', 'docs/adr/0000-modelo.md',
  '.claude/hooks/tamanho-contexto.mjs',
  '.claude/skills',
];

const criados = [];
const pulados = [];

function copiar(rel) {
  if (semTela && rel.replaceAll('\\', '/').startsWith('.claude/skills/tela')) return;
  const de = join(origem, rel);
  const para = join(alvo, rel);
  if (statSync(de).isDirectory()) {
    for (const nome of readdirSync(de)) copiar(join(rel, nome));
    return;
  }
  if (existsSync(para)) { pulados.push(rel); return; }
  mkdirSync(dirname(para), { recursive: true });
  cpSync(de, para);
  criados.push(rel);
}
kit.forEach(copiar);

// settings.json: não mesclamos automaticamente. Se já existe, mostramos o trecho a juntar.
const settings = '.claude/settings.json';
if (!existsSync(join(alvo, settings))) {
  mkdirSync(join(alvo, '.claude'), { recursive: true });
  cpSync(join(origem, settings), join(alvo, settings));
  criados.push(settings);
} else {
  console.log(`\n⚠ ${settings} já existe e não foi alterado. Junte o hook SessionStart de ${settings} do playbook.`);
}

console.log(`\nCriados (${criados.length}):`); criados.forEach((f) => console.log('  + ' + f));
if (pulados.length) { console.log(`\nJá existiam, mantidos (${pulados.length}):`); pulados.forEach((f) => console.log('  = ' + f)); }
console.log('\nPróximo passo: abra o projeto no Claude Code e rode /adotar.');
