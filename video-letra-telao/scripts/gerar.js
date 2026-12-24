// Uso: node gerar.js roteiro.json saida.mp4
// roteiro: {numero, titulo, audio, trechos:[{inicio, texto}]}; texto "" = instrumental (mostra o próximo verso em cinza).
// A letra é quebrada em linhas automaticamente para ocupar a tela no maior tamanho possível.
// Troca entre telas: esmaecido cruzado (FADE s) centrado no instante de cada troca.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');
const { abrirNavegador } = require('./navegador.js');
const [roteiroPath, saida] = process.argv.slice(2);
const r = JSON.parse(fs.readFileSync(roteiroPath, 'utf8'));
const FADE = 0.4, LARGURA = 1800, ALTURA = 980, MAX_FONTE = 300, ALTURA_LINHA = 1.08;
const dir = path.join(path.dirname(saida), 'quadros-' + path.basename(saida, '.mp4'));
fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const fonte = (nome) => pathToFileURL(path.join(__dirname, 'fontes', nome)).href;
const duracao = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', r.audio]).toString());

const pagina = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:M;src:url(${fonte('montserrat-latin.woff2')}) format("woff2");font-weight:100 900;unicode-range:U+0000-00FF,U+2018-201D}
@font-face{font-family:M;src:url(${fonte('montserrat-latin-ext.woff2')}) format("woff2");font-weight:100 900}
html,body{margin:0;width:1920px;height:1080px;background:#000;overflow:hidden}
#tela{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-family:M,sans-serif;color:#fff;font-weight:800;text-transform:uppercase;line-height:${ALTURA_LINHA}}
#tela.espera{color:#5c5c5c}
.linha{white-space:nowrap}
.num{font-weight:700;color:#f2c14e;letter-spacing:.2em;font-size:64px;margin-bottom:40px;line-height:1}
</style></head><body><div id="tela"></div></body></html>`;
const hf = path.join(dir, 'tela.html'); fs.writeFileSync(hf, pagina);

// Monta a tela no navegador: escolhe o número de linhas que deixa a fonte maior.
function montar({ texto, espera, numero, larg, alt, maxFonte, alturaLinha }) {
  const tela = document.getElementById('tela');
  tela.className = espera ? 'espera' : ''; tela.innerHTML = '';
  const ctx = document.createElement('canvas').getContext('2d');
  ctx.font = '800 100px M';
  const palavras = texto.replace(/\n/g, ' \u2063 ').trim().toUpperCase().split(/\s+/).reduce((a, p) => { if (p === '\u2063') { if (a.length) a.fimDeVerso.add(a.length); } else a.push(p); return a; }, Object.assign([], { fimDeVerso: new Set() }));
  const w = s => ctx.measureText(s).width;
  const larguraDe = (i, j) => w(palavras.slice(i, j).join(' '));
  const n = palavras.length;
  let melhor = null;
  for (let k = 1; k <= Math.min(6, n); k++) {
    // divisão em k linhas que minimiza a linha mais larga (penaliza linha de uma palavra curta solta)
    const memo = new Map();
    const dp = (i, resto) => {
      const chave = i + ',' + resto; if (memo.has(chave)) return memo.get(chave);
      let res;
      if (resto === 1) res = { max: larguraDe(i, n), cortes: [] };
      else {
        res = { max: Infinity, cortes: [] };
        for (let j = i + 1; j <= n - resto + 1; j++) {
          const sub = dp(j, resto - 1); const m = Math.max(larguraDe(i, j), sub.max);
          const pausa = palavras.fimDeVerso.has(j) ? 0.8 : /[,;:?!]$/.test(palavras[j - 1]) ? 0.97 : 1; // prefere quebrar onde o roteiro quebrou, depois em vírgula
          if (m * pausa < res.max) res = { max: m * pausa, real: Math.max(larguraDe(i, j), sub.real ?? sub.max), cortes: [j, ...sub.cortes] };
        }
      }
      memo.set(chave, res); return res;
    };
    const d = dp(0, k); const maxW = d.real ?? d.max;
    const extra = numero ? 104 : 0;
    const fonte = Math.min(maxFonte, (larg / maxW) * 100, ((alt - extra) / (k * alturaLinha)) * 100);
    if (!melhor || fonte > melhor.fonte * 1.12) // uma linha a mais só se a letra crescer de verdade
      melhor = { fonte, cortes: d.cortes };
  }
  if (numero) { const el = document.createElement('div'); el.className = 'num'; el.textContent = 'MÚSICA ' + numero; tela.appendChild(el); }
  let i = 0;
  for (const c of [...melhor.cortes, n]) {
    const el = document.createElement('div'); el.className = 'linha'; el.textContent = palavras.slice(i, c).join(' ');
    el.style.fontSize = Math.floor(melhor.fonte) + 'px'; tela.appendChild(el); i = c;
  }
  // garante que coube de verdade (medida real do DOM)
  let f = Math.floor(melhor.fonte);
  while (([...tela.querySelectorAll('.linha')].some(l => l.offsetWidth > larg) || tela.scrollHeight > 1080) && f > 40) {
    f -= 4; tela.querySelectorAll('.linha').forEach(l => (l.style.fontSize = f + 'px'));
  }
}

const trechos = r.trechos;
const telas = [{ ini: 0, texto: r.titulo, numero: r.numero }];
trechos.forEach((t, i) => {
  if (t.texto) telas.push({ ini: t.inicio, texto: t.texto });
  else { const prox = trechos.slice(i + 1).find(x => x.texto); telas.push({ ini: t.inicio, texto: prox ? prox.texto : '', espera: true }); }
});

(async () => {
  const b = await abrirNavegador(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto(pathToFileURL(hf).href); await p.evaluate(() => document.fonts.load('800 100px M'));
  const arquivos = [];
  for (let i = 0; i < telas.length; i++) {
    const f = path.join(dir, String(i).padStart(3, '0') + '.png');
    await p.evaluate(montar, { ...telas[i], larg: LARGURA, alt: ALTURA, maxFonte: telas[i].numero ? 200 : MAX_FONTE, alturaLinha: ALTURA_LINHA });
    await p.screenshot({ path: f }); arquivos.push(f);
  }
  await b.close();
  // durações com folga para o esmaecido; cada troca fica centrada no instante do roteiro
  const fim = i => (i + 1 < telas.length ? telas[i + 1].ini : duracao);
  const args = ['-y', '-loglevel', 'error'];
  telas.forEach((t, i) => {
    const d = fim(i) - t.ini + (i > 0 ? FADE / 2 : 0) + (i + 1 < telas.length ? FADE / 2 : 0);
    args.push('-loop', '1', '-framerate', '30', '-t', d.toFixed(3), '-i', arquivos[i]);
  });
  args.push('-i', r.audio);
  let filtro = '', ant = '[0:v]';
  for (let i = 1; i < telas.length; i++) {
    const saidaRotulo = `[v${i}]`;
    filtro += `${ant}[${i}:v]xfade=transition=fade:duration=${FADE}:offset=${(telas[i].ini - FADE / 2).toFixed(3)}${saidaRotulo};`;
    ant = saidaRotulo;
  }
  filtro += `${ant}format=yuv420p[v]`;
  args.push('-filter_complex', filtro, '-map', '[v]', '-map', `${telas.length}:a`,
    '-c:v', 'libx264', '-preset', 'medium', '-tune', 'stillimage', '-crf', '18', '-r', '30',
    '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', saida);
  execFileSync('ffmpeg', args, { stdio: 'inherit' });
  fs.rmSync(dir, { recursive: true });
  console.log('ok', saida, telas.length, 'telas');
})();
