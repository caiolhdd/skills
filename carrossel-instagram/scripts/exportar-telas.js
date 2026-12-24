// Exporta cada <section class="tela"> de um HTML como JPG. Uso: node exportar-telas.js carrossel.html saida/
const { abrirNavegador } = require('./navegador.js');
const { mkdirSync } = require('node:fs');
const { join, resolve } = require('node:path');
const { pathToFileURL } = require('node:url');

async function exportar(html, pasta) {
  mkdirSync(pasta, { recursive: true });
  const navegador = await abrirNavegador();
  try {
    const pagina = await navegador.newPage({ viewport: { width: 1080, height: 1920 } });
    await pagina.goto(pathToFileURL(resolve(html)).href, { waitUntil: 'load' });
    await pagina.evaluate(() => document.fonts.ready);
    const telas = await pagina.locator('section.tela').all();
    if (!telas.length) throw new Error('Nenhuma <section class="tela"> no HTML');
    for (const [i, tela] of telas.entries()) {
      const { width, height } = await tela.boundingBox();
      if (width !== 1080 || ![1350, 1920].includes(height)) throw new Error(`Tela ${i + 1} tem ${width}×${height}; use 1080×1350 ou 1080×1920`);
      const estoura = await tela.evaluate((t) => t.scrollWidth > t.clientWidth || t.scrollHeight > t.clientHeight);
      if (estoura) throw new Error(`Tela ${i + 1}: conteúdo passa da borda`);
      await tela.screenshot({ path: join(pasta, `tela-${i + 1}.jpg`), type: 'jpeg', quality: 93 });
    }
    console.log(`${telas.length} telas em ${pasta}`);
  } finally {
    await navegador.close();
  }
}

const [html, pasta] = process.argv.slice(2);
if (!html || !pasta) {
  console.error('Uso: node exportar-telas.js carrossel.html saida/');
  process.exitCode = 1;
} else {
  exportar(html, pasta).catch((erro) => {
    console.error(erro.message);
    process.exitCode = 1;
  });
}
