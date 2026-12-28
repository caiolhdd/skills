// Uso: node gerar.js roteiro.json saida.mp4
//      node gerar.js --folha roteiro.json telas.jpg   (todas as telas numa imagem, para conferir a letra; não usa o áudio)
//      node gerar.js --legenda roteiro.json letra.srt   (a letra com os tempos, para player, YouTube ou editor)
// roteiro: {numero, titulo, audio, trechos:[{inicio, texto}]}; texto "" = instrumental (mostra o próximo verso em cinza).
// A letra é quebrada em linhas automaticamente para ocupar a tela no maior tamanho possível.
// Troca entre telas: esmaecido cruzado (FADE s) centrado no instante de cada troca.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');
const { abrirNavegador } = require('./navegador.js');
const args = process.argv.slice(2);
const modo = args[0]?.startsWith('--') ? args.shift().slice(2) : 'video';
if (!['video', 'folha', 'legenda'].includes(modo)) { console.error(`Opção desconhecida: --${modo}`); process.exit(1); }
const folha = modo === 'folha';
const [roteiroPath, saida] = args;
if (!roteiroPath || !saida) { console.error('Uso: node gerar.js [--folha | --legenda] roteiro.json saida'); process.exit(1); }
const r = JSON.parse(fs.readFileSync(roteiroPath, 'utf8'));
const audio = path.resolve(path.dirname(roteiroPath), r.audio);
const FADE = 0.4, LARGURA = 1800, ALTURA = 980, MAX_FONTE = 300, ALTURA_LINHA = 1.08;
const dir = path.join(path.dirname(saida), 'quadros-' + path.parse(saida).name);
const fonte = (nome) => pathToFileURL(path.join(__dirname, 'fontes', nome)).href;
const duracao = folha ? Infinity : parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', audio]).toString());
// Tempo fora de ordem ou depois do fim da música estraga o vídeo inteiro sem dar erro.
r.trechos.forEach(({ inicio, texto }, i) => {
  const anterior = i ? r.trechos[i - 1].inicio : 0;
  const erro = !(inicio >= anterior + FADE) ? `começa em ${inicio} s, cedo demais depois de ${anterior} s` : inicio >= duracao ? `começa em ${inicio} s, mas a música tem ${duracao.toFixed(1)} s` : null;
  if (erro) { console.error(`Trecho ${i + 1} ("${texto.split('\n')[0]}") ${erro}`); process.exit(1); }
});
// Verso que passa depressa demais ninguém acompanha: avisa, porque às vezes a música é rápida mesmo.
const PALAVRAS_POR_SEGUNDO = 3.5;
r.trechos.forEach(({ inicio, texto }, i) => {
  const naTela = (r.trechos[i + 1]?.inicio ?? duracao) - inicio;
  const palavras = texto.split(/\s+/).filter(Boolean).length;
  if (palavras / naTela > PALAVRAS_POR_SEGUNDO) console.warn(`Aviso: o trecho ${i + 1} ("${texto.split('\n')[0]}") fica ${naTela.toFixed(1)} s na tela para ${palavras} palavras. Confira o tempo ou divida.`);
});
if (modo === 'legenda') {
  const relogio = (s) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23).replace('.', ',');
  const versos = r.trechos.map((t, i) => ({ ...t, fim: r.trechos[i + 1]?.inicio ?? duracao })).filter((t) => t.texto);
  fs.writeFileSync(saida, versos.map((t, i) => `${i + 1}\n${relogio(t.inicio)} --> ${relogio(t.fim)}\n${t.texto}\n`).join('\n'));
  console.log(`${saida}: ${versos.length} versos`);
  process.exit(0);
}
fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });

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
  const w = s => ctx.measureText(s).width;
  // Um verso não se mistura com o outro: cada verso do roteiro (\n) é dividido sozinho.
  const versos = texto.toUpperCase().split('\n').map(v => v.trim().split(/\s+/).filter(Boolean)).filter(v => v.length);
  const maxPorVerso = versos.length > 1 ? 2 : 5;
  // Divide um verso em k linhas deixando a mais larga o mais estreita possível; prefere quebrar depois de vírgula.
  const dividir = (verso, k) => {
    const memo = new Map();
    const passo = (i, resto) => {
      const chave = i + ',' + resto; if (memo.has(chave)) return memo.get(chave);
      const linha = j => verso.slice(i, j).join(' ');
      let res = { custo: Infinity };
      if (resto === 1) res = { custo: w(linha()), linhas: [linha()] };
      else for (let j = i + 1; j <= verso.length - resto + 1; j++) {
        const fim = passo(j, resto - 1);
        const custo = Math.max(w(linha(j)), fim.custo) * (/[,;:?!]$/.test(verso[j - 1]) ? 0.97 : 1);
        if (custo < res.custo) res = { custo, linhas: [linha(j), ...fim.linhas] };
      }
      memo.set(chave, res); return res;
    };
    return passo(0, k).linhas;
  };
  let combinacoes = [[]];
  for (const verso of versos) {
    const opcoes = Array.from({ length: Math.min(maxPorVerso, verso.length) }, (_, k) => dividir(verso, k + 1));
    combinacoes = combinacoes.flatMap(c => opcoes.map(o => [...c, ...o]));
  }
  combinacoes.sort((x, y) => x.length - y.length);
  const extra = numero ? 104 : 0;
  let melhor = null;
  for (const linhas of combinacoes) {
    const fonte = Math.min(maxFonte, (larg / Math.max(...linhas.map(w))) * 100, ((alt - extra) / (linhas.length * alturaLinha)) * 100);
    const minimo = !melhor ? 0 : linhas.length > melhor.linhas.length ? melhor.fonte * 1.12 : melhor.fonte; // linha a mais só se a letra crescer de verdade
    if (fonte > minimo) melhor = { fonte, linhas };
  }
  if (numero) { const el = document.createElement('div'); el.className = 'num'; el.textContent = 'MÚSICA ' + numero; tela.appendChild(el); }
  for (const linha of melhor?.linhas ?? []) {
    const el = document.createElement('div'); el.className = 'linha'; el.textContent = linha; tela.appendChild(el);
  }
  // garante que coube de verdade (medida real do DOM)
  let f = Math.floor(melhor?.fonte ?? maxFonte);
  tela.querySelectorAll('.linha').forEach(l => (l.style.fontSize = f + 'px'));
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
  if (folha) {
    const colunas = Math.min(3, telas.length);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(dir, '%03d.png'), '-vf', `scale=640:-1,tile=${colunas}x${Math.ceil(telas.length / colunas)}:padding=8:color=gray`, '-frames:v', '1', saida], { stdio: 'inherit' });
    fs.rmSync(dir, { recursive: true });
    return console.log(`${saida}: ${telas.length} telas`);
  }
  // durações com folga para o esmaecido; cada troca fica centrada no instante do roteiro
  const fim = i => (i + 1 < telas.length ? telas[i + 1].ini : duracao);
  const comando = ['-y', '-loglevel', 'error'];
  telas.forEach((t, i) => {
    const d = fim(i) - t.ini + (i > 0 ? FADE / 2 : 0) + (i + 1 < telas.length ? FADE / 2 : 0);
    comando.push('-loop', '1', '-framerate', '30', '-t', d.toFixed(3), '-i', arquivos[i]);
  });
  comando.push('-i', audio);
  let filtro = '', ant = '[0:v]';
  for (let i = 1; i < telas.length; i++) {
    const saidaRotulo = `[v${i}]`;
    filtro += `${ant}[${i}:v]xfade=transition=fade:duration=${FADE}:offset=${(telas[i].ini - FADE / 2).toFixed(3)}${saidaRotulo};`;
    ant = saidaRotulo;
  }
  filtro += `${ant}format=yuv420p[v]`;
  comando.push('-filter_complex', filtro, '-map', '[v]', '-map', `${telas.length}:a`,
    '-c:v', 'libx264', '-preset', 'medium', '-tune', 'stillimage', '-crf', '18', '-r', '30',
    '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', saida);
  execFileSync('ffmpeg', comando, { stdio: 'inherit' });
  fs.rmSync(dir, { recursive: true });
  console.log('ok', saida, telas.length, 'telas');
})();
