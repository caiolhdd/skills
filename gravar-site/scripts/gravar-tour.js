// Grava um tour de um site no computador, com cursor visível. Uso: node gravar-tour.js roteiro.json saida.mp4
//   node gravar-tour.js --ensaio roteiro.json passos.jpg   passa por tudo sem gravar nem clicar: lista todos os passos com erro e mostra uma foto de cada um
//   node gravar-tour.js --ensaio --interagir roteiro.json passos.jpg   também clica e digita, sem sair do site nem enviar dados
// roteiro.json: { "url": "https://...", "tela": { "largura": 1920, "altura": 1080 }, "ocultar": ["#cookies"], "passos": [{ "acao": "...", ... }] }
const { abrirNavegador } = require('./navegador.js');
const { protegerNavegacao } = require('./proteger-navegacao.js');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, writeFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join, resolve } = require('node:path');
const { pathToFileURL } = require('node:url');

const QUADROS_POR_SEGUNDO = 30;
const argumentos = process.argv.slice(2);
const ensaio = argumentos[0] === '--ensaio' && Boolean(argumentos.shift());
const interagir = argumentos[0] === '--interagir' && Boolean(argumentos.shift());
if (interagir && !ensaio) throw new Error('--interagir só vale depois de --ensaio');
const simular = ensaio && !interagir;
const [arquivoDoRoteiro, saida] = argumentos;
if (!arquivoDoRoteiro || !saida) throw new Error('Uso: node gravar-tour.js [--ensaio [--interagir]] roteiro.json saida');
const roteiro = JSON.parse(readFileSync(arquivoDoRoteiro, 'utf8'));
const { largura = 1440, altura = 900 } = roteiro.tela ?? {};
// O H.264 só aceita medidas pares.
if (![largura, altura].every((n) => Number.isInteger(n) && n > 0 && n % 2 === 0)) throw new Error('tela: largura e altura precisam ser números pares');
const TELA = { width: largura, height: altura };
const CENTRO = { x: largura / 2, y: altura / 2 };

function cursorNaPagina(centro) {
  if (window !== window.top) return;
  const criar = () => {
    const c = document.createElement('div');
    c.innerHTML = '<svg width="30" height="30" viewBox="0 0 24 24"><path d="M4 2l15 12-7 1 4 7-3 1-4-7-5 5z" fill="#111" stroke="#fff" stroke-width="1.5"/></svg>';
    c.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none';
    c.style.transform = `translate(${centro.x}px,${centro.y}px)`;
    document.documentElement.append(c);
    addEventListener('mousemove', (e) => (c.style.transform = `translate(${e.clientX - 5}px,${e.clientY - 3}px)`), true);
  };
  if (document.documentElement) criar();
  else addEventListener('DOMContentLoaded', criar);
}

// Fica na página até o próximo passo com `legenda`; vazia, some.
function mostrarLegenda(texto) {
  let faixa = document.getElementById('legenda-do-tour');
  if (!faixa) {
    faixa = document.createElement('div');
    faixa.id = 'legenda-do-tour';
    faixa.style.cssText = 'position:fixed;left:50%;bottom:5vh;transform:translateX(-50%);z-index:2147483646;pointer-events:none;box-sizing:border-box;width:max-content;max-width:80vw;padding:.5em .9em;border-radius:10px;background:#111;color:#fff;font:600 max(20px,1.7vw)/1.35 system-ui,sans-serif;text-align:center';
    document.documentElement.append(faixa);
  }
  faixa.textContent = texto;
  faixa.style.display = texto ? 'block' : 'none';
}

// O que dá para usar num seletor, entre o que está visível na tela agora.
function alvosVisiveis() {
  const alvos = [...document.querySelectorAll('a,button,input:not([type=hidden]),select,textarea,[role=button],summary')].filter((e) => {
    const { width, height, top, bottom } = e.getBoundingClientRect();
    return width && height && bottom > 0 && top < innerHeight && getComputedStyle(e).visibility !== 'hidden';
  });
  return [...new Set(alvos.map((e) => {
    if (e.id) return `#${CSS.escape(e.id)}`;
    if (e.name) return `[name='${e.name}']`;
    const texto = e.innerText?.trim().replace(/\s+/g, ' ').slice(0, 40);
    return texto ? `text=${texto}` : e.getAttribute('aria-label') && `[aria-label='${e.getAttribute('aria-label')}']`;
  }).filter(Boolean))].slice(0, 25);
}

