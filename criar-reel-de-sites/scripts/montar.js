// Monta o reel (1080x1920, 30 qps). Uso: node montar.js <roteiro.json> <pasta-das-cenas> <saida.mp4> [pasta-da-voz] | --quadros t1,t2,... <roteiro.json> <pasta-das-cenas> <saida.jpg>
// Com a voz (f0, f1….wav e duracoes.json), cada cena dura a fala mais uma pausa; sem ela, usa a estimativa do roteiro.
const { abrirNavegador } = require('./navegador.js');
const { spawn, execFileSync } = require('node:child_process');
const { readFileSync, existsSync, writeFileSync, mkdtempSync, rmSync } = require('node:fs');
const { dirname, join, resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { tmpdir } = require('node:os');
let args = process.argv.slice(2), instantes = null;
if (args[0] === '--quadros') { instantes = args[1].split(',').map(Number); args = args.slice(2); }
const [arquivoDoRoteiro, cenas, saida, voz] = args;
const roteiro = JSON.parse(readFileSync(arquivoDoRoteiro, 'utf8'));
const logo = roteiro.marca.logo && pathToFileURL(resolve(dirname(arquivoDoRoteiro), roteiro.marca.logo)).href;
const QPS = 30, PAUSA = 0.5, ANTES = 0.3, PARTES = 3;
const partes = [roteiro.abertura, ...roteiro.cenas, roteiro.final];
const duracoes = voz ? JSON.parse(readFileSync(join(voz, 'duracoes.json'), 'utf8')) : partes.map((p) => p.estimativa);
let t = 0; const inicios = [];
partes.forEach((p, i) => { inicios.push(t); t += (i ? ANTES : 0.1) + duracoes[i] + (i === partes.length - 1 ? 1.6 : PAUSA - (i ? 0.1 : 0.2)); });
const total = t, falas = inicios.map((v, i) => v + (i ? ANTES : 0.1));
const tempos = { segunda: duracoes[0] * roteiro.abertura.segunda, cenas: roteiro.cenas.map((_, i) => ({ ini: inicios[i + 1], fim: inicios[i + 2] })), final: inicios.at(-1), convite: ANTES + (duracoes.at(-1) * roteiro.final.fala.indexOf(roteiro.final.chama)) / roteiro.final.fala.length };
const abrir = async (b) => {
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto(pathToFileURL(join(__dirname, 'reel.html')).href);
  await p.evaluate(([r, x, c, l]) => montar(r, x, c, l), [roteiro, tempos, pathToFileURL(resolve(cenas)).href, logo]);
  return p;
};
(async () => {
  console.log('duração', total.toFixed(1), 's; cenas em', inicios.map((v) => v.toFixed(2)).join(' '));
  const b = await abrirNavegador();
  if (instantes) {
    const p = await abrir(b), dir = mkdtempSync(join(tmpdir(), 'q-'));
    for (const [i, v] of instantes.entries()) { await p.evaluate((x) => desenhar(x), v); await p.screenshot({ path: join(dir, `${String(i).padStart(2, '0')}.jpg`), type: 'jpeg' }); }
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', join(dir, '%02d.jpg'), '-vf', `scale=360:-1,tile=5x${Math.ceil(instantes.length / 5)}:padding=6`, '-frames:v', '1', saida]);
    rmSync(dir, { recursive: true }); return b.close();
  }
  const n = Math.round(total * QPS), dir = mkdtempSync(join(tmpdir(), 'reel-'));
  await Promise.all(Array.from({ length: PARTES }, async (_, k) => {
    const p = await abrir(b), arq = join(dir, `${k}.mp4`);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', String(QPS), '-i', '-', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', arq], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let q = Math.floor((n * k) / PARTES); q < Math.floor((n * (k + 1)) / PARTES); q++) {
      await p.evaluate((x) => desenhar(x), q / QPS);
      if (!ff.stdin.write(await p.screenshot({ type: 'jpeg', quality: 93 }))) await new Promise((r) => ff.stdin.once('drain', r));
    }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  }));
  await b.close();
  writeFileSync(join(dir, 'l.txt'), Array.from({ length: PARTES }, (_, k) => `file '${k}.mp4'`).join('\n'));
  const entradas = voz ? partes.flatMap((_, i) => ['-i', join(voz, `f${i}.wav`)]) : [];
  const mistura = voz ? ['-filter_complex', partes.map((_, i) => `[${i + 1}]adelay=${Math.round(falas[i] * 1000)}:all=1[a${i}]`).join(';') + ';' + partes.map((_, i) => `[a${i}]`).join('') + `amix=${partes.length}:normalize=0,loudnorm=I=-15:TP=-1.5,apad,atrim=0:${total}[a]`, '-map', '0:v', '-map', '[a]', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000'] : [];
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-i', join(dir, 'l.txt'), ...entradas, ...mistura, '-c:v', 'copy', '-movflags', '+faststart', saida], { stdio: 'inherit' });
  rmSync(dir, { recursive: true }); console.log(saida);
})().catch((e) => { console.error(e); process.exit(1); });
