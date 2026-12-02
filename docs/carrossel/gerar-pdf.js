// Gera slides.html (12 slides 1080x1350) com o mesmo conteúdo do .pptx, para exportar em PDF pelo Edge headless.
const fs = require('fs');
const TOTAL = 12;
const slides = [];
const S = (n, inner, titulo) => slides.push(`<section class="slide">${titulo ? `<h1>${titulo}</h1>` : ''}<div class="corpo">${inner}</div>${n < TOTAL ? '<span class="desl">Deslize →</span>' : ''}<span class="num">${n}/${TOTAL}</span></section>`);
const linha = (n, t, d, cor) => `<div class="card linha"><div class="bolha ${cor || ''}">${n}</div><div><b>${t}</b>${d ? `<small>${d}</small>` : ''}</div></div>`;

// 1 capa
slides.push(`<section class="slide capa"><div class="t1">Como construo sistemas com IA</div><div class="t2">sem perder o controle e economizando token</div><span class="desl">Deslize →</span><span class="num">1/${TOTAL}</span></section>`);
// 2
S(2, linha(1, 'Cada resposta reenvia a conversa', 'Quanto mais longa, mais token por pergunta.', 'red') + linha(2, 'Contexto cheio piora a precisão', 'A IA perde detalhes e passa a decidir sozinha.', 'red') + linha(3, 'Resumo automático perde regras', 'O que foi combinado some no meio do caminho.', 'red') + '<p class="nota">Fontes em REFERENCIAS.md, no repositório.</p>', 'Sessão longa com IA: cara e imprecisa');
// 3
S(3, `<p class="grande">Uma atividade complexa vira várias tarefas simples.</p><div class="chips">${['T-01', 'T-02', 'T-03', 'T-04', 'T-05', 'T-06'].map((c, i) => `<div class="card chip ${i === 5 ? 'azul' : ''}">${c}</div>`).join('')}</div><p class="med">Cada /tarefa roda numa sessão nova, só com o contexto que precisa.</p><p class="dest">O sistema de orçamento saiu em 26 tarefas.</p>`, 'Pilar 1: tarefas pequenas');
// 4
S(4, linha(1, 'Espera o seu "sim" antes de codar') + linha(2, 'Um teste para cada regra') + linha(3, 'Docs no mesmo commit') + linha(4, 'Pendência? Pergunta, não inventa', '', 'azul'), 'Pilar 2: regras para a IA');
// 5
S(5, [['HANDOFF.md', 'onde paramos'], ['IA.md', 'armadilhas e jeito certo'], ['MODULOS.md', 'o que existe e onde'], ['ESPECIFICACAO.md', 'as regras do negócio']].map(([a, b]) => `<div class="card doc"><b class="verde">${a}</b><span>${b}</span></div>`).join('') + '<p class="nota">A IA lê nesta ordem, no começo de cada sessão.</p>', 'Pilar 3: memória em arquivos');
// 6
S(6, [['/tarefa', 'lê o contexto e mostra o plano'], ['Seu "sim"', 'só então mexe no código'], ['Implementa', 'um teste para cada regra'], ['Docs no mesmo commit', 'mudou, registrou'], ['/handoff + /clear', 'grava onde parou, sessão nova']].map(([a, b], i) => `<div class="passo"><div class="bolha ${i === 1 ? 'azul' : ''}">${i + 1}</div><div><b>${a}</b><small>${b}</small></div></div>`).join(''), 'O ciclo completo');
// 7
S(7, `<div class="card term"><span class="verde">&gt; /tarefa T-12</span><br><br>Tarefa: T-12, lembretes<br>Plano: 4 passos<br>Risco: migração nova<br>Bloqueio: PEN-003<br><br><span class="azulc">Posso seguir?</span></div><p class="med"><b>Nada é editado antes da aprovação.</b></p>`, 'A IA espera o seu "sim"');
// 8
S(8, `<div class="card pen"><span class="azulc">PEN-003 (exemplo)</span><b>O lembrete sai 24h ou 48h antes?</b><span class="mut">A) 24h antes</span><span class="mut">B) 48h antes</span></div><p class="med"><b>Registra a pendência, com opções, e devolve a pergunta para você.</b></p>`, 'PEN: a IA não inventa regra de negócio');
// 9
S(9, `<div class="barra"><i style="width:85%" class="vermelha"></i></div><p class="nota2">Docs grandes demais: IA mais lenta e mais cara</p><div class="barra"><i style="width:50%" class="verdeb"></i></div><p class="nota2">Depois da /limpeza</p><p class="med"><b>Um hook avisa quando passa do limite.<br>/limpeza apaga o velho, resume o repetido e mantém regra e decisão.</b></p>`, 'Contexto com limite');
// 10
S(10, `<p class="med mut">Combinei práticas que já existem:</p>${['AGENTS.md', 'ADR', 'Spec Kit / Kiro', 'Memory bank (Cline)', 'Handoffs (Anthropic)'].map((f) => `<div class="card fonte"><b>${f}</b></div>`).join('')}<p class="med"><b class="verde">O que é meu: </b>o ciclo único, com aprovação humana, registro no mesmo commit e PEN.</p>`, 'Isto não é novo (e tudo bem)');
// 11
S(11, [['Baixe o repositório', 'git clone github.com/Luan400/ai-dev-playbook'], ['Copie o kit para o seu projeto', 'node scripts/instalar.mjs ../seu-projeto'], ['Abra no Claude Code e rode', '/adotar']].map(([a, b], i) => `<div class="card linha"><div class="bolha ${i === 2 ? 'azul' : ''}">${i + 1}</div><div><b>${a}</b><code>${b}</code></div></div>`).join('') + '<p class="nota2 claro">O /adotar lê o seu código e monta um rascunho dos docs. O que não dá para inferir vira pergunta, não palpite.</p>', 'Para usar no seu sistema: 3 passos');
// 12
S(12, `<p class="mut med">O primeiro, de orçamento, saiu em</p><div class="stats">${[['26', 'tarefas'], ['590', 'testes backend'], ['160', 'testes front']].map(([n, l]) => `<div class="card stat"><b>${n}</b><span>${l}</span></div>`).join('')}</div><p class="nota2">Uma pessoa, um projeto, sem medição controlada.</p><p class="pergunta">Qual documento você usa para a IA não se perder?</p><p class="link">github.com/Luan400/ai-dev-playbook</p>`, 'Usado numa plataforma de 5 sistemas');

