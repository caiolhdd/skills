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
      // Só o texto é conferido: foto e enfeite podem passar da borda, que corta de propósito.
      // No story, o Instagram cobre o topo com o perfil e a base com a resposta.
      const story = height === 1920;
      const cortado = await tela.evaluate((t, story) => {
        const { left, right, top, bottom } = t.getBoundingClientRect();
        const borda = { left, right, top: top + (story ? 250 : 0), bottom: bottom - (story ? 340 : 0) };
        const nos = document.createTreeWalker(t, NodeFilter.SHOW_TEXT);
        const trecho = document.createRange();
        while (nos.nextNode()) {
          if (!nos.currentNode.data.trim()) continue;
          trecho.selectNodeContents(nos.currentNode);
          const r = trecho.getBoundingClientRect();
          if (r.width && (r.left < borda.left || r.right > borda.right || r.top < borda.top || r.bottom > borda.bottom)) return nos.currentNode.data.trim();
        }
        return null;
      }, story);
      if (cortado) throw new Error(`Tela ${i + 1}: o texto "${cortado}" ${story ? 'fica embaixo dos botões do story (deixe 250 px livres em cima e 340 embaixo)' : 'passa da borda'}`);
      await tela.screenshot({ path: join(pasta, `${String(i + 1).padStart(2, '0')}.jpg`), type: 'jpeg', quality: 93 });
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