(async () => {
  const pasta = mkdtempSync(join(tmpdir(), 'tour-'));
  const navegador = await abrirNavegador();
  const contexto = await navegador.newContext({ viewport: TELA, locale: 'pt-BR', ...(ensaio && { serviceWorkers: 'block' }) });
  await contexto.addInitScript(cursorNaPagina, CENTRO);
  const pagina = await contexto.newPage();
  const protecao = ensaio && await protegerNavegacao(contexto, pagina);
  pagina.setDefaultTimeout(ensaio ? 4_000 : 10_000);
  pagina.setDefaultNavigationTimeout(30_000); // site real pode demorar para abrir; o limite curto do ensaio vale só para os passos
  // Endereço sem https:// é um arquivo ao lado do roteiro.
  await pagina.goto(new URL(roteiro.url, pathToFileURL(resolve(arquivoDoRoteiro))).href, { waitUntil: 'load' });
  if (ensaio) { protecao.fixarSite(); protecao.bloquearEnvios(); }
  // Na página toda e depois de cada navegação: aviso de cookies e balão de conversa costumam chegar atrasados.
  const ocultar = async () => { if (roteiro.ocultar?.length) await pagina.addStyleTag({ content: `${roteiro.ocultar.join(',')}{display:none!important}` }); };
  await ocultar();
  let legenda = '';
  const legendar = () => pagina.evaluate(mostrarLegenda, legenda);
  pagina.on('domcontentloaded', () => { ocultar().catch(() => {}); if (legenda) legendar().catch(() => {}); });
  await pagina.waitForTimeout(1500); // fontes e fotos antes do primeiro quadro

  const quadros = [];
  const cdp = await contexto.newCDPSession(pagina);
  cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
    const nome = `q${String(quadros.length).padStart(6, '0')}.jpg`;
    writeFileSync(join(pasta, nome), Buffer.from(data, 'base64'));
    quadros.push({ nome, instante: metadata.timestamp });
    cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
  });
  // O cursor já começa no lugar: o primeiro quadro vira a miniatura do vídeo.
  await pagina.mouse.move(CENTRO.x, CENTRO.y);
  await pagina.waitForTimeout(200);
  if (!ensaio) await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: TELA.width, maxHeight: TELA.height });

  const rolar = async (distancia, msDoRoteiro) => {
    const ms = ensaio ? 160 : msDoRoteiro;
    const partes = Math.max(1, Math.round(ms / 16));
    const suave = (x) => x * x * (3 - 2 * x);
    for (let i = 1; i <= partes; i++) {
      await pagina.mouse.wheel(0, distancia * (suave(i / partes) - suave((i - 1) / partes)));
      await pagina.waitForTimeout(16);
    }
    if (ensaio) await pagina.waitForTimeout(250); // a página termina de rolar depois do último toque
  };
  const irAte = async (alvo) => {
    await alvo.waitFor({ state: 'visible' });
    const caixa = await alvo.boundingBox();
    if (!caixa) throw new Error('Elemento do passo não está visível');
    const fora = caixa.y < 90 || caixa.y + caixa.height > TELA.height - 40;
    if (fora) await rolar(caixa.y - Math.max(110, (TELA.height - caixa.height) / 2), 1100);
    await pagina.waitForTimeout(250);
    const agora = await alvo.boundingBox();
    await pagina.mouse.move(agora.x + agora.width / 2, agora.y + Math.min(agora.height / 2, 300), { steps: 30 });
  };
  const ACOES = {
    esperar: (p) => pagina.waitForTimeout(ensaio ? Math.min(p.ms, 800) : p.ms),
    rolar: (p) => rolar(p.px, p.ms ?? 1500),
    topo: async (p) => rolar(-(await pagina.evaluate(() => scrollY)), p.ms ?? 1500),
    mostrar: (p) => irAte(pagina.locator(p.seletor).first()),
    clicar: async (p) => { const a = pagina.locator(p.seletor).first(); await irAte(a); if (simular) return; await pagina.waitForTimeout(300); await a.click(); },
    digitar: async (p) => { const a = pagina.locator(p.seletor).first(); await irAte(a); if (simular) return; await a.click(); await a.pressSequentially(p.texto, { delay: 70 }); },
    escolher: async (p) => { const a = pagina.locator(p.seletor).first(); await irAte(a); if (simular) return; await a.selectOption(p.opcao); },
  };
  const falhas = [];
  const simuladas = [];
  const semConferir = []; // depois de um clique simulado, o alvo pode só não ter aparecido ainda
  for (const [i, passo] of roteiro.passos.entries()) {
    if (!Object.hasOwn(ACOES, passo.acao)) throw new Error(`Passo ${i + 1}: ação desconhecida "${passo.acao}"`);
    try {
      if (passo.legenda !== undefined) { legenda = passo.legenda; await legendar(); }
      await ACOES[passo.acao](passo);
      if (ensaio) protecao.conferirSite();
      if (simular && ['clicar', 'digitar', 'escolher'].includes(passo.acao)) simuladas.push(`Passo ${i + 1}: ${passo.acao} ${passo.seletor}`);
    } catch (erro) {
      const motivo = `Passo ${i + 1} (${passo.acao} ${passo.seletor ?? ''}): ${erro.message.split('\n')[0]}`;
      if (!ensaio) throw new Error(`${motivo}\nRode com --ensaio para ver todos os passos com erro de uma vez.`);
      const visiveis = await pagina.evaluate(alvosVisiveis).catch(() => []);
      (simuladas.length ? semConferir : falhas).push(`${motivo}\n  Visível nessa hora: ${visiveis.join(' | ') || 'nada clicável'}`);
    }
    await pagina.waitForTimeout(ensaio ? 300 : passo.pausa ?? 900);
    if (ensaio) await pagina.screenshot({ path: join(pasta, `p${String(i).padStart(3, '0')}.jpg`), type: 'jpeg', quality: 85 });
  }
  if (ensaio) {
    await navegador.close();
    const total = roteiro.passos.length;
    const colunas = Math.min(4, total);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', join(pasta, 'p%03d.jpg'),
      '-vf', `scale=640:-2,tile=${colunas}x${Math.ceil(total / colunas)}:padding=8:color=gray`, '-frames:v', '1', '-update', '1', saida]);
    rmSync(pasta, { recursive: true });
    if (simuladas.length) console.log(`Só simulados, sem clicar nem digitar:\n${simuladas.join('\n')}`);
    if (protecao.bloqueios.length) console.log(`Bloqueado no ensaio:\n${[...new Set(protecao.bloqueios)].join('\n')}`);
    if (semConferir.length) console.log(`Não deu para conferir, talvez porque dependem de um passo simulado:\n${semConferir.join('\n')}\nPara conferir, rode com --ensaio --interagir.`);
    if (falhas.length) throw new Error(`${falhas.length} de ${total} passos com erro:\n${falhas.join('\n')}`);
    return console.log(`${saida}: ${total} passos, ${semConferir.length ? `${semConferir.length} sem conferir` : 'todos certos'}`);
  }
  const fim = Date.now() / 1000;
  await cdp.send('Page.stopScreencast');
  await navegador.close();

  // O screencast só manda quadro quando a tela muda: cada um dura até o próximo.
  const lista = quadros.map((q, i) => `file '${q.nome}'\nduration ${Math.max(0.001, (quadros[i + 1]?.instante ?? fim) - q.instante).toFixed(4)}`);
  lista.push(`file '${quadros.at(-1).nome}'`);
  writeFileSync(join(pasta, 'lista.txt'), lista.join('\n'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-i', join(pasta, 'lista.txt'),
    '-vf', `fps=${QUADROS_POR_SEGUNDO},scale=${TELA.width}:${TELA.height},format=yuv420p`,
    '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart', saida]);
  rmSync(pasta, { recursive: true });
  console.log(`${saida}: ${(fim - quadros[0].instante).toFixed(1)} s, ${quadros.length} quadros`);
})().catch((erro) => { console.error(erro.message); process.exit(1); });
