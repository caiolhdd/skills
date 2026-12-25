// Grava um tour de um site no computador, com cursor visível. Uso: node gravar-tour.js roteiro.json saida.mp4
// roteiro.json: { "url": "https://...", "tela": { "largura": 1920, "altura": 1080 }, "ocultar": ["#cookies"], "passos": [{ "acao": "...", ... }] }
const { abrirNavegador } = require('./navegador.js');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, writeFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join, resolve } = require('node:path');
const { pathToFileURL } = require('node:url');

const QUADROS_POR_SEGUNDO = 30;
const [arquivoDoRoteiro, saida] = process.argv.slice(2);
if (!arquivoDoRoteiro || !saida) throw new Error('Uso: node gravar-tour.js roteiro.json saida.mp4');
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

(async () => {
  const pasta = mkdtempSync(join(tmpdir(), 'tour-'));
  const navegador = await abrirNavegador();
  const contexto = await navegador.newContext({ viewport: TELA, locale: 'pt-BR' });
  await contexto.addInitScript(cursorNaPagina, CENTRO);
  const pagina = await contexto.newPage();
  pagina.setDefaultTimeout(10_000);
  // Endereço sem https:// é um arquivo ao lado do roteiro.
  await pagina.goto(new URL(roteiro.url, pathToFileURL(resolve(arquivoDoRoteiro))).href, { waitUntil: 'load' });
  // Na página toda e depois de cada navegação: aviso de cookies e balão de conversa costumam chegar atrasados.
  const ocultar = async () => { if (roteiro.ocultar?.length) await pagina.addStyleTag({ content: `${roteiro.ocultar.join(',')}{display:none!important}` }); };
  await ocultar();
  pagina.on('domcontentloaded', () => ocultar().catch(() => {}));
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
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: TELA.width, maxHeight: TELA.height });

  const rolar = async (distancia, ms) => {
    const partes = Math.max(1, Math.round(ms / 16));
    const suave = (x) => x * x * (3 - 2 * x);
    for (let i = 1; i <= partes; i++) {
      await pagina.mouse.wheel(0, distancia * (suave(i / partes) - suave((i - 1) / partes)));
      await pagina.waitForTimeout(16);
    }
  };
  const irAte = async (alvo) => {
    const caixa = await alvo.boundingBox();
    if (!caixa) throw new Error('Elemento do passo não está visível');
    const fora = caixa.y < 90 || caixa.y + caixa.height > TELA.height - 40;
    if (fora) await rolar(caixa.y - Math.max(110, (TELA.height - caixa.height) / 2), 1100);
    await pagina.waitForTimeout(250);
    const agora = await alvo.boundingBox();
    await pagina.mouse.move(agora.x + agora.width / 2, agora.y + Math.min(agora.height / 2, 300), { steps: 30 });
  };
  const ACOES = {
    esperar: (p) => pagina.waitForTimeout(p.ms),
    rolar: (p) => rolar(p.px, p.ms ?? 1500),
    topo: async (p) => rolar(-(await pagina.evaluate(() => scrollY)), p.ms ?? 1500),
    mostrar: (p) => irAte(pagina.locator(p.seletor).first()),
    clicar: async (p) => { const a = pagina.locator(p.seletor).first(); await irAte(a); await pagina.waitForTimeout(300); await a.click(); },
    digitar: async (p) => { const a = pagina.locator(p.seletor).first(); await irAte(a); await a.click(); await a.pressSequentially(p.texto, { delay: 70 }); },
    escolher: async (p) => { const a = pagina.locator(p.seletor).first(); await irAte(a); await a.selectOption(p.opcao); },
  };
  for (const [i, passo] of roteiro.passos.entries()) {
    if (!Object.hasOwn(ACOES, passo.acao)) throw new Error(`Passo ${i + 1}: ação desconhecida "${passo.acao}"`);
    try { await ACOES[passo.acao](passo); } catch (erro) { throw new Error(`Passo ${i + 1} (${passo.acao} ${passo.seletor ?? ''}): ${erro.message}`); }
    await pagina.waitForTimeout(passo.pausa ?? 900);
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
