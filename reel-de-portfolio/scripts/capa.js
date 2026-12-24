// Capa do reel (1080x1920): os sites juntos com o título da abertura. Uso: node capa.js <roteiro.json> <pasta-das-cenas> <saida.jpg>
const { abrirNavegador } = require('./navegador.js');
const { readFileSync } = require('node:fs');
const { dirname, join, resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const [arquivo, cenas, saida] = process.argv.slice(2);
if (!saida) throw new Error('Uso: node capa.js <roteiro.json> <pasta-das-cenas> <saida.jpg>');
const roteiro = JSON.parse(readFileSync(arquivo, 'utf8'));
const logo = roteiro.marca.logo && pathToFileURL(resolve(dirname(arquivo), roteiro.marca.logo)).href;
(async () => {
  const b = await abrirNavegador();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto(pathToFileURL(join(__dirname, 'reel.html')).href);
  await p.evaluate(async ([r, quadros, logo]) => {
    await montar(r, { segunda: 0, convite: 9, final: 0, cenas: r.cenas.map(() => ({ ini: -20, fim: -10 })) }, quadros, logo);
    await desenhar(6);
    fi.querySelector('.grande').innerHTML = r.abertura.titulo.join('<br>');
    fi.querySelector('.grande').style.fontSize = `${r.abertura.corpo}px`;
    Object.assign(fi.querySelector('.grade').style, { top: '590px', transform: 'none' });
    Object.assign(fi.querySelector('.pe').style, { opacity: 1, transform: 'none', top: '1450px' });
    fi.querySelector('.pe div').innerHTML = `<span style="font-size:44px">${r.marca.perfil}</span>`;
    fila.style.display = 'none';
  }, [roteiro, pathToFileURL(resolve(cenas)).href, logo]);
  await p.screenshot({ path: saida, type: 'jpeg', quality: 93 });
  await b.close();
})();
