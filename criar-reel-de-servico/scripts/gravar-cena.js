// Grava uma cena HTML em MP4, quadro a quadro.
// Cópia de .github/comum/gravar-cena.js: mude lá e rode `node .github/ferramentas/sincronizar.mjs`.
// A cena define window.cena = { largura, altura, duracao } e window.quadro(t), que desenha o instante t em segundos.
// Uso: node gravar-cena.js <cena.html> <saida.mp4> [audio]
//      node gravar-cena.js --quadros 0,2.5,6 <cena.html> <saida.jpg>   (uma folha para conferir antes de gravar)
const { abrirNavegador } = require('./navegador.js');
const { execFileSync, spawn } = require('node:child_process');
const { once } = require('node:events');
const { mkdtempSync, rmSync, writeFileSync } = require('node:fs');
const { availableParallelism, tmpdir } = require('node:os');
const { join, resolve } = require('node:path');
const { pathToFileURL } = require('node:url');

const QPS = 30;
const PARTES = Math.max(1, Math.min(4, availableParallelism() - 1));
const ffmpeg = (...args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: ['ignore', 'inherit', 'inherit'] });

async function abrirCena(navegador, html) {
  const pagina = await navegador.newPage();
  pagina.on('pageerror', (erro) => console.error(`Erro na cena: ${erro.message}`));
  await pagina.goto(pathToFileURL(resolve(html)).href, { waitUntil: 'load' });
  const cena = await pagina.evaluate(async () => {
    await Promise.all([...document.fonts].map((fonte) => fonte.load()));
    return typeof window.quadro === 'function' ? window.cena : null;
  });
  if (!cena) throw new Error('A cena precisa definir window.cena e window.quadro(t)');
  await pagina.setViewportSize({ width: cena.largura, height: cena.altura });
  return { pagina, cena };
}

async function fotografar(pagina, t) {
  await pagina.evaluate((x) => window.quadro(x), t);
  return pagina.screenshot({ type: 'jpeg', quality: 93 });
}

async function folha(navegador, instantes, html, saida, pasta) {
  const { pagina } = await abrirCena(navegador, html);
  for (const [i, t] of instantes.entries()) writeFileSync(join(pasta, `${String(i).padStart(3, '0')}.jpg`), await fotografar(pagina, t));
  const colunas = Math.min(4, instantes.length);
  ffmpeg('-i', join(pasta, '%03d.jpg'), '-vf', `scale=480:-1,tile=${colunas}x${Math.ceil(instantes.length / colunas)}:padding=6`, '-frames:v', '1', saida);
}

async function gravarParte(navegador, html, arquivo, inicio, fim) {
  const { pagina } = await abrirCena(navegador, html);
  const codificador = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', String(QPS), '-i', '-', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', arquivo], { stdio: ['pipe', 'inherit', 'inherit'] });
  const fechou = once(codificador, 'close');
  for (let q = inicio; q < fim; q++) {
    if (!codificador.stdin.write(await fotografar(pagina, q / QPS))) await once(codificador.stdin, 'drain');
  }
  codificador.stdin.end();
  const [codigo] = await fechou;
  if (codigo) throw new Error(`ffmpeg terminou com o código ${codigo}`);
}

async function video(navegador, html, saida, audio, pasta) {
  const { pagina, cena } = await abrirCena(navegador, html);
  await pagina.close();
  const total = Math.round(cena.duracao * QPS);
  const corte = (k) => Math.floor((total * k) / PARTES);
  const partes = Array.from({ length: PARTES }, (_, k) => join(pasta, `${k}.mp4`));
  await Promise.all(partes.map((arquivo, k) => gravarParte(navegador, html, arquivo, corte(k), corte(k + 1))));
  const lista = join(pasta, 'lista.txt');
  writeFileSync(lista, partes.map((_, k) => `file '${k}.mp4'`).join('\n'));
  const som = audio ? ['-i', audio, '-map', '0:v', '-map', '1:a', '-af', 'loudnorm=I=-15:TP=-1.5,apad', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest'] : [];
  ffmpeg('-f', 'concat', '-i', lista, ...som, '-c:v', 'copy', '-t', String(cena.duracao), '-movflags', '+faststart', saida);
  console.log(`${saida}: ${cena.duracao} s, ${cena.largura}×${cena.altura}`);
}

async function main() {
  const args = process.argv.slice(2);
  const instantes = args[0] === '--quadros' ? args.splice(0, 2)[1].split(',').map(Number) : null;
  const [html, saida, audio] = args;
  if (!html || !saida) throw new Error('Uso: node gravar-cena.js [--quadros 0,2.5,6] <cena.html> <saida> [audio]');
  const pasta = mkdtempSync(join(tmpdir(), 'cena-'));
  const navegador = await abrirNavegador();
  try {
    if (instantes) await folha(navegador, instantes, html, saida, pasta);
    else await video(navegador, html, saida, audio, pasta);
  } finally {
    await navegador.close();
    rmSync(pasta, { recursive: true, force: true });
  }
}

main().catch((erro) => {
  console.error(erro.message);
  process.exitCode = 1;
});
