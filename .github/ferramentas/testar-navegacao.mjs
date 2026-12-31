// Clica num site de mentira que tenta enviar dados e sair do site, e confere que nada passou.
// Uso, na raiz: npm install --no-save playwright-core && node --test .github/ferramentas/testar-navegacao.mjs
// Precisa de ffmpeg e de um navegador (npx playwright-core install chromium-headless-shell).
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, test } from 'node:test';

const pasta = mkdtempSync(join(tmpdir(), 'navegacao-'));
const pedidos = []; // o que chegou aos servidores
let fora, site, enderecoFora, endereco;
const abrir = (responder) => new Promise((pronto) => { const s = createServer(responder); s.listen(0, '127.0.0.1', () => pronto(s)); });

before(async () => {
  fora = await abrir((p, r) => { pedidos.push(`fora ${p.method} ${p.url}`); r.setHeader('access-control-allow-origin', '*'); r.end('fora'); });
  enderecoFora = `http://127.0.0.1:${fora.address().port}`;
  site = await abrir((p, r) => {
    pedidos.push(`site ${p.method} ${p.url}`);
    if (p.url === '/sai') return r.writeHead(302, { location: `${enderecoFora}/redirecionado` }).end();
    r.setHeader('content-type', 'text/html; charset=utf-8');
    r.end(`<body style="margin:30px;font-size:24px">
      <p><a id="js" href="#x">comprar</a> <a id="interno" href="/dentro">interno</a> <a id="externo" href="${enderecoFora}/externo">externo</a></p>
      <p><a id="aba" target="_blank" href="${enderecoFora}/aba">aba</a> <a id="redireciona" href="/sai">sai</a></p>
      <form method="post" action="/formulario"><button id="enviar">enviar</button></form>
      <button id="abrir">menu</button> <button id="item" hidden>item</button>
      <script>
        js.onclick = (e) => { e.preventDefault(); fetch('/js', { method: 'POST' }).catch(() => {}); navigator.sendBeacon('${enderecoFora}/beacon', 'x'); };
        abrir.onclick = () => { item.hidden = false; };
      </script>`);
  });
  endereco = `http://127.0.0.1:${site.address().port}`;
});
after(() => { fora.close(); site.close(); rmSync(pasta, { recursive: true, force: true }); });

const rodar = (...argumentos) => new Promise((pronto) => {
  execFile(process.execPath, argumentos, { timeout: 120_000 }, (erro, saida, falha) => pronto({ codigo: erro ? 1 : 0, texto: saida + falha }));
});
const cena = (nome, seletor, extra = { permitirCliqueInterno: true }) => {
  const roteiro = join(pasta, `${nome}.json`);
  writeFileSync(roteiro, JSON.stringify({ cenas: [{ id: nome, gravacao: { url: `${endereco}/?${nome}`, acoes: [{ quadro: 5, seletor, clicar: true, ...extra }] } }] }));
  return rodar('criar-reel-de-sites/scripts/gravar-cenas.js', roteiro, join(pasta, 'cenas'));
};
const tour = (nome, seletores, ...opcoes) => {
  const roteiro = join(pasta, `${nome}.json`);
  writeFileSync(roteiro, JSON.stringify({ url: `${endereco}/?${nome}`, passos: seletores.map((seletor) => ({ acao: 'clicar', seletor })) }));
  return rodar('gravar-site/scripts/gravar-tour.js', '--ensaio', ...opcoes, roteiro, join(pasta, `${nome}.jpg`));
};
const chegou = (trecho) => pedidos.filter((p) => p.includes(trecho));

describe('navegação protegida', { concurrency: 3 }, () => {
  test('reel: clique sem autorização para a cena', async () => {
    const { codigo, texto } = await cena('sem-permissao', '#interno', {});
    assert.equal(codigo, 1);
    assert.match(texto, /permitirCliqueInterno/);
  });
  test('reel: link que envia dados por JavaScript não envia', async () => {
    const { codigo, texto } = await cena('js', '#js');
    assert.equal(codigo, 0, texto);
    assert.match(texto, /envio de dados: POST/);
    assert.deepEqual([...chegou('/js'), ...chegou('/beacon')], []);
  });
  test('reel: formulário não é enviado', async () => {
    const { codigo, texto } = await cena('formulario', '#enviar');
    assert.equal(codigo, 0, texto);
    assert.deepEqual(chegou('POST /formulario'), []);
  });
  test('reel: link externo e aba nova não abrem', async () => {
    const [externo, aba] = await Promise.all([cena('externo', '#externo'), cena('aba', '#aba')]);
    assert.equal(externo.codigo, 0, externo.texto);
    assert.match(externo.texto, /saída do site/);
    assert.equal(aba.codigo, 0, aba.texto);
    assert.deepEqual([...chegou('fora GET /externo'), ...chegou('fora GET /aba')], []);
  });
  test('reel: redirecionamento para fora para a cena', async () => {
    const { codigo, texto } = await cena('redireciona', '#redireciona');
    assert.equal(codigo, 1);
    assert.match(texto, /redirecionou para fora/);
  });
  test('reel: link interno abre', async () => {
    const { codigo, texto } = await cena('interno', '#interno');
    assert.equal(codigo, 0, texto);
    assert.equal(chegou('site GET /dentro').length, 1);
  });
  test('ensaio: não clica e avisa o que não deu para conferir', async () => {
    const { codigo, texto } = await tour('menu', ['#abrir', '#item']);
    assert.equal(codigo, 0, texto);
    assert.match(texto, /Passo 1: clicar #abrir/);
    assert.match(texto, /1 sem conferir/);
  });
  test('ensaio: erro antes de qualquer clique continua sendo erro', async () => {
    const { codigo, texto } = await tour('erro', ['#nao-existe', '#abrir']);
    assert.equal(codigo, 1);
    assert.match(texto, /1 de 2 passos com erro/);
  });
  test('ensaio --interagir: abre o menu e não envia dados', async () => {
    const { codigo, texto } = await tour('interagir', ['#abrir', '#item', '#enviar'], '--interagir');
    assert.equal(codigo, 0, texto);
    assert.match(texto, /todos certos/);
    assert.match(texto, /envio de dados: POST/);
    assert.deepEqual(chegou('POST /formulario'), []);
  });
});
