// Grava as cenas dos sites na versão de computador, quadro a quadro.
// Uso: node gravar-cenas.js <roteiro.json> <pasta-de-saida> [ids...]
// O relógio da página anda 1/30 s por quadro, por isso o movimento sai liso em máquina lenta.
// Só navega: nenhum formulário é enviado e nenhum link de fora é aberto.
const { abrirNavegador } = require('./navegador.js');
const { mkdirSync, readFileSync, rmSync } = require('node:fs');
const { join, resolve } = require('node:path');
const { pathToFileURL } = require('node:url');

const TELA = { width: 1280, height: 1060 };
const QPS = 30, QUADROS = 150;
const [arquivoDoRoteiro, saida, ...pedidos] = process.argv.slice(2);
if (!saida) throw new Error('Uso: node gravar-cenas.js <roteiro.json> <pasta> [ids...]');

const roteiro = JSON.parse(readFileSync(arquivoDoRoteiro, 'utf8'));
// Em cada cena do roteiro, "gravacao" diz o que filmar:
// url; ancora: seletor da seção que abre a cena; desloca: ajuste em px; rola: [quadro inicial, final, px];
// acoes: [{ quadro, seletor, clicar }], com seletor do Playwright (CSS, "text=Comprar", "role=button[name=...]").
// Endereço sem https:// é um arquivo ao lado do roteiro.
const BASE = pathToFileURL(resolve(arquivoDoRoteiro));
const CENAS = Object.fromEntries(roteiro.cenas.map((c) => [c.id, c.gravacao]));

const suave = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const cursor = () => {
  const c = document.createElement('div');
  c.innerHTML = '<svg width="34" height="34" viewBox="0 0 24 24"><path d="M4 2l15 12-7 1 4 7-3 1-4-7-5 5z" fill="#111" stroke="#fff" stroke-width="1.5"/></svg>';
  c.id = 'cursor-do-reel';
  c.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;transition:none;animation:none';
  document.documentElement.append(c);
};

async function gravar(navegador, id) {
  const cena = CENAS[id];
  const pasta = join(saida, id);
  rmSync(pasta, { recursive: true, force: true });
  mkdirSync(pasta, { recursive: true });
  const contexto = await navegador.newContext({ viewport: TELA, deviceScaleFactor: 1.5, locale: 'pt-BR', timezoneId: 'America/Sao_Paulo' });
  const p = await contexto.newPage();
  await p.goto(new URL(cena.url, BASE).href, { waitUntil: 'load', timeout: 60_000 });
  const origemPermitida = new URL(p.url()).origin;
  // Depois da abertura inicial, impede navegação para outros domínios e submissões por navegação.
  await p.route('**/*', async (rota) => {
    const requisicao = rota.request();
    if (requisicao.isNavigationRequest()) {
      let destino;
      try { destino = new URL(requisicao.url()); } catch { return rota.abort(); }
      if (!['http:', 'https:'].includes(destino.protocol) || destino.origin !== origemPermitida || !['GET', 'HEAD'].includes(requisicao.method())) return rota.abort();
    }
    return rota.continue();
  });
  await p.waitForTimeout(1500);
  // Desce a página antes para as fotos preguiçosas chegarem.
  if (cena.ancora) {
    const alvo = await p.evaluate((s) => document.querySelector(s).getBoundingClientRect().top + scrollY, cena.ancora);
    for (let y = 0; y < alvo + 600; y += 500) { await p.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y); await p.waitForTimeout(120); }
    await p.waitForTimeout(1200);
  }
  const topo = (await p.evaluate((s) => (s ? document.querySelector(s).getBoundingClientRect().top + scrollY : 0), cena.ancora ?? null)) + (cena.desloca ?? 0);
  await p.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), topo);
  await p.waitForTimeout(1200);
  await p.evaluate(cursor);
  const cdp = await contexto.newCDPSession(p);
  await cdp.send('Animation.enable');
  await cdp.send('Animation.setPlaybackRate', { playbackRate: 0.3 });
  await p.clock.install();
  await p.clock.pauseAt(new Date(Date.now() + 1000));

  let de = { x: 900, y: 950 }, pos = { ...de }, inicio = 0;
  const fila = [...(cena.acoes ?? [])];
  let destino = null;
  for (let q = 0; q < QUADROS; q++) {
    if (cena.rola) {
      const [a, b, px] = cena.rola;
      if (q <= b) await p.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), topo + px * suave((q - a) / (b - a)));
    }
    if (fila.length) {
      const { quadro: quando, seletor, clicar, permitirCliqueInterno } = fila[0];
      if (q >= quando - 24) {
        if (!destino) {
          const caixa = await p.locator(seletor).first().boundingBox({ timeout: 5000 });
          if (!caixa) throw new Error(`${id}: ${seletor} não está na tela no quadro ${quando}`);
          destino = { x: caixa.x + caixa.width * 0.6, y: caixa.y + Math.min(caixa.height * 0.6, 200) };
          de = { ...pos }; inicio = q;
        }
        const t = suave((q - inicio) / (quando - inicio));
        pos = { x: de.x + (destino.x - de.x) * t, y: de.y + (destino.y - de.y) * t };
      }
      if (q === quando) {
        if (clicar) {
          if (permitirCliqueInterno !== true) throw new Error(`${id}: clique em ${seletor} bloqueado; use permitirCliqueInterno: true somente após revisar o destino.`);
          const verificacao = await p.locator(seletor).first().evaluate((el) => {
            if (!(el instanceof HTMLAnchorElement)) return { ok: false, motivo: 'somente links internos <a> são permitidos' };
            if (el.closest('form')) return { ok: false, motivo: 'link dentro de formulário' };
            if (el.hasAttribute('onclick') || (el.target && el.target !== '_self')) return { ok: false, motivo: 'link com comportamento adicional ou nova janela' };
            const url = new URL(el.href, location.href);
            if (!['http:', 'https:'].includes(url.protocol) || url.origin !== location.origin) return { ok: false, motivo: 'destino fora da origem atual' };
            return { ok: true };
          });
          if (!verificacao.ok) throw new Error(`${id}: clique bloqueado em ${seletor}: ${verificacao.motivo}`);
          await p.mouse.click(pos.x, pos.y);
        }
        fila.shift(); destino = null;
      }
    }
    await p.mouse.move(pos.x, pos.y);
    await p.evaluate(({ x, y }) => { document.getElementById('cursor-do-reel').style.transform = `translate(${x - 5}px,${y - 3}px)`; }, pos);
    await p.clock.runFor(Math.round(1000 / QPS));
    await p.screenshot({ path: join(pasta, `${String(q).padStart(3, '0')}.jpg`), type: 'jpeg', quality: 88 });
  }
  await contexto.close();
  console.log(id, 'ok');
}

(async () => {
  const navegador = await abrirNavegador();
  const fila = pedidos.length ? pedidos : Object.keys(CENAS);
  const trabalhar = async () => {
    for (let id = fila.shift(); id; id = fila.shift()) await gravar(navegador, id).catch((e) => { console.error(id, e.message.slice(0, 300)); process.exitCode = 1; });
  };
  await Promise.all([trabalhar(), trabalhar(), trabalhar()]);
  await navegador.close();
})();