const css = `
@page{size:1080px 1350px;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#0B1020;font-family:'Segoe UI',Calibri,Arial,sans-serif;color:#F1F5F9}
.slide{position:relative;width:1080px;height:1350px;padding:100px 86px 0;background:#0B1020;page-break-after:always;overflow:hidden}
h1{font-size:76px;line-height:1.08;font-weight:800;height:230px}
.corpo{margin-top:20px}
.num{position:absolute;right:86px;bottom:60px;font-size:28px;color:#A8B3C7}
.desl{position:absolute;left:86px;bottom:60px;font-size:28px;color:#A8B3C7}
.card{background:#151C33;border-radius:24px}
.linha{display:flex;align-items:center;gap:36px;padding:34px 40px;margin-bottom:28px;min-height:190px}
.linha b{display:block;font-size:46px;line-height:1.15}
.linha small{display:block;font-size:34px;color:#A8B3C7;margin-top:8px}
.linha code{display:block;font-family:Consolas,'Courier New',monospace;font-size:28px;color:#34D399;margin-top:10px;word-break:break-all}
.bolha{flex:none;width:100px;height:100px;border-radius:50%;background:#34D399;color:#0B1020;font-weight:800;font-size:48px;display:flex;align-items:center;justify-content:center}
.bolha.red{background:#F87171}.bolha.azul{background:#60A5FA}
.capa{padding-top:310px}.t1{font-size:112px;line-height:1.05;font-weight:800}.t2{font-size:80px;line-height:1.12;font-weight:800;color:#34D399;margin-top:50px}
.grande{font-size:58px;font-weight:800;line-height:1.15;margin-bottom:50px}
.chips{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-bottom:50px}
.chip{font-size:46px;font-weight:800;text-align:center;padding:36px 0;color:#34D399}.chip.azul{color:#60A5FA}
.med{font-size:48px;line-height:1.2;margin-top:34px}.mut{color:#A8B3C7}.med.mut{margin-bottom:26px;margin-top:0}
.dest{font-size:44px;font-weight:800;color:#34D399;margin-top:40px}
.nota{font-size:28px;color:#A8B3C7;margin-top:30px}
.nota2{font-size:36px;color:#A8B3C7;margin:14px 0 40px}.nota2.claro{color:#F1F5F9;margin-top:50px;font-size:38px;line-height:1.25}
.doc{padding:30px 40px;margin-bottom:28px}.doc b{display:block;font-size:52px}.doc span{font-size:40px}
.verde{color:#34D399}.azulc{color:#60A5FA;font-weight:700}
.passo{display:flex;align-items:center;gap:36px;margin-bottom:34px;min-height:140px}
.passo b{display:block;font-size:52px}.passo small{display:block;font-size:40px;color:#A8B3C7}
.term{font-family:Consolas,'Courier New',monospace;font-size:44px;line-height:1.5;padding:60px 60px;margin-top:20px}
.pen{padding:60px;font-size:44px;line-height:1.6;display:flex;flex-direction:column}.pen b{font-size:54px;line-height:1.2;margin:10px 0 24px}
.barra{height:70px;background:#151C33;border-radius:16px;margin-top:20px}.barra i{display:block;height:100%;border-radius:16px}
.vermelha{background:#F87171}.verdeb{background:#34D399}
.fonte{padding:20px 40px;margin-bottom:20px}.fonte b{font-size:46px}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:30px}
.stat{text-align:center;padding:50px 10px}.stat b{display:block;font-size:100px;color:#34D399}.stat span{font-size:34px}
.pergunta{font-size:64px;font-weight:800;line-height:1.15;margin-top:50px}
.link{font-size:44px;font-weight:700;color:#60A5FA;margin-top:50px}`;
fs.writeFileSync('slides.html', `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Carrossel</title><style>${css}</style></head><body>${slides.join('')}<script>const h=location.hash.slice(1);if(h){document.querySelectorAll('.slide').forEach((e,i)=>{if(i+1!=h)e.style.display='none'})}</script></body></html>`);
console.log('slides:', slides.length);
